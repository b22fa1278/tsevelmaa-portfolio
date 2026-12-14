(() => {
  "use strict";

  const form = document.getElementById("donationForm");
  if (!form) return;

  const amountInput = document.getElementById("donationAmount");
  const payButton = document.getElementById("donationPay");
  const feedback = document.getElementById("donationFeedback");
  const paymentPanel = document.getElementById("donationPayment");
  const qr = document.getElementById("donationQr");
  const paymentLink = document.getElementById("donationShortUrl");
  const paymentAmount = document.getElementById("donationPaymentAmount");
  const checkButton = document.getElementById("donationCheck");
  const presetButtons = [...document.querySelectorAll(".support-amount")];

  let currentInvoice = "";
  let currentAmount = 0;
  let pollTimer = null;
  let pollStarted = 0;
  let checking = false;
  let sequence = 0;

  const formatMoney = (amount) => "₮ " + Number(amount).toLocaleString("en-US");

  function notice(message, kind = "") {
    feedback.textContent = message;
    feedback.className = "support-feedback" + (kind ? " is-" + kind : "");
    feedback.hidden = !message;
  }

  function stopPolling() {
    if (pollTimer) clearInterval(pollTimer);
    pollTimer = null;
  }

  function refreshPresets() {
    presetButtons.forEach((button) => {
      const selected = Number(button.dataset.amount) === Number(amountInput.value);
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  presetButtons.forEach((button) => button.addEventListener("click", () => {
    amountInput.value = button.dataset.amount;
    refreshPresets();
  }));
  amountInput.addEventListener("input", refreshPresets);

  async function checkPayment(invoiceId = currentInvoice) {
    if (!invoiceId || checking || invoiceId !== currentInvoice) return;
    checking = true;
    try {
      const response = await fetch("/api/payment-status?id=" + encodeURIComponent(invoiceId), {
        cache: "no-store"
      });
      if (!response.ok) throw new Error("Төлбөрийн төлөвийг шалгах үед алдаа гарлаа.");
      const result = await response.json();
      if (invoiceId !== currentInvoice) return;

      if (result.status === "paid") {
        if (Number(result.amount) !== currentAmount) {
          stopPolling();
          notice("Төлөгдсөн дүн нэхэмжлэлтэй таарахгүй байна. Төлбөрийг гараар шалгуулна уу.", "error");
          return;
        }
        stopPolling();
        notice("Дэмжлэг илгээсэнд маш их баярлалаа! 💚 Төлбөр амжилттай баталгаажлаа.", "paid");
        checkButton.hidden = true;
      } else if (result.status === "failed") {
        stopPolling();
        notice("Нэхэмжлэл амжилтгүй болсон байна. Шинэ нэхэмжлэл үүсгээд дахин оролдоорой.", "error");
      } else {
        notice("Төлбөр хүлээж байна. QPay-ээр төлсний дараа автоматаар баталгаажна.");
      }
    } catch (error) {
      if (invoiceId === currentInvoice) notice("Төлбөрийг түр шалгаж чадсангүй. Хэсэг хүлээгээд дахин шалгана.");
    } finally {
      checking = false;
      if (pollTimer && Date.now() - pollStarted > 10 * 60 * 1000) {
        stopPolling();
        notice("Автомат шалгалт 10 минутын дараа зогслоо. «Төлбөрийг одоо шалгах»-ыг дарж болно.");
      }
    }
  }

  checkButton.addEventListener("click", () => checkPayment());

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const amount = Number(amountInput.value);
    if (!Number.isSafeInteger(amount) || amount < 1000 || amount > 5000000) {
      notice("1,000₮–5,000,000₮ хооронд бүхэл дүн оруулна уу.", "error");
      amountInput.focus();
      return;
    }

    sequence += 1;
    const requestNumber = sequence;
    stopPolling();
    currentInvoice = "";
    currentAmount = 0;
    paymentPanel.hidden = true;
    qr.hidden = true;
    qr.removeAttribute("src");
    paymentLink.hidden = true;
    paymentLink.removeAttribute("href");
    checkButton.hidden = false;
    payButton.disabled = true;
    payButton.textContent = "Нэхэмжлэл үүсгэж байна…";
    notice("QPay нэхэмжлэл үүсгэж байна…");

    try {
      const response = await fetch("/api/create-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Нэхэмжлэл үүсгэж чадсангүй.");
      if (requestNumber !== sequence) return;
      if (!result.id) throw new Error("Нэхэмжлэлийн дугаар ирсэнгүй.");

      currentInvoice = result.id;
      currentAmount = amount;
      paymentAmount.textContent = formatMoney(result.amount || amount);

      if (typeof result.qrImage === "string" && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(result.qrImage)) {
        qr.src = result.qrImage;
        qr.hidden = false;
      }
      if (typeof result.shortUrl === "string") {
        try {
          const url = new URL(result.shortUrl);
          if (url.protocol === "https:" && (url.hostname === "qpay.mn" || url.hostname.endsWith(".qpay.mn"))) {
            paymentLink.href = url.href;
            paymentLink.hidden = false;
          }
        } catch (error) { /* ignore invalid gateway link */ }
      }
      if (qr.hidden && paymentLink.hidden) throw new Error("Төлөх QR эсвэл холбоос ирсэнгүй. Дахин оролдоно уу.");

      paymentPanel.hidden = false;
      notice("Нэхэмжлэл бэлэн боллоо. QPay-ээр төлөөд түр хүлээнэ үү.");
      pollStarted = Date.now();
      stopPolling();
      pollTimer = setInterval(() => checkPayment(result.id), 4000);
    } catch (error) {
      if (requestNumber === sequence) {
        paymentPanel.hidden = true;
        currentInvoice = "";
        notice(error.message || "Хүсэлт амжилтгүй боллоо. Дахин оролдоно уу.", "error");
      }
    } finally {
      if (requestNumber === sequence) {
        payButton.disabled = false;
        payButton.textContent = "♡ QPay-ээр дэмжих";
      }
    }
  });
})();
