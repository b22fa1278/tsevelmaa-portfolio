import { randomUUID } from "node:crypto";
import QRCode from "qrcode";

const GATEWAY = process.env.BOTXON_GATEWAY_URL || "https://botxon.chat";

function reply(data, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

// Some invoices contain only qrText; turn that into a scannable image.
async function invoiceQrImage(invoice) {
  if (typeof invoice.qrImage === "string") {
    const raw = invoice.qrImage.trim();
    if (/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(raw)) return raw;
    if (/^[A-Za-z0-9+/]+={0,2}$/.test(raw) && raw.length > 80) {
      return "data:image/png;base64," + raw;
    }
  }
  if (typeof invoice.qrText === "string" && invoice.qrText.trim()) {
    return QRCode.toDataURL(invoice.qrText, {
      errorCorrectionLevel: "M",
      margin: 2,
      width: 360
    });
  }
  return null;
}

export default {
  async fetch(request) {
    if (request.method !== "POST") return reply({ error: "Зөвхөн POST хүсэлт зөвшөөрнө." }, 405);
    if (!process.env.BOTXON_GATEWAY_KEY) {
      return reply({ error: "QPay холболтын тохиргоо хийгдээгүй байна." }, 503);
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return reply({ error: "Хүсэлтийн өгөгдөл буруу байна." }, 400);
    }

    const amount = data?.amount;
    if (!Number.isSafeInteger(amount) || amount < 1000 || amount > 5000000) {
      return reply({ error: "1,000₮–5,000,000₮ хооронд бүхэл дүн оруулна уу." }, 400);
    }

    try {
      const endpoint = new URL("/api/gateway/v1/invoices", GATEWAY);
      if (endpoint.protocol !== "https:") return reply({ error: "Gateway-ийн HTTPS тохиргоо буруу байна." }, 503);
      const upstream = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.BOTXON_GATEWAY_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount,
          description: "Цэвэлмаа · System Explorer — дэмжлэг",
          orderRef: "support-" + randomUUID()
        }),
        signal: AbortSignal.timeout(12000)
      });
      if (!upstream.ok) {
        if (upstream.status === 429) return reply({ error: "Түр олон хүсэлт ирлээ. Хэсэг хүлээгээд оролдоорой." }, 429);
        if (upstream.status === 401) return reply({ error: "QPay түлхүүрийн тохиргоог шалгах хэрэгтэй байна." }, 502);
        return reply({ error: "QPay нэхэмжлэл үүсгэж чадсангүй. Дахин оролдоорой." }, 502);
      }
      const invoice = await upstream.json();
      if (typeof invoice?.id !== "string" || !invoice.id) {
        return reply({ error: "Gateway-аас нэхэмжлэлийн дугаар ирсэнгүй." }, 502);
      }
      const qrImage = await invoiceQrImage(invoice);
      const shortUrl = typeof invoice.shortUrl === "string" ? invoice.shortUrl : null;
      if (!qrImage && !shortUrl) {
        return reply({ error: "QPay-аас QR мэдээлэл эсвэл төлбөрийн холбоос ирсэнгүй." }, 502);
      }
      return reply({
        id: invoice.id,
        amount,
        qrImage,
        shortUrl
      });
    } catch {
      return reply({ error: "Төлбөрийн сервертэй холбогдож чадсангүй." }, 502);
    }
  }
};
