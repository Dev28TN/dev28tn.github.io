/*
 * Representative recreations of the product interfaces, with sample data.
 * The products are Persian, so their screens stay Persian in every site language.
 * Every size is in em and the root font follows the frame's width, so a screen
 * scales like a picture while staying sharp.
 */
import type { CSSProperties, ReactNode } from "react";

export const shotKinds = ["builder", "ledger", "mail", "welfare", "energy", "legal"] as const;

function App({ kind, title, menu, active, action, children }: { kind: string; title: string; menu: string[]; active: number; action: string; children: ReactNode }) {
  return (
    <div className={`app app-${kind}`} dir="rtl" lang="fa">
      <aside>
        <b className="logo">{menu[0]}</b>
        <ul>{menu.slice(1).map((m, i) => <li key={m} className={i === active ? "on" : ""}>{m}</li>)}</ul>
        <div className="user"><i>ن‌ر</i><span>کاربر نمونه<small>مدیر سامانه</small></span></div>
      </aside>
      <div className="main">
        <header>
          <b>{title}</b>
          <span className="search">جست‌وجو…</span>
          <span className="do">{action}</span>
        </header>
        <div className="body">{children}</div>
      </div>
    </div>
  );
}

const Tag = ({ tone = "ok", children }: { tone?: "ok" | "wait" | "no" | "info"; children: ReactNode }) => (
  <span className={`st ${tone}`}>{children}</span>
);

/** A QR-like pattern: decorative, it encodes nothing. */
export function Qr() {
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  const ring = (x: number, y: number) => {
    const a = x % 14, b = y % 14;
    return a === 0 || a === 6 || b === 0 || b === 6 || (a > 1 && a < 5 && b > 1 && b < 5);
  };
  let d = "";
  for (let y = 0; y < 21; y++)
    for (let x = 0; x < 21; x++)
      if (finder(x, y) ? ring(x, y) : (x * 7 + y * 13 + x * y) % 5 < 2) d += `M${x} ${y}h1v1h-1z`;
  return <svg className="qr" viewBox="0 0 21 21" aria-hidden="true"><path d={d} /></svg>;
}

function Builder() {
  return (
    <App kind="builder" title="صفحه‌ی اصلی" action="انتشار" active={0} menu={["سایت‌ساز", "صفحه‌ها", "بلوک‌ها", "رسانه", "قالب", "دامنه", "تنظیمات"]}>
      <div className="canvas">
        <div className="site">
          <div className="site-nav"><b>کافه‌ی نمونه</b><span>منو</span><span>درباره‌ی ما</span><span>تماس</span></div>
          <div className="site-hero">
            <div>
              <h4>قهوه‌ی تازه، هر صبح</h4>
              <p>سفارش آنلاین و تحویل در محل</p>
              <span className="do">سفارش دهید</span>
            </div>
            <svg viewBox="0 0 120 100"><circle cx="60" cy="50" r="46" fill="#f3e2cc" /><path d="M34 46h46v16a20 20 0 0 1-20 20h-6a20 20 0 0 1-20-20z" fill="#7a4a2b" /><path d="M80 50h4a9 9 0 0 1 0 18h-6" fill="none" stroke="#7a4a2b" strokeWidth="5" /><path d="M46 38c-5-7 5-9 0-17M58 38c-5-7 5-9 0-17M70 38c-5-7 5-9 0-17" fill="none" stroke="#c89a73" strokeWidth="3" strokeLinecap="round" /></svg>
          </div>
          <div className="site-cards">
            {[["اسپرسو", "۸۵٬۰۰۰"], ["لاته", "۱۲۰٬۰۰۰"], ["کیک روز", "۹۵٬۰۰۰"]].map(([n, p]) => (
              <div key={n}><i /><b>{n}</b><small>{p} تومان</small></div>
            ))}
          </div>
        </div>
      </div>
      <div className="props wide">
        <b>تنظیمات بلوک</b>
        <label>عنوان<span>قهوه‌ی تازه، هر صبح</span></label>
        <label>متن دکمه<span>سفارش دهید</span></label>
        <label>رنگ اصلی<span className="swatches"><i style={{ background: "#7a4a2b" }} /><i style={{ background: "#1f5f4a" }} /><i style={{ background: "#27408b" }} /><i style={{ background: "#a63d40" }} /></span></label>
        <label>چیدمان<span className="seg"><i className="on">دوستونه</i><i>وسط‌چین</i></span></label>
        <label>نمایش<span className="seg"><i className="on">دسکتاپ</i><i>موبایل</i></span></label>
      </div>
    </App>
  );
}

