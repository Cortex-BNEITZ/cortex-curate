export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return new Response(JSON.stringify({ ok: true, app: "cortex-curate-api" }), {
        headers: { "content-type": "application/json" },
      });
    }
    return new Response("Cortex Curate API", { status: 200 });
  },
} satisfies ExportedHandler;
