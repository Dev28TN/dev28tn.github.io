import type { Locale } from "./config";

const en = {
  "meta": {
    "title": "Nafise Tehrani | Front-End Team Lead Developer",
    "description": "Résumé of Nafise Tehrani, Front-End Team Lead Developer: ERP modules, administration panels and real-time business applications with React, Next.js and TypeScript."
  },
  "name": [
    "Nafise",
    "Tehrani"
  ],
  "role": "Front-End Team Lead Developer",
  "intro": "I develop enterprise web applications with React, Next.js and TypeScript. For more than four years my work has centred on ERP modules, administration panels and real-time systems.",
  "nav": {
    "work": "Projects",
    "path": "Experience",
    "skills": "Skills",
    "contact": "Contact",
    "skip": "Skip to content"
  },
  "theme": "Switch between light and dark",
  "language": "Language",
  "hero": {
    "primary": "View projects",
    "resume": "Download résumé",
    "hint": "Move across the name, or tap it"
  },
  "stats": [
    {
      "value": "4+",
      "label": "years of experience"
    },
    {
      "value": "12",
      "label": "selected projects"
    },
    {
      "value": "3",
      "label": "companies"
    }
  ],
  "about": {
    "title": "Professional summary",
    "lead": "I currently lead front-end development at Dana. I am responsible for interface implementation, technical decisions and delivery, and I care about products that are clear to use and straightforward to maintain.",
    "points": [
      {
        "t": "Enterprise systems",
        "d": "Financial accounting, warehouse, treasury, sales and invoicing, contracts, CRM, production, office automation, employee welfare, cartable and legal management modules, each with administrator and user panels."
      },
      {
        "t": "Technical leadership",
        "d": "I take work from UI/UX analysis to release and remain accountable for the decisions made along the way."
      },
      {
        "t": "Working with AI",
        "d": "I use Claude and Codex every day with precisely scoped instructions, and review the resulting code for quality, performance and maintainability before release."
      }
    ]
  },
  "work": {
    "title": "Selected projects",
    "lead": "Twelve products from my work at Dana and in enterprise software teams.",
    "items": [
      {
        "name": "Website builder",
        "org": "Dana",
        "desc": "An application for creating websites, which I built with Claude and Codex and continue to develop.",
        "stack": "Monorepo, Claude, Codex, AI-assisted development",
        "more": "The goal of the product is to let a website be assembled and published without building each one from scratch. The codebase is organised as a monorepo, so the applications and shared packages live and evolve together.",
        "detail": "Work on the product runs through Claude and Codex: requirements and constraints are spelled out precisely, and generated code is reviewed for quality, performance and maintainability before it is released."
      },
      {
        "name": "Financial accounting",
        "org": "ERP module",
        "desc": "The accounting section of an enterprise resource planning system, where accuracy and a clear document workflow matter most.",
        "stack": "React, TypeScript, Ant Design, React Query, Axios",
        "more": "Financial information passes through several stages before it becomes final, so the screens are designed around clear forms, readable tables and a traceable document status.",
        "detail": "Accounting documents, fiscal periods, detailed accounts and cost centres are managed here, with document workflows connected to the services through React Query and Axios."
      },
      {
        "name": "Warehouse management",
        "org": "ERP module",
        "desc": "The inventory side of the enterprise system, covering goods coming into and going out of the warehouse.",
        "stack": "React, TypeScript, Ant Design",
        "more": "Stock data changes constantly, so the screens focus on quick entry and a clear view of every movement in and out of the warehouse.",
        "detail": "The interface is built with React, TypeScript and Ant Design on reusable components, in close collaboration with backend developers and UI/UX designers."
      },
      {
        "name": "Treasury",
        "org": "ERP module",
        "desc": "The part of the enterprise system that handles the organisation's money coming in and going out.",
        "stack": "React, TypeScript, Ant Design",
        "more": "Treasury screens sit close to accounting, so consistency of data and clarity of each operation were the main concerns.",
        "detail": "Forms and tables reuse the system's shared components, so screens behave the same way across accounting and treasury and users have nothing to relearn."
      },
      {
        "name": "Sales and invoicing",
        "org": "ERP module",
        "desc": "The sales cycle of the enterprise system, from the pre-invoice to the final invoice.",
        "stack": "React, TypeScript, Ant Design",
        "more": "The sales path connects several documents to one another, so each step is designed to lead naturally to the next.",
        "detail": "Pre-invoices, invoices and delivery notes read as one continuous path, built with React, TypeScript and Ant Design on reusable components."
      },
      {
        "name": "Contract management",
        "org": "ERP module",
        "desc": "The part of the enterprise system where the organisation's contracts are recorded and managed.",
        "stack": "React, TypeScript, Ant Design",
        "more": "Contracts are long-lived records, so the focus is on orderly entry of information and finding it again easily.",
        "detail": "Contract registration sits alongside the other ERP modules and follows the same form, table and access patterns that users of the system already know."
      },
      {
        "name": "Customer relationship management",
        "org": "ERP module",
        "desc": "The CRM part of the enterprise system, where the organisation's dealings with its customers are recorded and followed.",
        "stack": "React, TypeScript, Ant Design",
        "more": "Customer information is used by several people, so the screens aim to keep it organised and easy to follow.",
        "detail": "Customer information lives inside the same enterprise system, in a responsive and approachable interface made from shared components."
      },
      {
        "name": "Production",
        "org": "ERP module",
        "desc": "The production side of the enterprise system, for recording and managing manufacturing operations.",
        "stack": "React, TypeScript, Ant Design",
        "more": "Production records feed other parts of the system, so accurate entry and a readable overview matter most.",
        "detail": "Like the other modules, production was developed with React and TypeScript and connected to the system's services together with the backend team."
      },
      {
        "name": "Office automation",
        "org": "ERP module",
        "desc": "Official correspondence and document archiving for the organisation, from the cartable to the secretariat.",
        "stack": "React, TypeScript, SignalR",
        "more": "Official correspondence has many states and recipients. Real-time notifications keep users informed without refreshing the page.",
        "detail": "A cartable for incoming, outgoing and internal letters and the secretariat, document archiving in folders, preview, copy and edit, digital signature and real-time SignalR notifications."
      },
      {
        "name": "Employee welfare platform",
        "org": "Bonyad Mostazafan Foundation",
        "desc": "A platform through which employees book accommodation and use welfare services.",
        "stack": "React, TypeScript, SignalR, QR codes",
        "more": "The platform serves two audiences with different needs, employees and administrators, each through a panel of its own that works on desktop and mobile.",
        "detail": "Accommodation booking and management, welfare services, a shopping cart with QR codes, administrator and user panels and real-time request updates."
      },
      {
        "name": "Electricity purchasing system",
        "org": "Electricity account management",
        "desc": "Management of electricity accounts and purchases, with separate panels for administrators and users.",
        "stack": "React, TypeScript, Excel export",
        "more": "Requests move between users and administrators, and dashboards give managers a summary before they go into the details.",
        "detail": "Electricity accounts and purchases, approval, cancellation and pricing workflows, management dashboards, access control and Excel export."
      },
      {
        "name": "Legal platform",
        "org": "Legal case management",
        "desc": "A platform for registering lawyers and managing their profiles and cases.",
        "stack": "React, TypeScript, form validation",
        "more": "The information handled here is sensitive, so access, validation and clear error messages received particular attention.",
        "detail": "Lawyer registration and profile management, secure handling of personal and professional information, form validation and case-management features."
      }
    ]
  },
  "path": {
    "title": "Work experience",
    "now": "Present",
    "jobs": [
      {
        "when": "Nov 2026 – Present",
        "org": "Dana",
        "role": "Front-End Team Lead Developer (full-time)",
        "points": [
          "Lead front-end development, with ownership of UI implementation, technical decisions and delivery.",
          "Work daily with Claude and Codex to design, build, refactor and review production code, using AI for most of the implementation work.",
          "Write precise, structured prompts with the required context (requirements, constraints, existing code and expected output) and optimize them continuously for accurate and consistent results.",
          "Analyze UI/UX requirements and user flows with AI and personally deliver most of the UI/UX work from analysis to implementation.",
          "Designed and built the UI/UX of various websites, working directly on the live site rather than in Figma.",
          "Review and validate AI-generated code for quality, performance and maintainability before release.",
          "Built several products through vibe coding, including a website builder that remains under development and maintenance."
        ]
      },
      {
        "when": "Jun 2023 – Nov 2026",
        "org": "BehinehSazan",
        "role": "Front-End Developer (full-time)",
        "points": [
          "Developed and maintained enterprise web applications and ERP modules with React and TypeScript, using reusable components built on Ant Design.",
          "Delivered financial accounting, warehouse (goods receipts and issues), treasury, sales, invoicing and delivery note, contract management, CRM, production, office automation, employee welfare, cartable and legal management modules, with responsive administration and user panels.",
          "Implemented real-time features with SignalR (online status, notifications and live data synchronization) and integrated APIs with Axios and React Query for caching and server-state management.",
          "Built Excel export, PDF generation and file upload and download features, in close collaboration with back-end developers and UI/UX designers."
        ]
      },
      {
        "when": "Jul 2022 – Dec 2022",
        "org": "Team X",
        "role": "Front-End Developer (full-time)",
        "points": [
          "Built responsive web interfaces with HTML, CSS, Sass and JavaScript (ES6) and contributed reusable front-end components that improved user experience.",
          "Worked closely with the development team and gained hands-on experience with modern front-end development workflows."
        ]
      }
    ],
    "education": {
      "when": "2018 – 2022",
      "role": "B.Sc. in Electrical Engineering",
      "org": "University of Neyshabur"
    },
    "languages": "Languages: Persian (native), English (intermediate)"
  },
  "skills": {
    "title": "Technical skills",
    "groups": [
      "Front-end core",
      "Next.js",
      "UI and architecture",
      "State, data and forms",
      "Real-time and integration",
      "AI-assisted development"
    ]
  },
  "contact": {
    "title": "Contact",
    "lead": "Available by email for professional opportunities.",
    "copy": "Copy email",
    "copied": "Email copied",
    "email": "Send email",
    "big": "Let’s work together"
  },
  "footer": "© Nafise Tehrani"
};

