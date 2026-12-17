import app from './.open-next/worker.js';
export * from './.open-next/worker.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === 'cetatuiapark.com' ||
        (url.hostname === 'www.cetatuiapark.com' && url.protocol === 'http:')) {
      url.protocol = 'https:';
      url.host = 'www.cetatuiapark.com';
      url.port = '';
      return Response.redirect(url.href, 308);
    }

    // With run_worker_first, forward static requests to the original assets binding.
    if (['GET', 'HEAD'].includes(request.method) &&
        (url.pathname.startsWith('/_next/static/') || url.pathname.includes('.'))) {
      const asset = await env.ASSETS.fetch(request);
      if (asset.status !== 404) return asset;
    }
    return app.fetch(request, env, ctx);
  },
};
