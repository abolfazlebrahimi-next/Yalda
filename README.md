# هفت‌خوان یلدا | نبرد قهرمانان — Yalda Multiplayer Quiz

بازی مسابقه‌ای زنده‌ی شاهنامه برای شب یلدا: **هفت‌خوان** (هر پرسش یک خان)، نبرد تصادفی با بازیکنان آنلاین یا یکی از شخصیت‌های شاهنامه، اتاق خانوادگی با کد دعوت، امتیازدهی در سمت سرور، جدول رتبه‌بندی جهانی (Elo) و کارنامه‌ی قابل اشتراک.

«شب یلدا، وقت قهرمان شدنه!»

> **ساختار پروژه به‌روزرسانی شد:** مخزن حالا دو اپ مستقل دارد — `frontend/` (Next.js) و `backend/` (Node + Socket.IO) — و دیتابیس **MySQL** است.
> راهنمای مهاجرت از نسخه‌ی تک‌پروسه‌ی SQLite در انتهای همین فایل آمده است.

---

## ۱. ساختار پروژه

```
yalda/
├── frontend/                  # Next.js 16 (App Router) — RTL، موبایل‌فرست
│   ├── app/                   # صفحات: /، /duel، /family، /family/[code]، /leaderboard، /admin
│   ├── components/            # کامپوننت‌های UI، تصویرسازی SVG، کارت اشتراک، فرم لید
│   ├── lib/                   # کلاینت REST، سوکت، هویت محلی، اعداد فارسی
│   ├── public/fonts/          # وزیرمتن (self-hosted woff2)
│   ├── next.config.mjs        # پروکسی /api و /socket.io به بک‌اند
│   ├── Dockerfile
│   └── .env.local.example
│
├── backend/                   # Express REST + Socket.IO + MySQL
│   ├── src/
│   │   ├── server.js          # ورودی: HTTP + Socket.IO، اتصال/ری‌تری دیتابیس
│   │   ├── api.js             # REST: session، leaderboard، room، leads، admin، health
│   │   ├── engine.js          # موتور بازی بلادرنگ (matchmaking، اتاق‌ها، امتیاز، Elo)
│   │   ├── db.js              # لایه‌ی MySQL (mysql2/promise) + کش سؤالات
│   │   └── constants.js       # زمان‌ها و پارامترهای بازی
│   ├── db/
│   │   ├── schema.sql         # اسکیمای MySQL (idempotent — در هر بوت اجرا می‌شود)
│   │   └── questions.json     # بانک اولیه‌ی ۳۰ سؤال (فقط بار اول seed می‌شود)
│   ├── scripts/
│   │   ├── qa-test.mjs        # تست چندنفره‌ی واقعی روی سوکت‌ها (۷۱ assertion)
│   │   └── oppo.mjs           # حریف اسکریپتی برای تست دستی UI
│   ├── Dockerfile
│   └── .env.example
│
├── docker-compose.yml         # MySQL + backend + frontend
├── package.json               # workspaces + اسکریپت‌های dev/start/db
└── .env.example               # رمزهای compose
```

**پورت‌ها:** فرانت‌اند `3000` · بک‌اند `4000` · MySQL `3306`.

مرورگر فقط با فرانت‌اند صحبت می‌کند؛ درخواست‌های `/api/*` و `/socket.io/*` با
`rewrites` نکست به بک‌اند پروکسی می‌شوند (بدون CORS و بدون افشای آدرس بک‌اند).

## ۲. پیش‌نیازها

- Node.js ≥ 20
- MySQL 8.0 (یا MariaDB ≥ 10.6) — یا فقط Docker برای بالا آوردن دیتابیس

## ۳. راه‌اندازی سریع (توسعه)

```bash
# ۱) دیتابیس
cp .env.example .env                 # رمزها/نام دیتابیس
docker compose up -d mysql           # MySQL روی 127.0.0.1:3306

# ۲) وابستگی‌ها (workspaces: هم فرانت هم بک)
npm install

# ۳) متغیرهای محیطی
cp backend/.env.example backend/.env     # DB_USER/DB_PASSWORD/ADMIN_TOKEN
cp frontend/.env.local.example frontend/.env.local

# ۴) اجرا (هر دو اپ با هم)
npm run dev
```