function Ledger() {
  const rows = [
    ["۱۱۰۱۰۱", "بانک، حساب جاری", "مالی", "۴۸۵٬۰۰۰٬۰۰۰", "۰"],
    ["۱۱۰۳۰۲", "حساب‌های دریافتنی", "فروش", "۲۱۰٬۵۰۰٬۰۰۰", "۰"],
    ["۴۱۰۱۰۱", "درآمد ارائه‌ی خدمات", "فروش", "۰", "۶۳۸٬۰۰۰٬۰۰۰"],
    ["۲۱۰۴۰۱", "مالیات بر ارزش افزوده", "مالی", "۰", "۵۷٬۵۰۰٬۰۰۰"],
    ["۶۱۰۲۰۳", "هزینه‌ی پشتیبانی", "فناوری", "۳۶٬۰۰۰٬۰۰۰", "۰"],
    ["۲۱۰۱۰۱", "حساب‌های پرداختنی", "تدارکات", "۰", "۳۶٬۰۰۰٬۰۰۰"],
  ];
  return (
    <App kind="ledger" title="سند حسابداری ۱۴۰۵-۰۰۳۴۱" action="ثبت سند" active={0} menu={["حسابداری", "اسناد", "حساب‌ها", "تفصیلی", "مراکز هزینه", "دوره‌ی مالی", "گزارش‌ها"]}>
      <div className="chips"><span>دوره‌ی مالی: ۱۴۰۵</span><span>تاریخ سند: ۱۴۰۵/۰۹/۱۸</span><span className="wide">شعبه: دفتر مرکزی</span><Tag>تراز</Tag></div>
      <table>
        <thead><tr><th className="wide">کد حساب</th><th>شرح</th><th className="wide">مرکز هزینه</th><th>بدهکار</th><th>بستانکار</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}><td className="wide">{r[0]}</td><td>{r[1]}</td><td className="wide">{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td></tr>)}</tbody>
        <tfoot><tr><td className="wide" /><td>جمع سند (ریال)</td><td className="wide" /><td>۷۳۱٬۵۰۰٬۰۰۰</td><td>۷۳۱٬۵۰۰٬۰۰۰</td></tr></tfoot>
      </table>
      <div className="flow">
        {["پیش‌نویس", "بررسی", "تأیید مدیر مالی", "قطعی"].map((s, i) => <span key={s} className={i < 2 ? "done" : i === 2 ? "now" : ""}>{s}</span>)}
      </div>
    </App>
  );
}

function Mail() {
  const letters = [
    ["واحد منابع انسانی", "درخواست تأیید برنامه‌ی آموزشی", "۱۰:۴۲", "فوری"],
    ["امور مالی", "گزارش هزینه‌های آبان", "۰۹:۱۵", ""],
    ["دبیرخانه", "ابلاغ دستورالعمل بایگانی", "دیروز", ""],
    ["واحد فناوری", "نیازمندی تجهیزات جدید", "دیروز", ""],
    ["مدیریت", "دعوت به جلسه‌ی هماهنگی", "۱۶ آذر", ""],
  ];
  return (
    <App kind="mail" title="کارتابل" action="نامه‌ی جدید" active={0} menu={["اتوماسیون", "وارده", "صادره", "داخلی", "دبیرخانه", "بایگانی", "پیش‌نویس‌ها"]}>
      <ul className="letters">
        {letters.map(([from, subject, when, flag], i) => (
          <li key={subject} className={i === 0 ? "on" : ""}><b>{from}</b><small>{when}</small><span>{subject}</span>{flag && <Tag tone="no">{flag}</Tag>}</li>
        ))}
      </ul>
      <article className="letter-view wide">
        <h4>درخواست تأیید برنامه‌ی آموزشی</h4>
        <small>شماره‌ی ۱۴۰۵/۲۳۱۸ · از واحد منابع انسانی</small>
        <p>با سلام و احترام، به پیوست برنامه‌ی آموزشی فصل زمستان جهت بررسی و تأیید تقدیم می‌شود. خواهشمند است نظر خود را تا پایان هفته اعلام فرمایید.</p>
        <span className="file">برنامه-آموزشی.pdf</span>
        <div className="signature"><svg viewBox="0 0 120 36"><path d="M4 26c12-22 20-22 18-6s10 8 18-6 8 22 22 8 12-8 18-2 18 2 36-12" /></svg><Tag>امضای دیجیتال تأیید شد</Tag></div>
        <div className="row-actions"><span className="do">ارجاع</span><span className="ghost">رونوشت</span><span className="ghost">بایگانی</span></div>
      </article>
    </App>
  );
}

