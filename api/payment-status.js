const GATEWAY = process.env.BOTXON_GATEWAY_URL || "https://botxon.chat";

function reply(data, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export default {
  async fetch(request) {
    if (request.method !== "GET") return reply({ error: "Зөвхөн GET хүсэлт зөвшөөрнө." }, 405);
    if (!process.env.BOTXON_GATEWAY_KEY) {
      return reply({ error: "QPay холболтын тохиргоо хийгдээгүй байна." }, 503);
    }
    const id = new URL(request.url).searchParams.get("id") || "";
    if (!/^[A-Za-z0-9_-]{4,128}$/.test(id)) return reply({ error: "Нэхэмжлэлийн дугаар буруу байна." }, 400);

    try {
      const endpoint = new URL("/api/gateway/v1/invoices/" + encodeURIComponent(id), GATEWAY);
      if (endpoint.protocol !== "https:") return reply({ error: "Gateway-ийн HTTPS тохиргоо буруу байна." }, 503);
      const upstream = await fetch(endpoint, {
        headers: { Authorization: "Bearer " + process.env.BOTXON_GATEWAY_KEY },
        signal: AbortSignal.timeout(10000)
      });
      if (!upstream.ok) return reply({ error: "Төлбөрийн төлөвийг шалгаж чадсангүй." }, upstream.status === 404 ? 404 : 502);
      const data = await upstream.json();
      const status = ["paid", "pending", "failed"].includes(data?.status) ? data.status : "pending";
      return reply({ id, status, amount: data.amount || null });
    } catch {
      return reply({ error: "Төлбөрийн сервер түр хариу өгсөнгүй." }, 502);
    }
  }
};