سپس `http://localhost:3000` را باز کنید. بررسی سلامت: `GET /api/health` (از همان فرانت هم کار می‌کند: `http://localhost:3000/api/health`).

اسکریپت‌های کمکی:

| دستور | کار |
| --- | --- |
| `npm run dev` | فرانت + بک با hot reload |
| `npm run dev:backend` / `npm run dev:frontend` | فقط یکی از دو سرویس |
| `npm run build` | بیلد پروداکشن فرانت‌اند |
| `npm start` | اجرای پروداکشن هر دو |
| `npm run db:up` / `npm run db:down` | بالا/پایین کردن MySQL |
| `npm run db:shell` | شل `mysql` داخل کانتینر |
| `npm run qa` | تست چندنفره‌ی سوکت‌ها روی بک‌اند در حال اجرا |

## ۳.۱ وصل کردن فرانت به سرور اصلی

مرورگر همیشه فقط با خودِ فرانت حرف می‌زند؛ `/api/*` و `/socket.io/*` با `rewrites` نکست
به بک‌اند پروکسی می‌شوند. پس تنها تنظیم لازم، آدرس بک‌اند است:

```bash
# frontend/.env.local
BACKEND_ORIGIN=https://api.your-domain.com     # یا http://127.0.0.1:4000 در لوکال
```

اگر می‌خواهید مرورگر مستقیم به بک‌اند وصل شود (بدون پروکسی):

```bash
NEXT_PUBLIC_API_URL=https://api.your-domain.com
NEXT_PUBLIC_SOCKET_URL=https://api.your-domain.com
# و روی بک‌اند: CORS_ORIGINS=https://www.your-domain.com
```

بررسی اتصال:

| مسیر | انتظار |
| --- | --- |
| `GET /api/health` | `{"ok":true,"db":"up",…}` (اگر `db` بیاید روی `down` یعنی MySQL/بک‌اند نیست) |
| `GET /api/meta` | `questionsPerMatch: 7` و نام بازی |
| `GET /api/leaderboard` | داده‌ی واقعی؛ وقتی سرور نباشد UI بنر «پیش‌نمایش آفلاین» نشان می‌دهد |

حالت آفلاین (جدول و نبرد نمونه) فقط وقتی فعال می‌شود که سرور واقعاً در دسترس نباشد،
یا با `NEXT_PUBLIC_DEMO=1` به‌صورت دستی. هیچ درخواستی دیگر «موفقِ جعلی» برنمی‌گرداند:
ثبت شماره، کد دعوت، پنل مدیر و مدیریت سؤال خطای واقعی سرور را نشان می‌دهند.

## ۴. پشته‌ی فنی

| لایه | فناوری | چرا |
| --- | --- | --- |
| Frontend | Next.js 16 (App Router) + React 19، CSS اختصاصی | سریع، RTL-first، بدون وابستگی UI سنگین |
| Realtime | Socket.IO (WebSocket + polling fallback) | پایدار روی شبکه‌ی ضعیف موبایل ایران |
| REST | Express (پورت جدا از فرانت) | جداسازی کامل فرانت/بک |
| Database | **MySQL 8** با `mysql2/promise` | تراکنش‌های واقعی، چندنویس، بکاپ استاندارد |
| Fonts | Vazirmatn (متن) + Shoor Rounded (تیتر/امتیاز) — self-hosted woff2 | بدون CDN، سازگار با شبکه‌های فیلترشده |

## ۵. نقشه‌ی امکانات (P0–P2)