function Welfare() {
  const rooms: [string, [number, number, string, string][]][] = [
    ["اتاق ۱۰۱", [[1, 3, "خانواده‌ی رضایی", "a"], [5, 3, "آقای مرادی", "b"]]],
    ["اتاق ۱۰۲", [[2, 4, "خانم کریمی", "c"]]],
    ["اتاق ۲۰۱", [[1, 2, "آقای احمدی", "b"], [4, 4, "خانواده‌ی نوری", "a"]]],
    ["اتاق ۲۰۲", [[3, 3, "خانم صادقی", "a"]]],
    ["سوئیت ۳۰۱", [[1, 5, "خانواده‌ی محمدی", "c"], [7, 1, "رزرو موقت", "d"]]],
    ["سوئیت ۳۰۲", [[4, 2, "آقای حسینی", "b"]]],
  ];
  return (
    <App kind="welfare" title="مدیریت اقامت" action="رزرو جدید" active={0} menu={["رفاهی", "رزرو هتل", "خدمات", "فروشگاه", "سبد خرید", "درخواست‌ها", "کاربران"]}>
      <div className="plan">
        <div className="chips"><span>هتل نمونه</span><span>۲۰ تا ۲۶ آذر</span><Tag tone="info">۲ درخواست جدید</Tag></div>
        <div className="days"><i />{["۲۰", "۲۱", "۲۲", "۲۳", "۲۴", "۲۵", "۲۶"].map((d) => <i key={d}>{d}</i>)}</div>
        {rooms.map(([room, stays]) => (
          <div className="lane" key={room}>
            <b>{room}</b>
            {stays.map(([start, span, guest, tone]) => <span key={guest} className={`stay ${tone}`} style={{ gridColumn: `${start + 1} / span ${span}` } as CSSProperties}>{guest}</span>)}
          </div>
        ))}
      </div>
      <div className="ticket wide">
        <b>خانواده‌ی رضایی</b>
        <small>اتاق ۱۰۱ · سه شب</small>
        <Qr />
        <small>کد پذیرش</small>
        <Tag>تأیید شده</Tag>
      </div>
    </App>
  );
}

