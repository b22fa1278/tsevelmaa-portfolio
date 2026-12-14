# Цэвэлмаа — System Explorer

SWE334 Интернэт програмчлал · Бие даалт 2 · Хувийн портфолио вэбсайт.

Энэ портфолио нь бүтээлүүдээ жагсаалт хэлбэрээр биш, **дотор нь орж аялдаг жижиг 3D ертөнц** болгон харуулдаг. Систем бүрийг INPUT → LOGIC → DATA → OUTPUT гэсэн дөрвөн зангилаагаар задалж, зочин өөрөө товшиж туршдаг жижиг демотой.

## Бүтээлч санаа

| Санаа | Хэрхэн хэрэгжүүлсэн |
| --- | --- |
| **3D System Hub** | Three.js биш, зөвхөн CSS `perspective`, `transform-style: preserve-3d`, `translate3d`-аар хийсэн. Хулганаар чирж эргүүлэх, W/S-ээр ойртох, 1–4 товчоор портал руу шууд орно. |
| **Систем бүр 4 зангилаатай** | Shop.mn, RentalSystem, CourseFlow, StudyMate тус бүрийг оролт, логик, өгөгдөл, үр дүнгээр нь тайлбарлана. |
| **Ажилладаг мини демо** | Сагсанд бараа нэмэх, үүрэг солих, хичээл сонгох төлөв, StudyMate-ийн Leitner давтлагын карт (эргүүлж, «Мэдсэн/Мартсан» дарахад 1–5 хайрцагт шилжинэ). |
| **Нуугдмал консол (easter egg)** | `` ` `` товч эсвэл footer дахь `›_` товчоор терминал нээгдэнэ: `help`, `whoami`, `ls`, `open study`, `skills`, `contact`… бас нэг нууц команд бий. |
| **Өөрийн брэнд** | «Ц» лого, lime + teal өнгө, DM Mono + Manrope фонт, бүх график CSS ба Unicode тэмдгээр зурсан. |

## Заавал байх 5 зүйл

| Шаардлага | Хаана |
| --- | --- |
| Нэр, чиглэл, нэг өгүүлбэр | Нүүр хэсэг (`#top`) |
| Миний тухай, ур чадвар | `#about`, `#skills` |
| 3+ бүтээл: зураг, тайлбар, холбоос | `#projects`: StudyMate (сайт + GitHub), Coffee Journey (сайт + GitHub), Shop.mn, RentalSystem, CourseFlow (3D демо) |
| Холбоо барих | `#contact`: и-мэйл, GitHub |
| Responsive, байршуулалт | 1000px, 700px, 400px-ийн media query; утсан дээр порталууд 2×2. Vercel дээр байршсан |

## Технологи

- HTML, CSS, JavaScript (сан, framework ашиглаагүй)
- CSS 3D transform, CSS animation
- Vercel Serverless Functions (`api/`): QPay дэмжлэгийн нэхэмжлэл үүсгэх, төлөв шалгах, webhook
- `qrcode` npm сан: QR зураг үүсгэх

## Файлын бүтэц

```
index.html        бүх хэсэг ба 3D ертөнцийн бүтэц
styles.css        загвар, 3D байрлал, responsive
app.js            3D камер, портал, үе шат, демонууд
console.js        нуугдмал системийн консол
donation.js/.css  QPay дэмжлэгийн хэсэг
api/              Vercel serverless функцүүд
assets/           бүтээлүүдийн дэлгэцийн зураг
tests/            API тест (жинхэнэ мөнгө ашиглахгүй)
```

## Ажиллуулах

`index.html`-ийг хөтчөөр нээхэд л портфолио ажиллана. QPay хэсэг зөвхөн Vercel дээр (API функцтэй) ажиллана.

```bash
npm install
npm test        # API тест
```

## Байршуулах (Vercel)

1. Vercel → Add New → Project → энэ репог сонгоно. Framework Preset: **Other**, Build command шаардлагагүй.
2. QPay дэмжлэг ашиглах бол Settings → Environment Variables-д `BOTXON_GATEWAY_URL`, `BOTXON_GATEWAY_KEY`, `BOTXON_WEBHOOK_SECRET`-ийг **Sensitive** төрлөөр нэмнэ. Утгыг код болон GitHub-д хэзээ ч бичихгүй (`.env.example`-д зөвхөн нэр нь бий).
3. Webhook хаяг: `https://<домэйн>/api/botxon-webhook`. Гарын үсгийг HMAC SHA-256-аар шалгана.

## Эх сурвалж

- Фонт: [DM Mono](https://fonts.google.com/specimen/DM+Mono), [Manrope](https://fonts.google.com/specimen/Manrope) — Google Fonts (SIL Open Font License)
- `assets/` доторх зургууд нь миний өөрийн StudyMate болон Coffee Journey төслийн дэлгэцийн зураг
- Дүрс тэмдэг: Unicode тэмдэгт (◇ ▤ ⌘ ✦ ✳)
- Хөгжүүлэлтэд AI хэрэгсэл (ChatGPT, Claude) ашигласан