export type Dict = typeof en;

const fa: Dict = {
  "meta": {
    "title": "نفیسه طهرانی | لید تیم توسعه‌ی فرانت‌اند",
    "description": "رزومه‌ی نفیسه طهرانی، لید تیم توسعه‌ی فرانت‌اند: ماژول‌های ERP، پنل‌های مدیریت و سامانه‌های سازمانی بلادرنگ با React، Next.js و TypeScript."
  },
  "name": [
    "نفیسه",
    "طهرانی"
  ],
  "role": "لید تیم توسعه‌ی فرانت‌اند",
  "intro": "وب‌اپلیکیشن‌های سازمانی را با React، Next.js و TypeScript توسعه می‌دهم. در بیش از چهار سال گذشته، تمرکز کارم بر ماژول‌های ERP، پنل‌های مدیریتی و سامانه‌های بلادرنگ بوده است.",
  "nav": {
    "work": "پروژه‌ها",
    "path": "سوابق کاری",
    "skills": "مهارت‌ها",
    "contact": "تماس",
    "skip": "رفتن به محتوا"
  },
  "theme": "تغییر حالت روشن و تیره",
  "language": "زبان",
  "hero": {
    "primary": "مشاهده‌ی پروژه‌ها",
    "resume": "دانلود رزومه",
    "hint": "نشانگر را روی اسم حرکت دهید یا لمسش کنید"
  },
  "stats": [
    {
      "value": "+۴",
      "label": "سال سابقه‌ی کاری"
    },
    {
      "value": "۱۲",
      "label": "پروژه‌ی منتخب"
    },
    {
      "value": "۳",
      "label": "محل همکاری"
    }
  ],
  "about": {
    "title": "خلاصه‌ی حرفه‌ای",
    "lead": "در حال حاضر راهبری توسعه‌ی فرانت‌اند را در دانا بر عهده دارم. مسئولیت پیاده‌سازی رابط کاربری، تصمیم‌های فنی و تحویل با من است و برایم مهم است محصول برای کاربر روشن و برای تیم قابل نگه‌داری باشد.",
    "points": [
      {
        "t": "سامانه‌های سازمانی",
        "d": "ماژول‌های حسابداری مالی، انبارداری، خزانه‌داری، فروش و فاکتور، قراردادها، CRM، تولید، اتوماسیون اداری، رفاهی کارکنان، کارتابل و امور حقوقی، هر کدام با پنل مدیر و کاربر."
      },
      {
        "t": "راهبری فنی",
        "d": "کار را از تحلیل UI/UX تا انتشار پیش می‌برم و پاسخ‌گوی تصمیم‌هایی هستم که در این مسیر گرفته می‌شود."
      },
      {
        "t": "همکاری با هوش مصنوعی",
        "d": "هر روز با Claude و Codex کار می‌کنم، دستورها را دقیق و محدود می‌نویسم و پیش از انتشار، کد را از نظر کیفیت، کارایی و نگه‌داری‌پذیری بازبینی می‌کنم."
      }
    ]
  },
  "work": {
    "title": "پروژه‌های منتخب",
    "lead": "دوازده محصول از دوره‌ی کاری‌ام در دانا و تیم‌های نرم‌افزار سازمانی.",
    "items": [
      {
        "name": "سایت‌ساز",
        "org": "دانا",
        "desc": "اپلیکیشنی برای ساخت وب‌سایت که با Claude و Codex ساخته‌ام و توسعه‌ی آن ادامه دارد.",
        "stack": "Monorepo, Claude, Codex, AI-assisted development",
        "more": "هدف محصول این است که بتوان وب‌سایت را بدون ساختن هر کدام از صفر، سر هم کرد و منتشر کرد. کد پروژه با ساختار مونوریپو سازمان‌دهی شده تا اپلیکیشن‌ها و پکیج‌های مشترک کنار هم توسعه پیدا کنند.",
        "detail": "توسعه‌ی محصول با Claude و Codex پیش می‌رود: نیازمندی و محدودیت‌ها دقیق به هوش مصنوعی داده می‌شود و کد تولیدشده پیش از رسیدن به نسخه‌ی نهایی از نظر کیفیت، کارایی و نگه‌داری‌پذیری بازبینی می‌شود."
      },
      {
        "name": "حسابداری مالی",
        "org": "ماژول ERP",
        "desc": "بخش حسابداری یک سامانه‌ی برنامه‌ریزی منابع سازمان؛ جایی که دقت و روشن بودن گردش اسناد بیشترین اهمیت را دارد.",
        "stack": "React, TypeScript, Ant Design, React Query, Axios",
        "more": "اطلاعات مالی پیش از قطعی شدن از چند مرحله می‌گذرد؛ به همین دلیل صفحه‌ها بر پایه‌ی فرم‌های روشن، جدول‌های خوانا و وضعیت قابل پیگیری سند طراحی شده‌اند.",
        "detail": "اسناد حسابداری، دوره‌های مالی، حساب‌های تفصیلی و مراکز هزینه در این بخش مدیریت می‌شوند و گردش اسناد با React Query و Axios به سرویس‌ها متصل است."
      },
      {
        "name": "انبارداری",
        "org": "ماژول ERP",
        "desc": "بخش انبار سامانه‌ی سازمانی، برای مدیریت ورود و خروج کالا.",
        "stack": "React, TypeScript, Ant Design",
        "more": "داده‌های انبار مدام تغییر می‌کنند؛ تمرکز صفحه‌ها بر ثبت سریع و دیدن روشن هر ورود و خروج کالا است.",
        "detail": "رابط کاربری با React، TypeScript و Ant Design و بر پایه‌ی کامپوننت‌های قابل استفاده‌ی مجدد ساخته شده و در همکاری نزدیک با توسعه‌دهندگان بک‌اند و طراحان UI/UX پیش رفته است."
      },
      {
        "name": "خزانه‌داری",
        "org": "ماژول ERP",
        "desc": "بخشی از سامانه‌ی سازمانی که دریافت و پرداخت‌های سازمان را مدیریت می‌کند.",
        "stack": "React, TypeScript, Ant Design",
        "more": "صفحه‌های خزانه ارتباط نزدیکی با حسابداری دارند؛ یکدستی داده‌ها و روشن بودن هر عملیات مهم‌ترین ملاحظه بود.",
        "detail": "فرم‌ها و جدول‌های این بخش از همان کامپوننت‌های مشترک سامانه استفاده می‌کنند تا رفتار صفحه‌ها در حسابداری و خزانه یکسان بماند و کاربر دوباره چیزی را از نو یاد نگیرد."
      },
      {
        "name": "فروش و فاکتور",
        "org": "ماژول ERP",
        "desc": "چرخه‌ی فروش در سامانه‌ی سازمانی، از پیش‌فاکتور تا فاکتور.",
        "stack": "React, TypeScript, Ant Design",
        "more": "مسیر فروش چند سند را به هم وصل می‌کند؛ هر مرحله طوری طراحی شده که کاربر به‌طور طبیعی به مرحله‌ی بعد برسد.",
        "detail": "پیش‌فاکتور، فاکتور و حواله در یک مسیر پیوسته دیده می‌شوند و رابط کاربری با React، TypeScript و Ant Design بر پایه‌ی کامپوننت‌های قابل استفاده‌ی مجدد ساخته شده است."
      },
      {
        "name": "مدیریت قراردادها",
        "org": "ماژول ERP",
        "desc": "بخشی از سامانه‌ی سازمانی برای ثبت و مدیریت قراردادهای سازمان.",
        "stack": "React, TypeScript, Ant Design",
        "more": "قرارداد سندی بلندمدت است؛ تمرکز بر ثبت منظم اطلاعات و پیدا کردن دوباره‌ی آسان آن‌هاست.",
        "detail": "ثبت و مدیریت قراردادها در کنار سایر ماژول‌های ERP قرار دارد و با همان الگوهای فرم، جدول و دسترسی کار می‌کند که کاربران سامانه با آن‌ها آشنا هستند."
      },
      {
        "name": "مدیریت ارتباط با مشتریان (CRM)",
        "org": "ماژول ERP",
        "desc": "بخش CRM سامانه‌ی سازمانی، برای ثبت و پیگیری ارتباط سازمان با مشتریان.",
        "stack": "React, TypeScript, Ant Design",
        "more": "اطلاعات مشتری را چند نفر استفاده می‌کنند؛ صفحه‌ها آن را مرتب و قابل پیگیری نگه می‌دارند.",
        "detail": "اطلاعات مشتریان در همان سامانه‌ی سازمانی نگه‌داری می‌شود و رابط آن با کامپوننت‌های مشترک، واکنش‌گرا و کاربرپسند ساخته شده است."
      },
      {
        "name": "تولید",
        "org": "ماژول ERP",
        "desc": "بخش تولید سامانه‌ی سازمانی، برای ثبت و مدیریت عملیات تولید.",
        "stack": "React, TypeScript, Ant Design",
        "more": "اطلاعات تولید به بخش‌های دیگر سامانه می‌رسد؛ ثبت دقیق و نمای کلی خوانا بیشترین اهمیت را دارد.",
        "detail": "بخش تولید نیز مانند سایر ماژول‌ها با React و TypeScript توسعه یافته و با همکاری نزدیک تیم بک‌اند به سرویس‌های سامانه متصل شده است."
      },
      {
        "name": "اتوماسیون اداری",
        "org": "ماژول ERP",
        "desc": "مکاتبات رسمی و بایگانی اسناد سازمان، از کارتابل تا دبیرخانه.",
        "stack": "React, TypeScript, SignalR",
        "more": "مکاتبات رسمی وضعیت‌ها و گیرندگان متعددی دارند. اعلان‌های لحظه‌ای کاربران را بدون تازه‌سازی صفحه در جریان می‌گذارد.",
        "detail": "کارتابل نامه‌های وارده، صادره و داخلی و دبیرخانه، بایگانی اسناد در پوشه‌ها، پیش‌نمایش، رونوشت و ویرایش، امضای دیجیتال و اعلان‌های لحظه‌ای با SignalR."
      },
      {
        "name": "سامانه‌ی رفاهی کارکنان",
        "org": "بنیاد مستضعفان",
        "desc": "سامانه‌ای که کارکنان از طریق آن اقامت رزرو می‌کنند و از خدمات رفاهی بهره می‌برند.",
        "stack": "React, TypeScript, SignalR, QR codes",
        "more": "سامانه دو گروه کاربر با نیازهای متفاوت دارد، کارکنان و مدیران؛ هر کدام پنل جداگانه‌ای دارند که روی دسکتاپ و موبایل کار می‌کند.",
        "detail": "رزرو و مدیریت اقامت، خدمات رفاهی، سبد خرید همراه با کد QR، پنل‌های مدیر و کاربر و اعلان لحظه‌ای وضعیت درخواست‌ها."
      },
      {
        "name": "سامانه‌ی خرید برق",
        "org": "مدیریت انشعاب و خرید برق",
        "desc": "مدیریت انشعاب‌ها و خریدهای برق، با پنل‌های جداگانه برای مدیر و کاربر.",
        "stack": "React, TypeScript, Excel export",
        "more": "درخواست‌ها بین کاربر و مدیر جابه‌جا می‌شوند و داشبوردها پیش از ورود به جزئیات، تصویر کلی را به مدیر می‌دهند.",
        "detail": "حساب‌ها و خریدهای برق، روند تأیید، لغو و قیمت‌گذاری درخواست‌ها، داشبوردهای مدیریتی، مدیریت دسترسی و خروجی Excel."
      },
      {
        "name": "سامانه‌ی حقوقی",
        "org": "مدیریت پرونده‌های حقوقی",
        "desc": "سامانه‌ای برای ثبت‌نام وکلا و مدیریت پروفایل و پرونده‌های آن‌ها.",
        "stack": "React, TypeScript, form validation",
        "more": "اطلاعات این سامانه حساس است؛ به دسترسی‌ها، اعتبارسنجی و پیام‌های خطای روشن توجه ویژه شده است.",
        "detail": "ثبت‌نام و مدیریت پروفایل وکلا، گردش امن اطلاعات شخصی و حرفه‌ای، اعتبارسنجی فرم‌ها و امکانات مدیریت پرونده."
      }
    ]
  },
  "path": {
    "title": "سوابق کاری",
    "now": "اکنون",
    "jobs": [
      {
        "when": "آبان ۱۴۰۵ تا اکنون",
        "org": "دانا",
        "role": "لید تیم توسعه‌ی فرانت‌اند (تمام‌وقت)",
        "points": [
          "راهبری توسعه‌ی فرانت‌اند با مسئولیت پیاده‌سازی رابط کاربری، تصمیم‌های فنی و تحویل.",
          "استفاده‌ی روزانه از Claude و Codex برای طراحی، ساخت، بازسازی و بازبینی کد محصول؛ بخش عمده‌ی پیاده‌سازی با کمک هوش مصنوعی انجام می‌شود.",
          "نگارش پرامپت‌های دقیق و ساختاریافته شامل نیازمندی‌ها، محدودیت‌ها، کد موجود و خروجی مورد انتظار، و بهینه‌سازی مستمر آن‌ها برای نتایج دقیق و یکدست.",
          "تحلیل نیازمندی‌های UI/UX و جریان‌های کاربری با کمک هوش مصنوعی و انجام بخش عمده‌ی کار UI/UX از تحلیل تا پیاده‌سازی.",
          "طراحی و پیاده‌سازی UI/UX وب‌سایت‌های مختلف، مستقیماً روی خود سایت و نه در Figma.",
          "بازبینی و تأیید کد تولیدشده از نظر کیفیت، کارایی و نگه‌داری‌پذیری پیش از انتشار.",
          "ساخت چندین محصول به روش vibe coding، از جمله سایت‌ساز که توسعه و پشتیبانی آن ادامه دارد."
        ]
      },
      {
        "when": "خرداد ۱۴۰۲ تا آبان ۱۴۰۵",
        "org": "بهینه‌سازان",
        "role": "توسعه‌دهنده‌ی فرانت‌اند (تمام‌وقت)",
        "points": [
          "توسعه و نگه‌داری وب‌اپلیکیشن‌های سازمانی و ماژول‌های ERP با React و TypeScript و کامپوننت‌های قابل استفاده‌ی مجدد مبتنی بر Ant Design.",
          "تحویل ماژول‌های حسابداری مالی، انبارداری (ورود و خروج کالا)، خزانه‌داری، فروش، فاکتور و حواله، قراردادها، CRM، تولید، اتوماسیون اداری، رفاهی کارکنان، کارتابل و مدیریت امور حقوقی، همراه با پنل‌های واکنش‌گرای مدیر و کاربر.",
          "پیاده‌سازی امکانات بلادرنگ با SignalR (وضعیت آنلاین، اعلان و همگام‌سازی داده) و اتصال به API با Axios و React Query برای کش و مدیریت وضعیت سرور.",
          "پیاده‌سازی خروجی Excel، تولید PDF و بارگذاری و دریافت فایل، در همکاری نزدیک با توسعه‌دهندگان بک‌اند و طراحان UI/UX."
        ]
      },
      {
        "when": "تیر تا آذر ۱۴۰۱",
        "org": "Team X",
        "role": "توسعه‌دهنده‌ی فرانت‌اند (تمام‌وقت)",
        "points": [
          "ساخت رابط‌های وب واکنش‌گرا با HTML، CSS، Sass و JavaScript (ES6) و مشارکت در کامپوننت‌های قابل استفاده‌ی مجدد برای بهبود تجربه‌ی کاربری.",
          "همکاری نزدیک با تیم توسعه و کسب تجربه‌ی عملی در فرایندهای نوین توسعه‌ی فرانت‌اند."
        ]
      }
    ],
    "education": {
      "when": "۱۳۹۷ تا ۱۴۰۱",
      "role": "کارشناسی مهندسی برق",
      "org": "دانشگاه نیشابور"
    },
    "languages": "زبان‌ها: فارسی (زبان مادری)، انگلیسی (متوسط)"
  },
  "skills": {
    "title": "مهارت‌های فنی",
    "groups": [
      "مبانی فرانت‌اند",
      "Next.js",
      "رابط کاربری و معماری",
      "وضعیت، داده و فرم",
      "بلادرنگ و یکپارچه‌سازی",
      "توسعه با کمک هوش مصنوعی"
    ]
  },
  "contact": {
    "title": "راه‌های ارتباطی",
    "lead": "برای فرصت‌های همکاری از طریق ایمیل در دسترس هستم.",
    "copy": "کپی ایمیل",
    "copied": "ایمیل کپی شد",
    "email": "ارسال ایمیل",
    "big": "بیایید با هم بسازیم"
  },
  "footer": "© نفیسه طهرانی"
};