- **P0** لندینگ + ورود نام مستعار (ذخیره در localStorage) — `frontend/app/page.jsx`
- **P0** matchmaking بلادرنگ (صف FIFO)؛ اگر تا `BOT_FALLBACK_MS` حریف واقعی نیاید، یکی از شش شخصیت شاهنامه با سختیِ متناسب با امتیازش به میدان می‌آید — `backend/src/engine.js`
- **P0** اتاق خانوادگی با کد ۶ نویسه‌ای + QR + لینک دعوت — `frontend/app/family/*`
- **P0** ۷ سؤال (= هفت‌خوان) همگام برای همه‌ی بازیکنان با deadline مشترک
- **P0** امتیازدهی در سمت سرور (۱۰۰ امتیاز + حداکثر ۳۰ امتیاز سرعت؛ پاسخ درست تا قبل از ثبت ارسال نمی‌شود)
- **P0** جدول جهانی نبردها (Elo + برد، ۱۰۰ نفر اول، صفحه‌بندی، رتبه‌ی من)
- **P0** جدول مستقل اتاق خانوادگی (زنده + رتبه‌بندی نهایی ذخیره‌شده) — جدول `room_results`
- **P1** صفحه‌ی نتیجه، مسابقه‌ی دوباره، کارت اشتراک (canvas 1080×1920 + Web Share)، هویت پایدار
- **P2** ثبت شماره‌ی والدین (`POST /api/leads` با dedupe و consent)، پنل مدیریت `/admin`، انیمیشن‌ها، آمار

## ۶. دیتابیس MySQL

اسکیما در `backend/db/schema.sql` است و **در هر بوت** با `CREATE TABLE IF NOT EXISTS` اجرا می‌شود (بدون نیاز به migration دستی). بانک ۳۰ سؤال فقط وقتی جدول `questions` خالی باشد از `backend/db/questions.json` پر می‌شود؛ بعد از آن منبع حقیقت فقط دیتابیس است.

| جدول | کاربرد |
| --- | --- |
| `players` | هویت، Elo، برد/باخت/مساوی، تعداد بازی، امتیاز، پاسخ درست/کل |
| `questions` | بانک سؤال (گزینه‌ها JSON، پاسخ درست، توضیح، دسته، سختی، فعال) |
| `matches` / `match_participants` | رکورد نبرد + نتیجه‌ی هر بازیکن |
| `answers` | هر پاسخ ثبت‌شده (UNIQUE روی match/player/question → ضدتکرار) |
| `family_rooms` / `room_participants` | اتاق‌ها + شرکت‌کنندگان زنده |
| `room_results` | رتبه‌بندی نهایی هر بازی خانوادگی (جدا از جدول جهانی) |
| `leads` | شماره‌ی والدین (UNIQUE)، رضایت، نام مستعار |

نکات پیاده‌سازی:
- تمام نوشتن‌های چندردیفی داخل تراکنش (`DB.withTransaction`) انجام می‌شود.
- بانک سؤال در حافظه کش می‌شود (خواندن همگام برای هر broadcast) و پس از هر تغییر در پنل مدیریت دوباره بارگذاری می‌شود.
- `dateStrings: true` و `decimalNumbers: true` تا خروجی REST همان شکل قبلی (رشته‌ی تاریخ، عدد اعشاری) را داشته باشد.

اتصال دیتابیس با ری‌تری انجام می‌شود (`DB_CONNECT_RETRIES`, پیش‌فرض ۱۰ تلاش هر ۳ ثانیه) تا در docker-compose که MySQL دیر بالا می‌آید، سرویس کرش نکند.

### خطای `PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED`

MySQL 8 به‌صورت پیش‌فرض از پلاگین `caching_sha2_password` استفاده می‌کند. روی اتصال **بدون TLS**، درایور باید کلید عمومی RSA سرور را بگیرد تا رمز را هش کند و MySQL این کار را رد می‌کند:

```
Error: PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED …
```

چون توسعه‌ی محلی/docker روی loopback یا شبکه‌ی خصوصی است، این پروژه از این پس `allowPublicKeyRetrieval` را فعال می‌کند. کلیدهای مربوطه:

| متغیر | پیش‌فرض | کاربرد |
| --- | --- | --- |
| `DB_ALLOW_PUBLIC_KEY` | `true` | اجازه‌ی گرفتن کلید عمومی RSA (برای MySQL 8 بدون TLS) |
| `DB_SSL` | `false` | اتصال رمزنگاری‌شده (برای دیتابیس راه دور توصیه می‌شود) |
| `DB_SSL_VERIFY` | `true` | بررسی گواهی سرور در حالت SSL |
| `DB_CONNECT_TIMEOUT_MS` | `10000` | مهلت هر تلاش اتصال |

اگر دیتابیس راه دور دارید: `DB_SSL=true` (و در صورت self-signed بودن، `DB_SSL_VERIFY=false`). در شبکه‌ی نامطمئن `DB_ALLOW_PUBLIC_KEY=false` بگذارید.

### اجرای دستی بدون Docker

```sql
CREATE DATABASE yalda CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'yalda'@'%' IDENTIFIED BY 'yalda';
GRANT ALL PRIVILEGES ON yalda.* TO 'yalda'@'%';
```

## ۷. متغیرهای محیطی

**backend/.env**

| متغیر | پیش‌فرض | توضیح |
| --- | --- | --- |
| `PORT` / `HOST` | `4000` / `0.0.0.0` | پورت و اینترفیس API + Socket.IO |
| `DB_HOST` / `DB_PORT` | `127.0.0.1` / `3306` | آدرس MySQL |
| `DB_USER` / `DB_PASSWORD` / `DB_NAME` | `yalda` / `yalda` / `yalda` | اعتبارنامه و نام دیتابیس |
| `DB_POOL_SIZE` | `10` | اندازه‌ی pool |
| `DB_CONNECT_RETRIES` / `DB_CONNECT_DELAY_MS` | `10` / `3000` | ری‌تری اتصال در بوت |
| `ADMIN_TOKEN` | — | **در پروداکشن الزامی**؛ بدون آن `/api/admin/*` پاسخ 503 می‌دهد |
| `PUBLIC_BASE_URL` | — | آدرس پایه در کارت اشتراک |
| `CORS_ORIGINS` | خالی (همه) | لیست دامنه‌های مجاز، جداشده با کاما |

**frontend/.env.local**

| متغیر | پیش‌فرض | توضیح |
| --- | --- | --- |
| `BACKEND_ORIGIN` | `http://127.0.0.1:4000` | مقصد پروکسی `/api` و `/socket.io` |
| `NEXT_PUBLIC_API_URL` | خالی (same-origin) | فقط اگر بک‌اند روی origins عمومی جدا باشد |
| `NEXT_PUBLIC_SOCKET_URL` | خالی (same-origin) | همان، برای سوکت |

هیچ secret دیگری لازم نیست؛ بازی هیچ API خارجی مصرف نمی‌کند. `.env` را هرگز commit نکنید.

## ۸. ویرایش سؤال‌ها

- بانک اولیه: `backend/db/questions.json` (فقط بار اول seed می‌شود).
- ویرایش زنده: پنل `/admin` با توکن `ADMIN_TOKEN` — تغییر متن/گزینه‌ها/پاسخ درست/توضیح/دسته/سختی، افزودن سؤال، غیرفعال‌کردن سؤال بد (فوراً از بازی خارج می‌شود)، حذف.
- تغییرات پنل بلافاصله روی کش سرور اعمال می‌شود؛ نیازی به ری‌استارت نیست.

## ۹. دیپلوی

**الف) Docker Compose (پیشنهادی)**

```bash
cp .env.example .env        # رمز root و کاربر MySQL
export ADMIN_TOKEN=$(openssl rand -hex 16)
docker compose up --build -d
# فرانت: http://HOST:3000 · بک: http://HOST:4000 · health: /api/health
```

داده‌ی MySQL روی volume `mysql-data` می‌ماند؛ بکاپ: `docker compose exec mysql mysqldump -uyalda -pyalda yalda > yalda.sql`.

**ب) اجرای مستقیم روی سرور**

