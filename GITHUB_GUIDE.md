# انتشار هوشمندسازان عصرظهور روی GitHub Pages

## روش پیشنهادی

۱ ـ فایل `asr-zohour-github.zip` را از بخش «انتشار و اشتراک‌گذاری» پلتفرم دریافت و در یک پوشه تازه استخراج کنید

۲ ـ در [GitHub](https://github.com/new) یک مخزن **Public** با نام `asr-zohour-platform` بسازید و گزینه‌های افزودن README، License و gitignore را خالی بگذارید

۳ ـ PowerShell را در پوشه استخراج‌شده باز کنید و این فرمان‌ها را اجرا کنید

```powershell
git init -b main
git add .
git commit -m "Publish Asr Zohour platform"
git remote add origin https://github.com/YOUR-USERNAME/asr-zohour-platform.git
git push -u origin main
```

به‌جای `YOUR-USERNAME` نام کاربری GitHub خود را وارد کنید و اگر GitHub درخواست ورود کرد، با حساب خود وارد شوید

این دستورها را در پوشه تازه استخراج‌شده اجرا کنید تا مخزن قبلی پروژه تغییر نکند

۴ ـ در مخزن، مسیر **Settings → Pages → Build and deployment → Source** را باز و **GitHub Actions** را انتخاب کنید

۵ ـ در برگه **Actions** گردش کار **Publish platform to GitHub Pages** را باز کنید و تا موفق شدن کار **deploy** صبر کنید

اگر اجرای اولیه پیش از فعال شدن Pages ناموفق بود، پس از انتخاب منبع از **Actions → Publish platform to GitHub Pages → Run workflow** دوباره اجرا کنید

۶ ـ لینک سایت از **Settings → Pages → Visit site** یا نتیجه اجرای موفق Actions قابل دریافت است

قالب لینک شما پس از انتشار موفق چنین است

```text
https://YOUR-USERNAME.github.io/asr-zohour-platform/
```

برای ارسال مستقیم بخش پروژه‌های شرکت، این مسیر را به انتهای لینک اضافه کنید

```text
#/projects
```

برای نمونه، قالب لینک بخش پروژه‌های شرکت چنین می‌شود

```text
https://YOUR-USERNAME.github.io/asr-zohour-platform/#/projects
```

برای لینک مستقیم هر دمو می‌توانید از دکمه کپی لینک در نوار همان دمو استفاده کنید

## روش بارگذاری از وب‌سایت GitHub

از **Add file → Upload files** محتویات پوشه استخراج‌شده را بارگذاری کنید و دکمه **Commit changes** را بزنید

فایل `index.html` باید داخل پوشه `dist` باشد و فایل گردش کار باید دقیقاً در مسیر `.github/workflows/pages.yml` قرار بگیرد

اگر پوشه `.github` از طریق بارگذاری وب منتقل نشد، از **Add file → Create new file** فایل `.github/workflows/pages.yml` را بسازید و محتوای فایل همراه ZIP را در آن قرار دهید

## پس از انتشار

- دیگر لازم نیست رایانه شما روشن یا سرور محلی باز باشد
- فرد دریافت‌کننده لینک GitHub Pages می‌تواند دموهای عمومی را در مرورگر خود ببیند
- هر بار تغییرات را روی شاخه `main` بفرستید، انتشار دوباره اجرا می‌شود
- اطلاعات هر بازدیدکننده فقط در مرورگر خودش ذخیره می‌شود و بین افراد مشترک نیست
- سفارش‌ها، ثبت‌نام‌ها، رزروها و پیام‌ها آزمایشی‌اند و ارسال یا پرداخت واقعی ندارند
- لینک نسخه Sites فعلی همچنان خصوصی است و لینک عمومی GitHub پس از مراحل بالا ایجاد می‌شود

## اجرای محلی نسخه استخراج‌شده

با Node.js نسخه ۲۲ یا جدیدتر

```powershell
node server.mjs
```

سپس [http://localhost:4173](http://localhost:4173) را باز کنید

## منابع رسمی

[راه‌اندازی انتشار خودکار GitHub Pages](https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically)

[ایجاد سایت GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