function Energy() {
  const bars = [52, 61, 48, 70, 66, 83, 92, 88, 71, 58, 63, 76];
  return (
    <App kind="energy" title="داشبورد خرید برق" action="خروجی Excel" active={0} menu={["برق", "داشبورد", "انشعاب‌ها", "خریدها", "قیمت‌گذاری", "دسترسی‌ها", "گزارش‌ها"]}>
      <div className="kpis">
        {[["خرید این ماه", "۱٬۲۴۸", "مگاوات‌ساعت"], ["انشعاب فعال", "۳۸۶", "مورد"], ["در انتظار تأیید", "۱۲", "درخواست"]].map(([t, v, u]) => (
          <div key={t}><small>{t}</small><b>{v}</b><small>{u}</small></div>
        ))}
      </div>
      <div className="panel">
        <b>روند خرید ماهانه</b>
        <svg className="chart" viewBox="0 0 360 110" preserveAspectRatio="none">
          <path d="M0 27h360M0 55h360M0 83h360" stroke="#e6e9f2" />
          {bars.map((h, i) => <rect key={i} x={i * 30 + 7} y={110 - h} width="16" height={h} rx="3" fill={i === 6 ? "#e0a021" : "#2b54b8"} />)}
        </svg>
        <div className="axis">{["فرو", "ارد", "خرد", "تیر", "مرد", "شهر", "مهر", "آبا", "آذر", "دی", "بهم", "اسف"].map((m) => <span key={m}>{m}</span>)}</div>
      </div>
      <table>
        <thead><tr><th>درخواست</th><th className="wide">مشترک</th><th>مقدار</th><th>وضعیت</th></tr></thead>
        <tbody>
          <tr><td>ب-۲۰۴۸</td><td className="wide">شرکت نمونه‌ی یک</td><td>۱۲۰</td><td><Tag tone="wait">در انتظار</Tag></td></tr>
          <tr><td>ب-۲۰۴۷</td><td className="wide">کارخانه‌ی نمونه</td><td>۳۵۰</td><td><Tag>تأیید شد</Tag></td></tr>
          <tr><td>ب-۲۰۴۶</td><td className="wide">مجتمع نمونه</td><td>۸۰</td><td><Tag tone="no">ابطال</Tag></td></tr>
        </tbody>
      </table>
    </App>
  );
}

function Legal() {
  return (
    <App kind="legal" title="پروفایل وکیل" action="ذخیره" active={1} menu={["حقوقی", "پرونده‌ها", "پروفایل", "وکلا", "مدارک", "نوبت‌ها", "تنظیمات"]}>
      <div className="form">
        <div className="flow">{["اطلاعات فردی", "پروانه‌ی وکالت", "مدارک", "تأیید"].map((s, i) => <span key={s} className={i < 1 ? "done" : i === 1 ? "now" : ""}>{s}</span>)}</div>
        <div className="fields">
          <label>نام و نام خانوادگی<span>سارا نمونه</span></label>
          <label>شماره‌ی پروانه<span>۱۲۳۴۵</span></label>
          <label>کانون وکلا<span>مرکز</span></label>
          <label>پایه<span>یک دادگستری</span></label>
          <label className="bad">کد ملی<span>۰۰۱۲۳</span><em>کد ملی باید ۱۰ رقم باشد.</em></label>
          <label>شماره‌ی همراه<span>۰۹۱۲ ••• ••۴۵</span></label>
          <label className="full">حوزه‌های تخصصی<span className="seg"><i className="on">حقوق تجارت</i><i className="on">قراردادها</i><i>خانواده</i><i>کیفری</i></span></label>
        </div>
      </div>
      <div className="docs wide">
        <b>مدارک</b>
        {[["تصویر پروانه", "ok", "تأیید شد"], ["کارت ملی", "wait", "در بررسی"], ["سوابق تحصیلی", "ok", "تأیید شد"]].map(([n, tone, s]) => (
          <div key={n}><span>{n}</span><Tag tone={tone as "ok" | "wait"}>{s}</Tag></div>
        ))}
        <p>اطلاعات شخصی فقط برای کاربران مجاز نمایش داده می‌شود.</p>
      </div>
    </App>
  );
}

const screens = [Builder, Ledger, Mail, Welfare, Energy, Legal];

export function Shot({ index }: { index: number }) {
  const Screen = screens[index];
  return (
    <div className="shot" aria-hidden="true">
      <Screen />
    </div>
  );
}

/** The employee-facing side of the welfare platform, on a phone. */
export function Phone() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="screen-p" dir="rtl" lang="fa">
        <small>رزرو من</small>
        <b>هتل نمونه</b>
        <span className="st ok">تأیید شده</span>
        <Qr />
        <dl>
          <div><dt>ورود</dt><dd>۲۰ آذر</dd></div>
          <div><dt>خروج</dt><dd>۲۳ آذر</dd></div>
          <div><dt>مهمان</dt><dd>۴ نفر</dd></div>
        </dl>
        <span className="do">مشاهده‌ی جزئیات</span>
      </div>
    </div>
  );
}
