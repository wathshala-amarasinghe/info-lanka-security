import nextWorker from "./.open-next/worker.js";

const worker = {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (request.method === "POST" && /^\/api\/enquiries\/?$/.test(pathname)) {
      const clientIp = request.headers.get("CF-Connecting-IP") ?? "unknown";
      const { success } = await env.ENQUIRY_RATE_LIMIT.limit({ key: clientIp });
      if (!success) {
        return Response.json(
          { message: "Too many attempts. Please wait a minute and try again." },
          { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": "60" } },
        );
      }
    }
    return nextWorker.fetch(request, env, ctx);
  },
};

export default worker;
