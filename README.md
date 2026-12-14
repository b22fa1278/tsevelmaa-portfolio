# Цэвэлмаа — 3D System Explorer + QPay (Vercel)

Энэ нь анхны 3D портфолиог хэвээр үлдээж, сайн дурын дэмжлэг авах Botxon/QPay хэсэг нэмсэн **Vercel-д зориулсан хувилбар** юм. Эх сурвалжийн 3D аялал болон бүх төслийн демо өөрчлөгдөөгүй. Одоогийн `chatgpt.site` хувилбар өөрчлөгдөхгүй.

## 1. Vercel дээр байршуулах

Хоёр сонголттой:

### Одоо байгаа Vercel төслийг шинэчлэх (хуучин хаягаа хадгална)

ZIP-ийг компьютер дээрээ задлаад төслийн бүх файлыг агуулсан хавтсыг Terminal-аар нээнэ. Node.js суусан бол:

```bash
npm install -g vercel
vercel login
vercel link
vercel deploy --prod
```

`vercel link` асуухад **existing project**-ийг сонгож, өмнө QPay environment variable оруулсан төслөө заана. **Шинэ project үүсгэж болохгүй**. Амжилттай deployment-ийн дараа өмнөх Vercel хаяг шинэ кодоор ажиллана. Өмнө нь Production-д хадгалсан Botxon нууц түлхүүрийг шинэ ZIP-д оруулах шаардлагагүй.

GitHub холбоотой төсөл бол эдгээр файлыг хуучин repository-д нь commit/push хийнэ; Vercel автоматаар шинэ deployment үүсгэнэ.

### Анх удаа байрлуулах

**GitHub ашиглах:** ZIP-ийг задлаад энэ хавтасны бүх файл (index.html, app.js, styles.css, donation.js, donation.css, api/, package.json, vercel.json) бүхий шинэ GitHub repository үүсгэнэ. [Vercel](https://vercel.com/new) → **Add New → Project** → repository-г сонгоно. Framework Preset нь **Other**, Root Directory нь repository-ийн үндсэн хавтас байна. Build Command шаардахгүй.

**Vercel CLI ашиглах:** Node.js суулгасан бол Terminal дээр:

```bash
npm install -g vercel
cd tsevelmaa-vercel-qpay
vercel login
vercel --prod
```

`api/` доторх файл бүр Vercel-ийн сервер талын Function болж ажиллана. Зөвхөн `index.html`-ийг компьютер дээрээ нээхэд API ажиллахгүй, Vercel-д байршуулах шаардлагатай.

## 2. Botxon-ийн нууц түлхүүр оруулах

Vercel Dashboard → төслийн **Settings → Environment Variables** хэсэгт дараах гурван утгыг оруулна:

| Нэр | Утга |
| --- | --- |
| `BOTXON_GATEWAY_URL` | `https://botxon.chat` |
| `BOTXON_GATEWAY_KEY` | Botxon-оос авсан `gw_live_…` API key |
| `BOTXON_WEBHOOK_SECRET` | Botxon-оос авсан `whsec_…` webhook secret |

Production орчинд тохируулаад хадгална. **Secret** төрлийн утгаар хадгалахыг зөвлөж байна. Түлхүүрүүдийг `.env.example` дотор оруулахгүй, GitHub эсвэл HTML/JS файлуудад нийтлэхгүй. Тохиргоо нэмсний дараа Vercel дээр **Redeploy** хийх шаардлагатай.

## 3. Webhook URL тохируулах

Vercel Production домэйн тодорхой болсны дараа Botxon-д бүртгэлтэй webhook хаягаа дараах байдлаар тохируулна:

```text
https://ТАНЫ-САЙТ.vercel.app/api/botxon-webhook
```

Botxon дээр webhook хаягийг өөрчлөх хэсэг байхгүй бол Botxon-ийн дэмжлэгээс шинэ хаяг тохируулах аргыг асуугаарай.

Webhook-ийн гарын үсгийг server-side HMAC SHA-256-аар шалгана. Энэ хялбар дэмжлэгийн сайт webhook ирснийг бүртгэлийн өгөгдлийн санд хадгалахгүй, харин харагдаж буй төлбөрийн төлөвийг Botxon-ийн **GET `/invoices/{id}`**-ээр серверээс шалгадаг. Бүрэн санхүүгийн гүйлгээний бүртгэл, тайлан хэрэгтэй бол мэдээллийн сан нэмж хөгжүүлэх шаардлагатай.

## 4. Турших

1. Vercel сайт руу орж **Дэмжих** хэсгийг нээнэ.
2. 1,000₮–5,000,000₮ хооронд дүн оруулна.
3. **QPay-ээр дэмжих** → Botxon нэхэмжлэл үүсгээд QR эсвэл QPay холбоос харуулна. Gateway зөвхөн `qrText` өгсөн ч сервер QR зургийг үүсгэж харуулна.
4. Бодит төлбөр хийсний дараа сайт дөрвөн секунд тутамд төлөвийг шалгаад `paid` бол талархлын мессеж харуулна. 10 минутын дараа автомат шалгалт зогсоно; гараар дахин шалгаж болно.

**Анхаар:** Жинхэнэ төлбөрийг энд туршаагүй. Production-д байршуулсны дараа Botxon-оос зөвшөөрсөн бага дүнгээр шалгаж, өөрийн дансанд орсон эсэхийг баталгаажуулах хэрэгтэй. Шалгалтгүйгээр бусдад төлбөрийн холбоос нийтлэх хэрэггүй.

## Файлууд

- `index.html`, `styles.css`, `app.js`, `favicon.svg` — 3D портфолиогийн эх хувилбар.
- `donation.css`, `donation.js` — QPay дэмжлэгийн UI.
- `api/create-invoice.js` — Botxon нэхэмжлэл үүсгэх, `qrText`-ээс QR зураг гаргах; нууц түлхүүр браузер руу явуулахгүй.
- `api/payment-status.js` — төлбөрийг серверээс шалгах.
- `api/botxon-webhook.js` — webhook гарын үсэг шалгах.
- `.env.example` — нууцын **зөвхөн нэршил**, жишээ утга.
- `tests/gateway.test.js` — жинхэнэ мөнгө ашиглахгүй API тестүүд.

Тестийг Node.js 20+ дээр `npm test` гэж ажиллуулна.
