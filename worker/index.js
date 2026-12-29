// Only runs for /hifzqalb (see run_worker_first in wrangler.jsonc); every other address is a plain static file.
// The Bangla page shares its path with the English one and differs only by ?lang=bn, which static files cannot tell apart.
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.searchParams.get('lang') === 'bn') {
      const bangla = await env.ASSETS.fetch(new Request(new URL('/hifzqalb-bn', url), request))
      if (bangla.ok || bangla.status === 304) return bangla
    }
    return env.ASSETS.fetch(request)
  },
}