const ar: Dict = {
  "meta": {
    "title": "نفيسة طهراني | قائدة فريق تطوير الواجهات الأمامية",
    "description": "السيرة الذاتية لنفيسة طهراني، قائدة فريق تطوير الواجهات الأمامية: وحدات ERP ولوحات الإدارة والتطبيقات المؤسسية الفورية باستخدام React وNext.js وTypeScript."
  },
  "name": [
    "نفيسة",
    "طهراني"
  ],
  "role": "قائدة فريق تطوير الواجهات الأمامية",
  "intro": "أطوّر تطبيقات الويب المؤسسية باستخدام React وNext.js وTypeScript. تركّز عملي خلال أكثر من أربع سنوات على وحدات ERP ولوحات الإدارة والأنظمة الفورية.",
  "nav": {
    "work": "المشاريع",
    "path": "الخبرة",
    "skills": "المهارات",
    "contact": "التواصل",
    "skip": "انتقل إلى المحتوى"
  },
  "theme": "التبديل بين الوضع الفاتح والداكن",
  "language": "اللغة",
  "hero": {
    "primary": "عرض المشاريع",
    "resume": "تنزيل السيرة الذاتية",
    "hint": "مرّر المؤشر على الاسم أو المسه"
  },
  "stats": [
    {
      "value": "+4",
      "label": "سنوات من الخبرة"
    },
    {
      "value": "12",
      "label": "مشاريع مختارة"
    },
    {
      "value": "3",
      "label": "جهات عمل"
    }
  ],
  "about": {
    "title": "الملخص المهني",
    "lead": "أقود حالياً تطوير الواجهات الأمامية في دانا. أتولى تنفيذ واجهات المستخدم والقرارات التقنية والتسليم، ويهمّني أن يكون المنتج واضحاً للمستخدم وسهل الصيانة للفريق.",
    "points": [
      {
        "t": "الأنظمة المؤسسية",
        "d": "وحدات المحاسبة المالية والمستودعات والخزينة والمبيعات والفواتير والعقود وCRM والإنتاج والأتمتة المكتبية ورفاه الموظفين والمراسلات والشؤون القانونية، مع لوحة للمدير وأخرى للمستخدم."
      },
      {
        "t": "القيادة التقنية",
        "d": "أتابع العمل من تحليل UI/UX حتى الإطلاق، وأتحمل مسؤولية القرارات المتخذة خلاله."
      },
      {
        "t": "العمل مع الذكاء الاصطناعي",
        "d": "أستخدم Claude وCodex يومياً بتعليمات دقيقة ومحددة، وأراجع الشيفرة من حيث الجودة والأداء وقابلية الصيانة قبل الإطلاق."
      }
    ]
  },
  "work": {
    "title": "مشاريع مختارة",
    "lead": "اثنا عشر منتجاً من عملي في دانا وضمن فرق البرمجيات المؤسسية.",
    "items": [
      {
        "name": "منشئ مواقع",
        "org": "دانا",
        "desc": "تطبيق لإنشاء المواقع بنيته باستخدام Claude وCodex وما زلت أطوّره.",
        "stack": "Monorepo, Claude, Codex, AI-assisted development",
        "more": "يهدف المنتج إلى تركيب المواقع ونشرها دون بناء كل موقع من الصفر. الشيفرة منظمة على هيئة مستودع موحّد (monorepo) لتتطور التطبيقات والحزم المشتركة معاً.",
        "detail": "يسير تطوير المنتج عبر Claude وCodex: تُحدَّد المتطلبات والقيود بدقة، وتُراجَع الشيفرة المولَّدة من حيث الجودة والأداء وقابلية الصيانة قبل الإصدار."
      },
      {
        "name": "المحاسبة المالية",
        "org": "وحدة ERP",
        "desc": "قسم المحاسبة في نظام تخطيط موارد المؤسسة، حيث الدقة ووضوح دورة المستندات أولوية.",
        "stack": "React, TypeScript, Ant Design, React Query, Axios",
        "more": "تمر البيانات المالية بعدة مراحل قبل اعتمادها، لذا صُممت الشاشات حول نماذج واضحة وجداول مقروءة وحالة مستند يمكن تتبعها.",
        "detail": "تُدار هنا المستندات المحاسبية والفترات المالية والحسابات التفصيلية ومراكز التكلفة، ويتصل مسار المستندات بالخدمات عبر React Query وAxios."
      },
      {
        "name": "إدارة المستودعات",
        "org": "وحدة ERP",
        "desc": "قسم المخازن في النظام المؤسسي، لإدارة دخول البضائع وخروجها.",
        "stack": "React, TypeScript, Ant Design",
        "more": "تتغير بيانات المخازن باستمرار، لذا تركز الشاشات على الإدخال السريع ورؤية كل حركة دخول وخروج بوضوح.",
        "detail": "بُنيت الواجهة باستخدام React وTypeScript وAnt Design على مكونات قابلة لإعادة الاستخدام، بتعاون وثيق مع مطوري الخلفية ومصممي UI/UX."
      },
      {
        "name": "الخزينة",
        "org": "وحدة ERP",
        "desc": "القسم الذي يدير مقبوضات المؤسسة ومدفوعاتها في النظام المؤسسي.",
        "stack": "React, TypeScript, Ant Design",
        "more": "ترتبط شاشات الخزينة بالمحاسبة ارتباطاً وثيقاً، فكان اتساق البيانات ووضوح كل عملية أهم ما يُراعى.",
        "detail": "تعيد النماذج والجداول استخدام مكونات النظام المشتركة، فتتصرف الشاشات بالطريقة نفسها في المحاسبة والخزينة."
      },
      {
        "name": "المبيعات والفواتير",
        "org": "وحدة ERP",
        "desc": "دورة المبيعات في النظام المؤسسي، من الفاتورة المبدئية إلى الفاتورة النهائية.",
        "stack": "React, TypeScript, Ant Design",
        "more": "يربط مسار المبيعات بين عدة مستندات، وصُممت كل خطوة لتقود إلى التالية بشكل طبيعي.",
        "detail": "تظهر الفاتورة المبدئية والفاتورة وإذن التسليم في مسار متصل واحد، مبني بمكونات قابلة لإعادة الاستخدام."
      },
      {
        "name": "إدارة العقود",
        "org": "وحدة ERP",
        "desc": "القسم المخصص لتسجيل عقود المؤسسة وإدارتها في النظام المؤسسي.",
        "stack": "React, TypeScript, Ant Design",
        "more": "العقود سجلات طويلة الأمد، لذا ينصب التركيز على الإدخال المنظم وسهولة الوصول إليها لاحقاً.",
        "detail": "تسجيل العقود جزء من وحدات ERP ويتبع أنماط النماذج والجداول والصلاحيات نفسها التي يعرفها المستخدمون."
      },
      {
        "name": "إدارة علاقات العملاء (CRM)",
        "org": "وحدة ERP",
        "desc": "قسم CRM في النظام المؤسسي، لتسجيل علاقة المؤسسة بعملائها ومتابعتها.",
        "stack": "React, TypeScript, Ant Design",
        "more": "يستخدم بيانات العملاء أكثر من شخص، لذا تحافظ الشاشات على ترتيبها وسهولة متابعتها.",
        "detail": "تُحفظ بيانات العملاء داخل النظام المؤسسي نفسه، في واجهة متجاوبة وسهلة مبنية من مكونات مشتركة."
      },
      {
        "name": "الإنتاج",
        "org": "وحدة ERP",
        "desc": "قسم الإنتاج في النظام المؤسسي، لتسجيل عمليات الإنتاج وإدارتها.",
        "stack": "React, TypeScript, Ant Design",
        "more": "تغذي بيانات الإنتاج أقسام النظام الأخرى، لذا تأتي دقة الإدخال ووضوح الملخص أولاً.",
        "detail": "طُوِّر قسم الإنتاج مثل بقية الوحدات باستخدام React وTypeScript ورُبط بخدمات النظام بالتعاون مع فريق الخلفية."
      },
      {
        "name": "الأتمتة المكتبية",
        "org": "وحدة ERP",
        "desc": "المراسلات الرسمية وأرشفة مستندات المؤسسة، من صندوق المراسلات إلى الأمانة.",
        "stack": "React, TypeScript, SignalR",
        "more": "للمراسلات الرسمية حالات ومستلمون كثر، وتُبقي الإشعارات الفورية المستخدمين على اطلاع دون تحديث الصفحة.",
        "detail": "صندوق المراسلات الواردة والصادرة والداخلية والأمانة، وأرشفة المستندات في مجلدات، والمعاينة والنسخ والتعديل، والتوقيع الرقمي وإشعارات SignalR الفورية."
      },
      {
        "name": "منصة رفاه الموظفين",
        "org": "مؤسسة المستضعفين",
        "desc": "منصة يحجز الموظفون من خلالها الإقامة ويستفيدون من خدمات الرفاه.",
        "stack": "React, TypeScript, SignalR, QR codes",
        "more": "تخدم المنصة فئتين مختلفتين، الموظفين والمديرين، ولكل منهما لوحة تعمل على الحاسوب والهاتف.",
        "detail": "حجز الإقامة وإدارتها، وخدمات الرفاه، وسلة مشتريات برموز QR، ولوحتا المدير والمستخدم، وإشعارات فورية بحالة الطلبات."
      },
      {
        "name": "نظام شراء الكهرباء",
        "org": "إدارة حسابات الكهرباء",
        "desc": "إدارة حسابات الكهرباء ومشترياتها مع لوحتين منفصلتين للمدير والمستخدم.",
        "stack": "React, TypeScript, Excel export",
        "more": "تنتقل الطلبات بين المستخدم والمدير، وتمنح لوحات البيانات المديرين صورة عامة قبل التفاصيل.",
        "detail": "حسابات الكهرباء ومشترياتها، ومسارات الموافقة والإلغاء والتسعير، ولوحات بيانات، وإدارة الصلاحيات، وتصدير Excel."
      },
      {
        "name": "المنصة القانونية",
        "org": "إدارة القضايا القانونية",
        "desc": "منصة لتسجيل المحامين وإدارة ملفاتهم وقضاياهم.",
        "stack": "React, TypeScript, form validation",
        "more": "البيانات هنا حساسة، لذا حظيت الصلاحيات والتحقق ورسائل الخطأ الواضحة بعناية خاصة.",
        "detail": "تسجيل المحامين وإدارة ملفاتهم، وتبادل آمن للبيانات الشخصية والمهنية، والتحقق من النماذج، وإدارة القضايا."
      }
    ]
  },
  "path": {
    "title": "الخبرة العملية",
    "now": "حتى الآن",
    "jobs": [
      {
        "when": "نوفمبر 2026 – حتى الآن",
        "org": "دانا",
        "role": "قائدة فريق تطوير الواجهات الأمامية (دوام كامل)",
        "points": [
          "قيادة تطوير الواجهات الأمامية مع مسؤولية تنفيذ واجهات المستخدم والقرارات التقنية والتسليم.",
          "العمل يومياً مع Claude وCodex على تصميم شيفرة الإنتاج وبنائها وإعادة هيكلتها ومراجعتها، مع إنجاز معظم التنفيذ بمساعدة الذكاء الاصطناعي.",
          "كتابة تعليمات دقيقة ومنظمة تتضمن السياق اللازم (المتطلبات والقيود والشيفرة الحالية والنتيجة المطلوبة) وتحسينها باستمرار للحصول على نتائج دقيقة ومتسقة.",
          "تحليل متطلبات UI/UX ومسارات المستخدم بمساعدة الذكاء الاصطناعي، وإنجاز معظم أعمال UI/UX من التحليل إلى التنفيذ.",
          "تصميم وتنفيذ UI/UX لمواقع مختلفة، مباشرةً على الموقع نفسه لا في Figma.",
          "مراجعة الشيفرة المولَّدة والتحقق من جودتها وأدائها وقابلية صيانتها قبل الإطلاق.",
          "بناء عدة منتجات بأسلوب vibe coding، منها منشئ مواقع ما زال قيد التطوير والصيانة."
        ]
      },
      {
        "when": "يونيو 2023 – نوفمبر 2026",
        "org": "بهينه سازان",
        "role": "مطوّرة واجهات أمامية (دوام كامل)",
        "points": [
          "تطوير وصيانة تطبيقات ويب مؤسسية ووحدات ERP باستخدام React وTypeScript ومكونات قابلة لإعادة الاستخدام مبنية على Ant Design.",
          "تسليم وحدات المحاسبة المالية والمستودعات (إدخال البضائع وإخراجها) والخزينة والمبيعات والفواتير وأذونات التسليم والعقود وCRM والإنتاج والأتمتة المكتبية ورفاه الموظفين والمراسلات والإدارة القانونية، مع لوحات متجاوبة للمدير والمستخدم.",
          "تنفيذ خصائص فورية عبر SignalR (حالة الاتصال والإشعارات ومزامنة البيانات) وربط الواجهات البرمجية باستخدام Axios وReact Query للتخزين المؤقت وإدارة حالة الخادم.",
          "تنفيذ تصدير Excel وتوليد PDF ورفع الملفات وتنزيلها، بالتعاون الوثيق مع مطوري الخلفية ومصممي UI/UX."
        ]
      },
      {
        "when": "يوليو 2022 – ديسمبر 2022",
        "org": "Team X",
        "role": "مطوّرة واجهات أمامية (دوام كامل)",
        "points": [
          "بناء واجهات ويب متجاوبة باستخدام HTML وCSS وSass وJavaScript (ES6) والمساهمة في مكونات قابلة لإعادة الاستخدام حسّنت تجربة المستخدم.",
          "العمل عن قرب مع فريق التطوير واكتساب خبرة عملية في أساليب تطوير الواجهات الحديثة."
        ]
      }
    ],
    "education": {
      "when": "2018 – 2022",
      "role": "بكالوريوس الهندسة الكهربائية",
      "org": "جامعة نيشابور"
    },
    "languages": "اللغات: الفارسية (اللغة الأم)، الإنجليزية (متوسط)"
  },
  "skills": {
    "title": "المهارات التقنية",
    "groups": [
      "أساسيات الواجهات الأمامية",
      "Next.js",
      "الواجهة والمعمارية",
      "الحالة والبيانات والنماذج",
      "الاتصال الفوري والتكامل",
      "التطوير بمساعدة الذكاء الاصطناعي"
    ]
  },
  "contact": {
    "title": "التواصل",
    "lead": "متاحة عبر البريد الإلكتروني لفرص العمل.",
    "copy": "نسخ البريد",
    "copied": "تم نسخ البريد",
    "email": "إرسال بريد",
    "big": "لنعمل معاً"
  },
  "footer": "© نفيسة طهراني"
};

export const dictionaries: Record<Locale, Dict> = { en, fa, ar };

/** Same order as dict.skills.groups */
export const skillSets: string[][] = [
  ["JavaScript (ES6+)", "TypeScript", "React", "Next.js", "HTML5", "CSS3", "Sass", "Tailwind CSS"],
  ["App Router", "Server Components", "SSR", "SSG", "ISR", "Dynamic Routing", "Layouts", "Route Handlers", "Middleware", "Metadata & SEO", "Image & Font Optimization", "Code Splitting"],
  ["Ant Design", "MUI", "Component Architecture", "Responsive UI", "Design Consistency", "PWA", "i18next"],
  ["Context API", "Zustand", "TanStack Query", "Axios", "Orval", "React Hook Form", "Ant Design Form", "Zod"],
  ["SignalR", "REST APIs", "Excel Export", "PDF Generation", "File Upload/Download", "QR Codes"],
  ["Claude", "Codex", "Prompt Engineering", "Context Engineering", "Vibe Coding", "AI Code Review", "AI UI/UX Analysis"],
];
