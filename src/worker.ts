export default {
  async fetch(request: Request, env: { ASSETS: Fetcher }): Promise<Response> {
    // Delegate all requests to the static assets binding.
    return env.ASSETS.fetch(request);
  },
};