```bash
npm ci
npm run build
NODE_ENV=production ADMIN_TOKEN=… npm run start   # یا دو سرویس جدا با pm2/systemd
```

- پشت nginx: فقط فرانت را expose کنید و `/api` و `/socket.io` را به بک‌اند پروکسی کنید (یا همان rewrites نکست را استفاده کنید و بک‌اند را داخلی نگه دارید).
- برای WebSocket در nginx، هدرهای `Upgrade`/`Connection` را عبور دهید.
- `GET /api/health` برای uptime probe (کد ۵۰۳ اگرMySQL در دسترس نباشد).

## ۱۰. تست

```bash
# بک‌اند باید در حال اجرا باشد
npm run qa                                     # QA_URL پیش‌فرض http://127.0.0.1:4000
QA_URL=https://api.example.com QA_ADMIN_TOKEN=… npm run qa
```

`qa-test.mjs` با ۲۰+ کلاینت واقعی سوکت، ماتریس کامل را می‌سنجد: matchmaking، یکسانی توالی سؤال‌ها، عدم افشای پاسخ درست، سازگاری امتیاز و برنده، نوشتن در جدول رتبه‌بندی، لغو/تایم‌اوت صف، ورود هم‌زمان، قطع اتصال/رهاکردن بازی، چرخه‌ی اتاق خانوادگی، جداسازی اتاق‌ها، پاسخ تکراری، کد نامعتبر، اعتبارسنجی و dedupe لید، احراز هویت پنل و فعال/غیرفعال کردن سؤال، و جلوگیری از بازی با خود.

## ۱۱. مهاجرت از نسخه‌ی قبلی (SQLite، تک‌پروسه)

- مسیرهای قبلی `app/`, `components/`, `lib/`, `public/` → داخل `frontend/`، و `server/`, `server.js` → داخل `backend/src/` منتقل شده‌اند.
- فرانت و بک دیگر یک پروسه نیستند: فرانت روی `3000` و بک روی `4000` اجرا می‌شود و با `rewrites` به هم وصل می‌شوند.
- SQLite (`better-sqlite3`, فایل `data/yalda.db`) کاملاً حذف شد؛ همه‌ی کوئری‌ها MySQL هستند و async شده‌اند.
- `deploy/start.sh` و تنظیمات دیپلوی تک‌سایتی قبلی حذف شدند (`docker-compose.yml` جای آن‌ها را گرفته است). فایل `.zcode-site.json` فقط به‌عنوان شناسه‌ی سایت قدیمی نگه داشته شده و با این ساختار جدید کاربردی ندارد.
- داده‌های داخل فایل SQLite قدیمی به‌طور خودکار منتقل نمی‌شوند؛ اگر لازم است، با یک اسکریپت یک‌باره (`SELECT` از SQLite → `INSERT` در MySQL) منتقل کنید. سؤال‌ها دوباره از `questions.json` seed می‌شوند و بازیکنان/نبردهای قدیمی معمولاً ارزش مهاجرت ندارند.

## ۱۲. طراحی، کاراکترها و صفحات

همهٔ صفحات یک زبان بصری واحد دارند: روشن، مینیمال، قرمز/سبز، فول‌اسکرین و مبتنی بر کاراکترهای تصویری.

| صفحه | مسیر | فایل |
| --- | --- | --- |
| صفحهٔ اول فول‌اسکرین (کلاژ بنتو + دو دکمه + نوار ناوبری) | `/` | `frontend/app/page.jsx` |
| ورود سه‌گامی: شمارهٔ موبایل → کد پنج‌رقمی → نام و نام خانوادگی | `/login` | `frontend/app/login/page.jsx` |
| پروفایل قهرمانی: کارت، آمار، انتخاب پروفایل آماده، ویرایش نام، خروج | `/profile` | `frontend/app/profile/page.jsx` |
| تالار قهرمانان (سکوی سه‌نفره با تاج + شیت رتبه‌ها) | `/leaderboard` | `frontend/app/leaderboard/page.jsx` |
| میدان نبرد تن‌به‌تن | `/duel` | `frontend/app/duel/page.jsx` |
| رقابت خانوادگی + اتاق | `/family`، `/family/[code]` | همان مسیرها |
| پنل مدیریت سؤال‌ها | `/admin` | `frontend/app/admin/page.jsx` |
| راهنمای زندهٔ طراحی | `/design` | `frontend/app/design/page.jsx` |

