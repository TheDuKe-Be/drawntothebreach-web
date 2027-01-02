import { feeds, notFound, releases } from './.release-build/release-data.mjs';

export function isReleased(id, now) {
  const release = Object.hasOwn(releases, id) ? releases[id] : undefined;
  return Boolean(release?.html && now >= release.at);
}

function filteredFeed(xml, now) {
  return xml.replace(/<(item|url)>([\s\S]*?)<\/\1>/g, (entry) => {
    const id = /<(?:link|loc)>https:\/\/drawntothebreach\.com\/blog\/([a-z0-9-]+)\/?<\/(?:link|loc)>/.exec(entry)?.[1];
    return id && Object.hasOwn(releases, id) && !isReleased(id, now) ? '' : entry;
  });
}

function send(request, content, status, contentType) {
  const headers = new Headers({ 'Content-Type': contentType, 'Cache-Control': 'no-store' });
  if (new URL(request.url).hostname.endsWith('.workers.dev') || status === 404) {
    headers.set('X-Robots-Tag', 'noindex');
  }
  return new Response(request.method === 'HEAD' ? null : content, { status, headers });
}

function releaseLinks(response, now) {
  const adjusted = new Response(response.body, response);
  adjusted.headers.set('Cache-Control', 'no-store');
  adjusted.headers.delete('ETag');
  adjusted.headers.delete('Last-Modified');
  adjusted.headers.delete('Content-Length');

  return new HTMLRewriter()
    .on('[data-release-link]', {
      element(element) {
        const id = element.getAttribute('data-release-link');
        if (isReleased(id, now)) {
          element.setAttribute('href', '/blog/' + id + '/');
          element.removeAttribute('aria-disabled');
          element.removeAttribute('hidden');
        }
        element.removeAttribute('data-release-link');
      },
    })
    .on('[data-upcoming-release]', {
      element(element) {
        if (isReleased(element.getAttribute('data-upcoming-release'), now)) {
          element.remove();
        } else {
          element.removeAttribute('data-upcoming-release');
        }
      },
    })
    .on('[data-released-only]', {
      element(element) {
        if (isReleased(element.getAttribute('data-released-only'), now)) {
          element.removeAttribute('hidden');
          element.removeAttribute('data-released-only');
        } else {
          element.remove();
        }
      },
    })
    .transform(adjusted);
}

export async function handleRequest(request, env, now = Date.now()) {
  const url = new URL(request.url);
  let path;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    return send(request, 'Bad request', 400, 'text/plain; charset=utf-8');
  }

  const id = /^\/blog\/([a-z0-9-]+)(?:\/(?:index\.html)?)?$/.exec(path)?.[1];
  if (id && Object.hasOwn(releases, id)) {
    if (!isReleased(id, now)) {
      return send(request, notFound, 404, 'text/html; charset=utf-8');
    }
    if (path !== '/blog/' + id + '/') {
      return Response.redirect(new URL('/blog/' + id + '/', url), 308);
    }
    return send(request, releases[id].html, 200, 'text/html; charset=utf-8');
  }

  if (Object.hasOwn(feeds, path)) {
    return send(request, filteredFeed(feeds[path], now), 200, 'application/xml; charset=utf-8');
  }

  const listPage = /^(?:\/(?:index\.html)?|\/(?:blog|episodes|but-why|specials)(?:\/(?:index\.html)?)?)$/.test(path);
  if (!listPage) return env.ASSETS.fetch(request);

  const headers = new Headers(request.headers);
  headers.delete('If-Modified-Since');
  headers.delete('If-None-Match');
  const response = await env.ASSETS.fetch(new Request(request, { headers }));
  return response.ok && response.headers.get('Content-Type')?.includes('text/html')
    ? releaseLinks(response, now)
    : response;
}

export default { fetch(request, env) { return handleRequest(request, env); } };
