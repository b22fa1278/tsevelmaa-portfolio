import { createHmac, timingSafeEqual } from "node:crypto";

function reply(data, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export default {
  async fetch(request) {
    if (request.method !== "POST") return reply({ error: "Зөвхөн POST хүсэлт зөвшөөрнө." }, 405);
    const secret = process.env.BOTXON_WEBHOOK_SECRET;
    if (!secret) return reply({ error: "Webhook тохируулаагүй байна." }, 503);

    const raw = await request.text();
    const signature = request.headers.get("x-botxon-signature") || "";
    const expected = "sha256=" + createHmac("sha256", secret).update(raw).digest("hex");
    const receivedBytes = Buffer.from(signature);
    const expectedBytes = Buffer.from(expected);
    if (receivedBytes.length !== expectedBytes.length || !timingSafeEqual(receivedBytes, expectedBytes)) {
      return reply({ error: "Гарын үсэг буруу байна." }, 401);
    }

    let event;
    try {
      event = JSON.parse(raw);
    } catch {
      return reply({ error: "Webhook JSON буруу байна." }, 400);
    }

    // Дэмжлэг нь файл/эрх нээдэггүй тул webhook төлөвийг өөрчлөх шаардлагагүй.
    // Төлөгдсөн эсэхийг сайт server-to-server polling-оор дахин шалгадаг.
    if (event?.event === "invoice.paid") {
      console.info("Verified Botxon payment event received", { invoiceId: event.invoiceId });
    }
    return reply({ ok: true });
  }
};