**کاراکترها (ساختهٔ خودمان):** شش رندر سه‌بعدی در `frontend/public/art/` — `hero-boy`، `hero-girl-question`، `hero-girl-trophy`، `hero-boy-book`، `hero-girl-gamer`، `hero-boy-lantern`. پس‌زمینهٔ سفید با flood-fill حذف، لبه‌ها نرم و همه به WebP تبدیل شده‌اند (۳۲–۱۸۰ کیلوبایت). برای آواتار گرد هر کاراکتر یک برش چهرهٔ مربعی هم ساخته شده (`av-*.webp`). هیچ تصویر استوک یا CDN خارجی در پروژه نیست.

**ورود (OTP):** `frontend/lib/auth.js` — شمارهٔ موبایل نرمال می‌شود (ارقام فارسی/عربی، `+98`، `0098`)، کد پنج‌رقمی با TTL دو دقیقه و حداکثر ۵ تلاش ساخته می‌شود و در `localStorage` نگه داشته می‌شود؛ چون در این نسخه درگاه پیامک وصل نیست، کد در خود صفحه به‌صورت «کد نمایشی» نشان داده می‌شود. برای اتصال واقعی فقط `startOtp` را به یک `POST /api/auth/start` وصل کنید که پیامک می‌فرستد و هش کد را ذخیره می‌کند؛ بقیهٔ صفحه‌ها دست‌نخورده می‌مانند.

**پروفایل‌ها:** `frontend/lib/avatars.js` شش «پروفایل آماده» (چهره + رنگ + شعار) تعریف می‌کند؛ هر دستگاه بر اساس شناسهٔ خودش یک پروفایل پیش‌فرض می‌گیرد (`avatarForPlayer`) و می‌تواند از `/profile` هر چهرهٔ دیگری را انتخاب کند. نام، شماره و چهره در `lib/identity.js` ذخیره می‌شوند و `playerId` (کلید سرور و Elo) هرگز با خروج پاک نمی‌شود.

**دسترسی:** `/duel` و `/family` اگر کاربر وارد نشده باشد به `/login?next=…` هدایت می‌شوند.

**سیستم طراحی:** `frontend/app/design.css` (کلاس‌های روشن: `lp-`, `lm-`, `ds-`, `res-`) + `frontend/app/theme-light.css` (لایهٔ روشن صفحات بازی `lt-`، صفحهٔ اول `home-`، ورود `auth-`، پروفایل `pf-`, آواتار `av`). پالت: قرمز `#C4303F`، سبز `#1E7A4F`، کهربایی `#E9A93C`، کاغذ `#F6F3EC`.

**تالار قهرمانان:** کارت گرد با هدر (بستن / عنوان + ماه / منوی مرتب‌سازی)، سکوی سه‌نفره با بلوک‌های رنگی (نقره‌ای آبی ۲، طلایی-نارنجی ۱، کهربایی ۳) و تاج قهرمان، و شیت پایین با ردیف‌های چهره/نام/امتیاز و چیپ سبز-قرمز روند. چهره‌ها بر پایهٔ شناسهٔ هر بازیکن از میان شش کاراکتر انتخاب می‌شوند.

**ناوبری:** نوار شناور پایین با پنج مقصد — خانه، نبرد، خانواده، تالار، پروفایل (آیکون پروفایل، چهرهٔ انتخاب‌شدهٔ بازیکن است).

## ۱۳. حالت نمایش بدون بک‌اند (فرانت‌تنها)

برای بررسی دیزاین لازم نیست MySQL و بک‌اند بالا باشند. اگر API یا سوکت در دسترس نباشد (یا `NEXT_PUBLIC_DEMO=1` ست شود)، فرانت خودش به داده و موتور محلی سوییچ می‌کند:

| فایل | کار |
| --- | --- |
| `frontend/lib/demo.js` | ۱۲ بازیکن نمونه، ۱۲ سؤال شاهنامه و دو موتور بازی محلی (نبرد تن‌به‌تن و اتاق خانوادگی) |
| `frontend/lib/api.js` | هر خواندن اگر خطا بدهد یا خالی باشد، از دادهٔ نمایشی پر می‌شود؛ `isOffline()` برای نمایش بنر |
| `frontend/app/duel/page.jsx` | بعد از ۲.۲ ثانیه بی‌اتصال، نبرد محلی با حریف مصنوعی (۸ سؤال، امتیاز سرعت، کارت نتیجه) |
| `frontend/components/demo-family.jsx` | اتاق خانوادگی محلی: کد نمایشی، ۳ مهمان، ۸ سؤال، جدول نهایی |
| `frontend/app/admin/page.jsx` | بانک سؤال نمایشی؛ هر توکنی (مثلاً `demo`) پذیرفته می‌شود (فقط نمایشی) |

چیزهایی که در این حالت کار می‌کنند: ورود با کد نمایشی، پروفایل و انتخاب چهره، تالار قهرمانان، نبرد کامل با حریف مصنوعی، اتاق خانوادگی نمایشی، پنل مدیریت (فقط نمایش). چیزی به سرور نمی‌رود و امتیازی ذخیره نمی‌شود.

برای اجرای فرانت روی هر پورت و صرفاً برای دیزاین:

```bash
npm install
npm run dev --workspace @yalda/frontend      # http://localhost:3000
```

## ۱۴. عیب‌یابی

- **`Git: You are not currently on a branch`** (VS Code/Commit fails) — کلون در حالت detached HEAD است. شعبه‌ی کار را برگردانید:

  ```bash
  git fetch origin
  git switch arena/3046c104-yalda        # اگر شعبه از قبل هست
  # یا اگر نبود:
  git switch -c arena/3046c104-yalda --track origin/arena/3046c104-yalda
  ```

  اگر روی HEAD فعلی کامیت‌های محلی دارید که نمی‌خواهید از دست بروند، اول `git switch -c my-work` بزنید و بعد merge/rebase کنید.

- **`PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED`** — بخش «۶. دیتابیس MySQL» را ببینید (`DB_ALLOW_PUBLIC_KEY` / `DB_SSL`).

- **صفحه‌ای بدون استایل بالا می‌آید** — معمولاً کش مرورگر روی چانک CSS است؛ یک‌بار hard reload (`Ctrl+Shift+R`). بیلد تستی را با `npm run build:check --workspace @yalda/frontend` بزنید تا کش سرور dev (`.next/dev`) خراب نشود.

## ۱۵. محدودیت‌های شناخته‌شده

- وضعیت بلادرنگ (صف، نبردها و اتاق‌های زنده) در حافظه‌ی یک پروسه است؛ برای مقیاس افقی به Redis/pub-sub نیاز است (دیتابیس از قبل MySQL و چندنویس است).
- اتصال دیتابیس با یک pool مشترک؛ برای ترافیک سنگین `DB_POOL_SIZE` را متناسب با `max_connections` تنظیم کنید.
- سؤال‌ها پیش‌نویس اولیه هستند؛ قبل از انتشار عمومی در `/admin` بازبینی کنید.
- کارت اشتراک با canvas ساخته می‌شود؛ Web Share با فایل روی موبایل Chromium/Safari کار می‌کند، دسکتاپ fallback به کپی/دانلود دارد.
- در صف، بازیکن واقعی لازم است؛ ربات وجود ندارد و پیام «حریف پیدا نشد» نمایش داده می‌شود.
- ورود با کد پیامکی در این نسخه «نمایشی» است (کد داخل صفحه نشان داده می‌شود)؛ برای پیامک واقعی باید `lib/auth.js` به یک سرویس OTP سمت سرور وصل شود.
