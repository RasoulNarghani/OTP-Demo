# OTP Code Verification | تأیید کد یکبار مصرف

[English](#english) · [فارسی](#فارسی)

---

## English

A lightweight 5-digit OTP verification screen with light/dark themes, a glass-style card, paste support, and a resend countdown. Plain HTML, CSS and JavaScript, with no dependencies.

### Project structure

```
otp-project/
├── index.html   # markup: card, 5 inputs, verify button, resend row
├── style.css    # all visual styles + theme variables (light / dark)
└── script.js    # all behavior: input handling, verify, timer, theme toggle
```

Style and logic are fully separated: `style.css` only controls appearance, and `script.js` only controls behavior. Link them in `index.html`:

```html
<link rel="stylesheet" href="style.css">
<script src="script.js"></script> <!-- place before </body> -->
```

### How it works

1. **Inputs:** Five single-digit fields (`maxlength="1"`, `inputmode="numeric"`). Non-digit characters are removed on input.
2. **Auto focus:** Typing a digit moves focus to the next field. Pressing Backspace on an empty field moves back to the previous one. The first field is focused on load.
3. **Paste:** Pasting a code fills all fields at once (digits only, up to 5) and focuses the next empty field.
4. **Verify button:** It stays disabled (`--accent-disable`) until all five fields are filled, then gets the `.active` class and turns `--accent`.
5. **Validation (demo):** In the demo, the correct code is `12345`. A wrong code adds the `.error` class to all inputs (red border and a short shake animation) for 400 ms. Replace this check with a real API call in production.
6. **Resend timer:** A 60-second countdown is shown in `mm:ss` format. When it ends, the timer is replaced by a "resend" link.
7. **Theme:** The `data-theme` attribute (`light` / `dark`) on `<body>` switches every CSS variable. The demo button toggles it for testing.

### Theming

Colors and the glass effect are CSS variables defined per theme:

| Variable | Purpose |
|---|---|
| `--bg-main`, `--bg-soft`, `--bg-header`, `--bg-disable` | Backgrounds |
| `--txt-main`, `--txt-soft`, `--txt-disable` | Text colors |
| `--accent`, `--accent-disable` | Primary and disabled-primary color |
| `--red`, `--red-soft`, `--success`, `--warning` | State colors |
| `--border`, `--background`, `--blur-filter`, `--box-shadow`, `--inset-shadow` | Glass card surface |

To change the look, edit these variables in `style.css` only.

### Customizing

- **Code length:** Add or remove `<input>` elements in the HTML. The script reads the inputs from `#otpInputs`, so no JS change is needed. Update the description text to match.
- **Timer duration:** Change the starting `seconds` value in `script.js`.
- **Correct code / API:** Edit the verify click handler in `script.js`.
- **Fonts:** The font stack is `Samim`, `Mikhak`, then system fonts. Load them yourself (for example with `@font-face`) or replace them.
- **Digit order:** `.otp-inputs` uses `direction: ltr`, so digits stay left-to-right even on an RTL page.

### Usage

Open `index.html` in any modern browser. No build step or server is needed.

---

<div dir="rtl">

## فارسی

یک صفحه‌ی سبک تأیید کد یکبار مصرف ۵ رقمی با تم روشن و تیره، کارت شیشه‌ای، پشتیبانی از paste و تایمر ارسال مجدد. فقط HTML، CSS و JavaScript ساده است و به هیچ کتابخانه‌ای نیاز ندارد.

### ساختار پروژه

```
otp-project/
├── index.html   # ساختار: کارت، ۵ ورودی، دکمه‌ی تأیید، بخش ارسال مجدد
├── style.css    # همه‌ی استایل‌ها + متغیرهای تم (روشن / تیره)
└── script.js    # همه‌ی منطق: مدیریت ورودی، تأیید، تایمر، تغییر تم
```

استایل و منطق کاملاً از هم جدا هستند: `style.css` فقط ظاهر را کنترل می‌کند و `script.js` فقط رفتار را. در `index.html` به این شکل وصلشان کنید:

```html
<link rel="stylesheet" href="style.css">
<script src="script.js"></script> <!-- قبل از </body> -->
```

### نحوه‌ی کار

۱. **ورودی‌ها:** پنج فیلد تک‌رقمی (`maxlength="1"` و `inputmode="numeric"`). کاراکترهای غیرعددی هنگام تایپ حذف می‌شوند.

۲. **فوکوس خودکار:** با تایپ هر رقم، فوکوس به فیلد بعدی می‌رود. زدن Backspace روی فیلد خالی، فوکوس را به فیلد قبلی برمی‌گرداند. هنگام بارگذاری، فیلد اول فوکوس دارد.

۳. **Paste:** با paste کردن کد، همه‌ی فیلدها یکجا پر می‌شوند (فقط ارقام، حداکثر ۵ رقم) و فوکوس روی اولین فیلد خالی می‌رود.

۴. **دکمه‌ی تأیید:** تا زمانی که هر پنج فیلد پر نشده باشد غیرفعال است (`--accent-disable`)، سپس کلاس `.active` می‌گیرد و رنگ `--accent` پیدا می‌کند.

۵. **اعتبارسنجی (دمو):** در نسخه‌ی دمو کد درست `12345` است. کد اشتباه به مدت ۴۰۰ میلی‌ثانیه کلاس `.error` را به همه‌ی ورودی‌ها اضافه می‌کند (حاشیه‌ی قرمز و انیمیشن لرزش کوتاه). در پروژه‌ی واقعی این بخش را با فراخوانی API جایگزین کنید.

۶. **تایمر ارسال مجدد:** شمارش معکوس ۶۰ ثانیه‌ای با قالب `mm:ss` نمایش داده می‌شود و پس از پایان، به لینک «ارسال مجدد» تبدیل می‌شود.

۷. **تم:** مقدار `data-theme` (`light` / `dark`) روی `<body>` همه‌ی متغیرهای CSS را عوض می‌کند. دکمه‌ی دمو فقط برای تست آن است.

### تم‌بندی

رنگ‌ها و افکت شیشه‌ای با متغیرهای CSS برای هر تم تعریف شده‌اند:

| متغیر | کاربرد |
|---|---|
| `--bg-main`, `--bg-soft`, `--bg-header`, `--bg-disable` | پس‌زمینه‌ها |
| `--txt-main`, `--txt-soft`, `--txt-disable` | رنگ متن‌ها |
| `--accent`, `--accent-disable` | رنگ اصلی و حالت غیرفعال آن |
| `--red`, `--red-soft`, `--success`, `--warning` | رنگ حالت‌ها |
| `--border`, `--background`, `--blur-filter`, `--box-shadow`, `--inset-shadow` | سطح شیشه‌ای کارت |

برای تغییر ظاهر فقط همین متغیرها را در `style.css` ویرایش کنید.

### شخصی‌سازی

- **طول کد:** در HTML تگ `<input>` اضافه یا کم کنید. اسکریپت ورودی‌ها را از `#otpInputs` می‌خواند، پس نیازی به تغییر JS نیست. متن توضیح را هم با آن هماهنگ کنید.
- **مدت تایمر:** مقدار اولیه‌ی `seconds` را در `script.js` تغییر دهید.
- **کد درست / API:** هندلر کلیک دکمه‌ی تأیید را در `script.js` ویرایش کنید.
- **فونت‌ها:** ترتیب فونت‌ها `Samim`، `Mikhak` و سپس فونت‌های سیستم است. آن‌ها را خودتان (مثلاً با `@font-face`) بارگذاری یا جایگزین کنید.
- **ترتیب ارقام:** `.otp-inputs` مقدار `direction: ltr` دارد، پس ارقام حتی در صفحه‌ی راست‌چین هم از چپ به راست می‌مانند.

### استفاده

فایل `index.html` را در هر مرورگر مدرن باز کنید. نیازی به build یا سرور نیست.

</div>
