// Serves the CMS (Sanity Studio, a single-page app) at /studio:
// real files (JS, CSS, images) are served as-is; any other /studio/... URL gets the Studio's index page.
export async function onRequest({request, env, next}) {
  const res = await next()
  if (res.status !== 404) return res
  const url = new URL(request.url)
  url.pathname = '/studio/'
  url.search = ''
  const index = await env.ASSETS.fetch(new Request(url.toString(), {headers: request.headers}))
  return new Response(index.body, {status: 200, headers: index.headers})
}
