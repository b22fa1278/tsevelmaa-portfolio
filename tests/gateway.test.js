import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import createInvoice from "../api/create-invoice.js";
import paymentStatus from "../api/payment-status.js";
import botxonWebhook from "../api/botxon-webhook.js";

test("Botxon/QPay API validates inputs, secrets, payment and signature", async () => {
  const oldFetch = globalThis.fetch;
  const oldKey = process.env.BOTXON_GATEWAY_KEY;
  const oldSecret = process.env.BOTXON_WEBHOOK_SECRET;
  const mockKey = "test-key-only";
  const mockSecret = "test-secret-only";
  try {
    delete process.env.BOTXON_GATEWAY_KEY;
    let result = await createInvoice.fetch(new Request("https://example.test/api/create-invoice", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: 10000 })
    }));
    assert.equal(result.status, 503);

    process.env.BOTXON_GATEWAY_KEY = mockKey;
    result = await createInvoice.fetch(new Request("https://example.test/api/create-invoice", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: -50 })
    }));
    assert.equal(result.status, 400);

    let sentBody;
    globalThis.fetch = async (_url, options) => {
      sentBody = JSON.parse(options.body);
      assert.equal(options.headers.Authorization, "Bearer " + mockKey);
      return Response.json({ id: "invoice-2", qrImage: "data:image/png;base64,aGVsbG8=", shortUrl: "https://s.qpay.mn/abc" });
    };
    result = await createInvoice.fetch(new Request("https://example.test/api/create-invoice", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: 10000 })
    }));
    assert.equal(result.status, 200);
    assert.equal(sentBody.amount, 10000);
    assert.match(sentBody.orderRef, /^support-/);
    assert.equal((await result.json()).id, "invoice-2");

    // A gateway may omit qrImage and shortUrl, returning qrText instead.
    globalThis.fetch = async () => Response.json({
      id: "invoice-qr-only", qrImage: null, shortUrl: null,
      qrText: "https://s.qpay.mn/invoice-qr-only"
    });
    result = await createInvoice.fetch(new Request("https://example.test/api/create-invoice", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: 5000 })
    }));
    assert.equal(result.status, 200);
    const invoiceWithQr = await result.json();
    assert.equal(invoiceWithQr.id, "invoice-qr-only");
    assert.match(invoiceWithQr.qrImage, /^data:image\/png;base64,/);

    globalThis.fetch = async () => Response.json({ id: "no-qr", qrImage: null, shortUrl: null });
    result = await createInvoice.fetch(new Request("https://example.test/api/create-invoice", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: 5000 })
    }));
    assert.equal(result.status, 502);

    globalThis.fetch = async (_url, options) => {
      assert.equal(options.headers.Authorization, "Bearer " + mockKey);
      return Response.json({ id: "invoice-2", status: "paid", amount: 10000 });
    };
    result = await paymentStatus.fetch(new Request("https://example.test/api/payment-status?id=invoice-2"));
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), { id: "invoice-2", status: "paid", amount: 10000 });

    process.env.BOTXON_WEBHOOK_SECRET = mockSecret;
    const body = JSON.stringify({ event: "invoice.paid", invoiceId: "invoice-2", amount: 10000 });
    result = await botxonWebhook.fetch(new Request("https://example.test/api/botxon-webhook", {
      method: "POST", headers: { "x-botxon-signature": "sha256=bad" }, body
    }));
    assert.equal(result.status, 401);
    const signature = "sha256=" + createHmac("sha256", mockSecret).update(body).digest("hex");
    result = await botxonWebhook.fetch(new Request("https://example.test/api/botxon-webhook", {
      method: "POST", headers: { "x-botxon-signature": signature }, body
    }));
    assert.equal(result.status, 200);
  } finally {
    globalThis.fetch = oldFetch;
    if (oldKey === undefined) delete process.env.BOTXON_GATEWAY_KEY;
    else process.env.BOTXON_GATEWAY_KEY = oldKey;
    if (oldSecret === undefined) delete process.env.BOTXON_WEBHOOK_SECRET;
    else process.env.BOTXON_WEBHOOK_SECRET = oldSecret;
  }
});
