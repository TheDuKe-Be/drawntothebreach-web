import { getCollection } from 'astro:content';

export async function GET() {
  const posts = await getCollection('blog', ({ data }) => Boolean(data.releaseAt));
  return Response.json(posts.map(({ id, data }) => ({
    id, at: data.releaseAt, ready: Boolean(data.video),
  })));
}
