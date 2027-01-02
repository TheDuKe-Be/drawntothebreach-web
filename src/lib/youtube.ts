export function youtubeVideoId(value: string) {
  const url = new URL(value);
  let candidate: string | null;

  if (url.hostname === 'youtu.be') {
    candidate = url.pathname.slice(1);
  } else if (['www.youtube.com', 'youtube.com', 'm.youtube.com'].includes(url.hostname) &&
    url.pathname === '/watch') {
    candidate = url.searchParams.get('v');
  } else {
    return null;
  }

  return candidate && /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
}
