/**
 * Seed content, trilingual (EN/RU/UZ). Source: the portfolio data file
 * (Dec 2026) and the master résumé PDF.
 * - L(text): proper nouns / brand names — identical in every language.
 * - T(en, ru, uz): translated prose.
 * Idempotent via run.ts (use `pnpm db:seed --reset` to re-apply).
 * Avatar/CV are uploaded via the admin; cv.pdf is a static asset.
 */

const L = (s: string) => ({en: s, ru: s, uz: s});
const T = (en: string, ru: string, uz: string) => ({en, ru, uz});

const HABR_ARTICLE = 'https://habr.com/ru/articles/996560/';
const EXPO_PLAUSIBLE_NPM = 'https://npmjs.com/package/expo-plausible';
const CLAUDE_USAGE_TRACKER_STORE =
    'https://chromewebstore.google.com/detail/pedjokmkigmimnniimnhdcnihlnemdcj';

export const profileSeed = {
    fullName: 'Umidjon Tojiboyev',
    headline: T('AI & Full-Stack Engineer', 'AI и Full-Stack инженер', 'AI va Full-Stack muhandis'),
    shortBio: T(
        'AI & Full-Stack Engineer from Tashkent. I build products end to end — from PostgreSQL schema to mobile app — and ship AI systems to production: voice agents, computer vision, RAG and self-hosted LLMs.',
        'AI и Full-Stack инженер из Ташкента. Делаю продукты целиком — от схемы PostgreSQL до мобильного приложения — и вывожу AI-системы в production: голосовые агенты, компьютерное зрение, RAG и self-hosted LLM.',
        "Toshkentlik AI va Full-Stack muhandis. Mahsulotni boshidan oxirigacha quraman — PostgreSQL sxemasidan mobil ilovagacha — va AI tizimlarni production'ga chiqaraman: ovozli agentlar, kompyuter ko'rishi, RAG va self-hosted LLM.",
    ),
    longBio: T(
        'I build production backends (Node.js / NestJS / TypeScript), web and mobile apps (React, React Native) and AI systems: computer vision, voice agents (LLM + STT + TTS), Uzbek text-to-speech and self-hosted LLM deployment. I have shipped payment integrations (Stripe, Multicard), real-time systems, ERP integrations and a smart-parking system for a government site. I write about databases — my Habr article reached the top-5 of the day — publish open-source tools, and work daily with the Claude ecosystem: Claude Code, MCP and the Claude API.',
        'Я создаю production-бэкенды (Node.js / NestJS / TypeScript), веб- и мобильные приложения (React, React Native) и AI-системы: компьютерное зрение, голосовые агенты (LLM + STT + TTS), синтез узбекской речи и развёртывание self-hosted LLM. Запускал платёжные интеграции (Stripe, Multicard), real-time системы, ERP-интеграции и систему умной парковки для государственного объекта. Пишу о базах данных — моя статья на Habr вошла в топ-5 дня, — публикую open-source инструменты и каждый день работаю с экосистемой Claude: Claude Code, MCP и Claude API.',
        "Production backendlar (Node.js / NestJS / TypeScript), veb va mobil ilovalar (React, React Native) hamda AI tizimlar quraman: kompyuter ko'rishi, ovozli agentlar (LLM + STT + TTS), o'zbek tilida nutq sintezi va self-hosted LLM'larni joylashtirish. To'lov integratsiyalari (Stripe, Multicard), real-time tizimlar, ERP integratsiyalari va davlat obyekti uchun aqlli parkovka tizimini ishga tushirganman. Ma'lumotlar bazalari haqida yozaman — Habr'dagi maqolam kunning top-5 ro'yxatiga kirgan — open-source vositalar chiqaraman va har kuni Claude ekotizimi bilan ishlayman: Claude Code, MCP va Claude API.",
    ),
    city: T('Tashkent, Uzbekistan', 'Ташкент, Узбекистан', "Toshkent, O'zbekiston"),
    age: 20,
    status: T(
        'Open to remote roles, freelance projects and short AI engagements',
        'Открыт к удалённой работе, фриланс-проектам и краткосрочным AI-проектам',
        "Masofaviy ish, frilans loyihalar va qisqa muddatli AI loyihalarga ochiqman",
    ),
    socialLinks: {
        github: 'https://github.com/umidjon-2231',
        linkedin: 'https://linkedin.com/in/tojiboyevumidjon',
        telegram: 'https://t.me/tojiboyevumidjon',
        instagram: 'https://instagram.com/t_umidcheek',
        email: 'tumidjon808@gmail.com',
    },
    careerGoals: [
        T(
            'Senior and CTO-level engineering at high-growth tech companies',
            'Позиции уровня Senior и CTO в быстрорастущих технологических компаниях',
            "Tez o'sayotgan tech-kompaniyalarda senior va CTO darajasidagi ish",
        ),
        T(
            'Going deep in ML systems and AI infrastructure: LLM inference, GPUs, scaling',
            'Глубокое погружение в ML-системы и AI-инфраструктуру: инференс LLM, GPU, масштабирование',
            "ML tizimlari va AI infratuzilmasini chuqur o'rganish: LLM inference, GPU, masshtablash",
        ),
        T(
            'Shipping AI products for remote teams and freelance clients',
            'Создание AI-продуктов для удалённых команд и фриланс-клиентов',
            "Masofaviy jamoalar va frilans mijozlar uchun AI mahsulotlar yaratish",
        ),
    ],
};

export const experienceSeed = [
    {
        role: T(
            'AI Engineer / Full-Stack Developer',
            'AI-инженер / Full-Stack разработчик',
            'AI muhandisi / Full-Stack dasturchi',
        ),
        company: 'SoftData',
        employmentType: 'Full-time',
        location: 'Tashkent, Uzbekistan (hybrid)',
        remote: false,
        startDate: new Date('2026-07-01'),
        current: true,
        description: T(
            'AI and computer-vision systems for surveillance, smart parking and workforce management.',
            'AI-системы и компьютерное зрение для видеонаблюдения, умной парковки и управления персоналом.',
            "Videokuzatuv, aqlli parkovka va xodimlarni boshqarish uchun AI va kompyuter ko'rishi tizimlari.",
        ),
        highlights: [
            T(
                'Voice AI agent (LLM + STT + TTS) that places daily calls to ~600 employees over SIP telephony',
                'Голосовой AI-агент (LLM + STT + TTS), ежедневно обзванивающий ~600 сотрудников через SIP-телефонию',
                "SIP telefoniya orqali har kuni ~600 xodimga qo'ng'iroq qiladigan ovozli AI agent (LLM + STT + TTS)",
            ),
            T(
                "Deployed and benchmarked open-source LLMs on the company's 2× NVIDIA H200 GPU server — inference engines, throughput, latency and quality",
                'Развёртывание и бенчмарк open-source LLM на GPU-сервере компании (2× NVIDIA H200) — сравнение inference-движков, пропускная способность, задержка и качество',
                "Kompaniyaning 2× NVIDIA H200 GPU serverida open-source LLM'larni joylashtirish va benchmark qilish — inference dvigateli, o'tkazuvchanlik, kechikish va sifat",
            ),
            T(
                'Smart parking: entry logging, spot assignment, RS-485 occupancy sensors and a 3D digital twin of the lot',
                'Умная парковка: учёт въезда, назначение мест, датчики занятости RS-485 и 3D цифровой двойник парковки',
                "Aqlli parkovka: kirishni qayd etish, joy biriktirish, RS-485 bandlik sensorlari va parkovkaning 3D raqamli egizagi",
            ),
            T(
                'Computer vision: gate license-plate recognition, vehicle tracking (YOLO11-seg + ByteTrack), make/model recognition',
                'Компьютерное зрение: распознавание номеров на въезде, трекинг машин (YOLO11-seg + ByteTrack), распознавание марки и модели',
                "Kompyuter ko'rishi: darvozada davlat raqamini aniqlash, mashinalarni kuzatish (YOLO11-seg + ByteTrack), marka va modelni aniqlash",
            ),
            T(
                'Fine-tuning Uzbek text-to-speech models (Qwen-based, OmniVoice)',
                'Дообучение моделей синтеза узбекской речи (на базе Qwen, OmniVoice)',
                "O'zbek tilidagi nutq sintezi modellarini fine-tuning qilish (Qwen asosidagi modellar, OmniVoice)",
            ),
            T(
                'Contributed to Logit, a workforce app: three Telegram Mini Apps plus a web admin panel',
                'Участие в разработке Logit — приложения для персонала: три Telegram Mini App и веб-админка',
                "Logit xodimlar ilovasini ishlab chiqishda ishtirok etdim: uchta Telegram Mini App va veb admin panel",
            ),
        ],
        techStack: ['Python', 'YOLO11', 'ByteTrack', 'LLM', 'STT/TTS', 'SIP', 'NVIDIA H200', 'Node.js', 'TypeScript', 'Telegram Mini Apps'],
        order: 0,
    },
    {
        role: T(
            'Software Engineer — ERP Integrations',
            'Инженер-программист — ERP-интеграции',
            "Dasturiy ta'minot muhandisi — ERP integratsiyalari",
        ),
        company: 'Business Intelligence Solutions (BIS)',
        employmentType: 'Part-time',
        location: 'Tashkent, Uzbekistan (hybrid)',
        remote: false,
        startDate: new Date('2026-01-01'),
        current: true,
        description: T(
            'Integrations between SAP Business One and other ERPs, payments and AI access to business data.',
            'Интеграции SAP Business One с другими ERP, платежи и доступ AI к бизнес-данным.',
            "SAP Business One'ni boshqa ERP'lar bilan integratsiya qilish, to'lovlar va AI'ga biznes ma'lumotlariga kirish imkonini berish.",
        ),
        highlights: [
            T(
                'MCP server that exposes SAP HANA data to AI agents with read-only enforcement',
                'MCP-сервер, открывающий AI-агентам данные SAP HANA строго в режиме чтения',
                "SAP HANA ma'lumotlarini AI agentlarga faqat o'qish rejimida ochib beradigan MCP server",
            ),
            T(
                'Node.js / TypeScript middleware syncing SAP Business One with 1C, Smartup, mDokon POS and other ERPs',
                'Middleware на Node.js / TypeScript для синхронизации SAP Business One с 1С, Smartup, mDokon POS и другими ERP',
                "SAP Business One'ni 1C, Smartup, mDokon POS va boshqa ERP'lar bilan sinxronlaydigan Node.js / TypeScript middleware",
            ),
            T(
                'Multicard payment gateway; real-time data from production machines; full production control in SAP B1',
                'Платёжный шлюз Multicard; real-time данные со станков; полный контроль производства в SAP B1',
                "Multicard to'lov shlyuzi; dastgohlardan real-time ma'lumotlar; SAP B1'da ishlab chiqarishni to'liq nazorat qilish",
            ),
            T(
                'Clients include Megaton, iComfort, Munis, CredoMobile, RoFood, BabyBoo and Ventum',
                'Среди клиентов — Megaton, iComfort, Munis, CredoMobile, RoFood, BabyBoo и Ventum',
                "Mijozlar orasida Megaton, iComfort, Munis, CredoMobile, RoFood, BabyBoo va Ventum",
            ),
        ],
        techStack: ['Node.js', 'TypeScript', 'MCP', 'SAP Business One', 'HANA SQL', 'Multicard'],
        order: 1,
    },
    {
        role: T('Backend Developer', 'Backend-разработчик', 'Backend dasturchi'),
        company: 'AvtoMasterGo',
        employmentType: 'Contract',
        remote: true,
        startDate: new Date('2026-07-01'),
        endDate: new Date('2026-10-01'),
        current: false,
        description: T(
            'NestJS backend for an automotive-services super-app.',
            'NestJS-бэкенд для супер-приложения автосервисов.',
            "Avtoservislar super-ilovasi uchun NestJS backend.",
        ),
        highlights: [],
        techStack: ['NestJS', 'TypeScript', 'PostgreSQL'],
        order: 2,
    },
    {
        role: T('Full-Stack Developer', 'Full-Stack разработчик', 'Full-Stack dasturchi'),
        company: 'DachaBook',
        employmentType: 'Contract',
        remote: true,
        startDate: new Date('2026-03-01'),
        endDate: new Date('2026-06-01'),
        current: false,
        description: T(
            'Dacha rental marketplace: API, mobile app, owner portal and admin panel.',
            'Маркетплейс аренды дач: API, мобильное приложение, кабинет владельца и админка.',
            "Dacha ijarasi marketpleysi: API, mobil ilova, uy egalari kabineti va admin panel.",
        ),
        highlights: [
            T(
                'NestJS REST API powering web, mobile, owner portal and admin panel (PostgreSQL/Prisma, Redis, S3)',
                'NestJS REST API для веба, мобильного приложения, кабинета владельца и админки (PostgreSQL/Prisma, Redis, S3)',
                "Veb, mobil ilova, uy egalari kabineti va admin panel uchun NestJS REST API (PostgreSQL/Prisma, Redis, S3)",
            ),
            T(
                'Multicard payments with idempotent webhooks for access plans and owner subscriptions',
                'Платежи Multicard с идемпотентными вебхуками для тарифов доступа и подписок владельцев',
                "Kirish tariflari va egalar obunalari uchun idempotent webhook'li Multicard to'lovlari",
            ),
            T(
                'SMS OTP (Eskiz) + JWT auth with roles, listing moderation, audit log and a BullMQ media pipeline',
                'SMS OTP (Eskiz) + JWT с ролями, модерация объявлений, аудит-лог и медиа-пайплайн на BullMQ',
                "SMS OTP (Eskiz) + rollar bilan JWT avtorizatsiyasi, e'lonlar moderatsiyasi, audit log va BullMQ asosidagi media pipeline",
            ),
            T(
                'React Native (Expo) app released to iOS via EAS',
                'Приложение на React Native (Expo), выпущенное в iOS через EAS',
                "EAS orqali iOS'ga chiqarilgan React Native (Expo) ilova",
            ),
        ],
        techStack: ['NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'S3', 'BullMQ', 'React Native', 'Expo'],
        order: 3,
    },
    {
        role: T('Backend Developer', 'Backend-разработчик', 'Backend dasturchi'),
        company: 'DeepRed (US)',
        employmentType: 'Contract',
        location: 'US company',
        remote: true,
        startDate: new Date('2025-11-01'),
        endDate: new Date('2026-02-01'),
        current: false,
        description: T(
            'Social marketplace connecting influencers, sponsors and entrepreneurs.',
            'Социальный маркетплейс, объединяющий инфлюенсеров, спонсоров и предпринимателей.',
            "Influenserlar, homiylar va tadbirkorlarni bog'laydigan ijtimoiy marketpleys.",
        ),
        highlights: [
            T(
                'Express / TypeScript backend with a 50+ table PostgreSQL schema (Drizzle ORM, Zod, OpenAPI)',
                'Бэкенд на Express / TypeScript со схемой PostgreSQL из 50+ таблиц (Drizzle ORM, Zod, OpenAPI)',
                "50+ jadvalli PostgreSQL sxemasiga ega Express / TypeScript backend (Drizzle ORM, Zod, OpenAPI)",
            ),
            T(
                'Real-time chat with Socket.IO + Supabase Realtime: typing indicators, read receipts, presence',
                'Real-time чат на Socket.IO + Supabase Realtime: индикатор набора, отметки о прочтении, онлайн-статус',
                "Socket.IO + Supabase Realtime'da real-time chat: yozish indikatori, o'qilganlik belgisi, onlayn holat",
            ),
            T(
                'Stripe PaymentIntents, saved methods, refunds and seller payouts via Stripe Connect',
                'Stripe PaymentIntents, сохранённые способы оплаты, возвраты и выплаты продавцам через Stripe Connect',
                "Stripe PaymentIntents, saqlangan to'lov usullari, pulni qaytarish va Stripe Connect orqali sotuvchilarga to'lovlar",
            ),
            T(
                'Multi-channel notifications (Expo push, Web Push, email), RBAC, audit logging, rate limiting',
                'Мультиканальные уведомления (Expo push, Web Push, email), RBAC, аудит-лог, rate limiting',
                "Ko'p kanalli bildirishnomalar (Expo push, Web Push, email), RBAC, audit log, rate limiting",
            ),
        ],
        techStack: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Socket.IO', 'Stripe', 'Supabase', 'Zod'],
        order: 4,
    },
    {
        role: T('Full-Stack Developer', 'Full-Stack разработчик', 'Full-Stack dasturchi'),
        company: 'Bron24',
        location: 'Tashkent, Uzbekistan',
        remote: false,
        startDate: new Date('2025-02-01'),
        endDate: new Date('2026-02-01'),
        current: false,
        description: T(
            'Sports-venue booking platform: web app and iOS/Android app.',
            'Платформа бронирования спортивных площадок: веб-приложение и приложение для iOS/Android.',
            "Sport maydonlarini bron qilish platformasi: veb-ilova va iOS/Android ilova.",
        ),
        highlights: [
            T(
                'React / TypeScript web app and React Native app for iOS and Android',
                'Веб-приложение на React / TypeScript и приложение на React Native для iOS и Android',
                "React / TypeScript veb-ilova va iOS hamda Android uchun React Native ilova",
            ),
            T(
                'Client architecture (routing, state, lazy loading), unit and e2e tests, analytics and A/B tests',
                'Клиентская архитектура (роутинг, состояние, lazy loading), unit- и e2e-тесты, аналитика и A/B-тесты',
                "Klient arxitekturasi (routing, state, lazy loading), unit va e2e testlar, analitika va A/B testlar",
            ),
            T(
                'AI analytics automation: Claude API → nightly reports in Telegram',
                'Автоматизация AI-аналитики: Claude API → ежедневные отчёты в Telegram по ночам',
                "AI analitikani avtomatlashtirish: Claude API → Telegram'ga har kecha yuboriladigan hisobotlar",
            ),
        ],
        techStack: ['React', 'TypeScript', 'React Native', 'Claude API'],
        order: 5,
    },
    {
        role: T('Full-Stack Developer', 'Full-Stack разработчик', 'Full-Stack dasturchi'),
        company: 'OPEN CLOUD JV LLC',
        employmentType: 'Part-time',
        location: 'Tashkent, Uzbekistan',
        remote: false,
        startDate: new Date('2025-02-01'),
        endDate: new Date('2025-11-01'),
        current: false,
        description: T(
            'Built the full product frontend in Next.js and Vue.js, set up CI/CD and worked on the backend.',
            'Сделал весь фронтенд продукта на Next.js и Vue.js, настроил CI/CD и работал над бэкендом.',
            "Mahsulotning butun frontendini Next.js va Vue.js'da qurdim, CI/CD sozladim va backend ustida ishladim.",
        ),
        highlights: [],
        techStack: ['Next.js', 'Vue.js', 'CI/CD'],
        order: 6,
    },
    {
        role: T('Frontend Developer', 'Frontend-разработчик', 'Frontend dasturchi'),
        company: 'TEDA LLC',
        employmentType: 'Full-time',
        location: 'Tashkent, Uzbekistan',
        remote: false,
        startDate: new Date('2022-10-01'),
        endDate: new Date('2023-04-01'),
        current: false,
        description: T(
            'React / Next.js admin panels for an event guest-registration system.',
            'Админ-панели на React / Next.js для системы регистрации гостей мероприятий.',
            "Tadbir mehmonlarini ro'yxatga olish tizimi uchun React / Next.js admin panellar.",
        ),
        highlights: [],
        techStack: ['React', 'Next.js'],
        order: 7,
    },
];

export const projectSeed = [
    {
        title: T('Smart Parking System', 'Система умной парковки', 'Aqlli parkovka tizimi'),
        description: T(
            'For a government site: gate license-plate recognition feeding an event register, camera-based car tracking, spot assignment, overhead RS-485 occupancy sensors and make/model recognition that places matching 3D cars in a digital twin, plus usage statistics.',
            'Для государственного объекта: распознавание номеров на въезде с журналом событий, трекинг машин по камерам, назначение мест, потолочные датчики занятости RS-485 и распознавание марки/модели, которое размещает подходящие 3D-модели машин в цифровом двойнике, плюс статистика.',
            "Davlat obyekti uchun: darvozada raqamni aniqlab hodisalar jurnaliga yozish, kameralar orqali mashinalarni kuzatish, joy biriktirish, shiftdagi RS-485 bandlik sensorlari va marka/modelni aniqlab raqamli egizakka mos 3D modelni joylashtirish, hamda statistika.",
        ),
        techStack: ['YOLO11-seg', 'ByteTrack', 'Python', 'RS-485', '3D digital twin'],
        links: {},
        featured: true,
        order: 0,
    },
    {
        title: T('Voice Call Agent', 'Голосовой агент для звонков', "Ovozli qo'ng'iroq agenti"),
        description: T(
            'LLM + STT + TTS agent that calls ~600 employees every day over SIP telephony in Uzbekistan.',
            'Агент на LLM + STT + TTS, который ежедневно обзванивает ~600 сотрудников через SIP-телефонию в Узбекистане.',
            "O'zbekistonda SIP telefoniya orqali har kuni ~600 xodimga qo'ng'iroq qiladigan LLM + STT + TTS agent.",
        ),
        techStack: ['LLM', 'STT', 'TTS', 'SIP'],
        links: {},
        featured: true,
        order: 1,
    },
    {
        title: T('Uzbek Text-to-Speech', 'Синтез узбекской речи', "O'zbek tilida nutq sintezi"),
        description: T(
            'Fine-tuning Qwen-based models and OmniVoice for Uzbek, Russian and English speech, with work on emotion control; ~300 h of single-narrator audio prepared for training.',
            'Дообучение моделей на базе Qwen и OmniVoice для узбекской, русской и английской речи, работа над управлением эмоциями; для обучения подготовлено ~300 часов записей одного диктора.',
            "O'zbek, rus va ingliz nutqi uchun Qwen asosidagi modellar va OmniVoice'ni fine-tuning qilish, hissiyotni boshqarish ustida ish; o'qitish uchun bitta diktorning ~300 soatlik yozuvlari tayyorlangan.",
        ),
        techStack: ['Python', 'Qwen', 'OmniVoice'],
        links: {},
        featured: true,
        order: 2,
    },
    {
        title: T(
            'Adolatbek AI — Legal RAG',
            'Adolatbek AI — юридический RAG',
            'Adolatbek AI — huquqiy RAG',
        ),
        description: T(
            'Retrieval-augmented assistant over Uzbek legislation (Lex.uz). Started as a term paper, now extended to time-aware agentic retrieval; presented at an Amity University academic talk.',
            'RAG-ассистент по законодательству Узбекистана (Lex.uz). Начался как курсовая работа, сейчас развивается в time-aware агентный поиск; представлен с докладом в Amity University.',
            "O'zbekiston qonunchiligi (Lex.uz) bo'yicha RAG yordamchi. Kurs ishi sifatida boshlangan, hozir vaqtni hisobga oluvchi agentli qidiruvga kengaytirilmoqda; Amity University akademik ma'ruzasida taqdim etilgan.",
        ),
        techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Qdrant', 'nomic-embed-text'],
        links: {},
        featured: true,
        order: 3,
    },
    {
        title: L('Logit'),
        description: T(
            'Workforce app for companies with staff on physical sites: face + GPS check-in, tasks and requests. Three Telegram Mini Apps (worker, manager, boss) plus a web admin panel, in Uzbek, Russian and English.',
            'Приложение для компаний с сотрудниками на объектах: отметка прихода по лицу и GPS, задачи и заявки. Три Telegram Mini App (работник, менеджер, руководитель) и веб-админка на узбекском, русском и английском.',
            "Obyektlarda xodimlari bor kompaniyalar uchun ilova: yuz va GPS orqali davomatni qayd etish, vazifalar va so'rovlar. Uchta Telegram Mini App (xodim, menejer, rahbar) va veb admin panel — o'zbek, rus va ingliz tillarida.",
        ),
        techStack: ['Telegram Mini Apps', 'Face recognition', 'GPS'],
        links: {},
        featured: true,
        order: 4,
    },
    {
        title: L('DachaBook'),
        description: T(
            'Dacha rental marketplace: NestJS backend with PostgreSQL/Prisma, Redis and S3, a React Native (Expo) iOS app with StoreKit purchases and push notifications, Eskiz SMS login and Multicard payments.',
            'Маркетплейс аренды дач: бэкенд на NestJS с PostgreSQL/Prisma, Redis и S3, iOS-приложение на React Native (Expo) с покупками StoreKit и push-уведомлениями, вход по SMS через Eskiz и платежи Multicard.',
            "Dacha ijarasi marketpleysi: PostgreSQL/Prisma, Redis va S3 bilan NestJS backend, StoreKit xaridlari va push-bildirishnomalarga ega React Native (Expo) iOS ilova, Eskiz SMS orqali kirish va Multicard to'lovlari.",
        ),
        techStack: ['NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'React Native', 'Expo', 'StoreKit'],
        links: {},
        featured: true,
        order: 5,
    },
    {
        title: L('Overlap'),
        description: T(
            'Sell-side sponsorship agent for tours and festivals, built on Qloo\'s taste graph and Claude. Qloo Agentic Hackathon entry (Oct 2026).',
            'Агент для продажи спонсорства туров и фестивалей на основе графа вкусов Qloo и Claude. Проект для Qloo Agentic Hackathon (октябрь 2026).',
            "Gastrollar va festivallar uchun homiylik sotish agenti, Qloo didlar grafi va Claude asosida. Qloo Agentic Hackathon loyihasi (2026-yil oktabr).",
        ),
        techStack: ['Claude API', 'AI agents', 'Qloo API', 'TypeScript'],
        links: {
            liveDemo: 'https://overlap.u.co.uz',
            github: 'https://github.com/umidjon-2231/overlap-qloo',
        },
        featured: false,
        order: 6,
    },
    {
        title: L('DeepRed Backend'),
        description: T(
            'Social marketplace backend: real-time chat, Stripe Connect payouts, multi-channel notifications, RBAC and a 50+ table PostgreSQL schema.',
            'Бэкенд социального маркетплейса: real-time чат, выплаты через Stripe Connect, мультиканальные уведомления, RBAC и схема PostgreSQL из 50+ таблиц.',
            "Ijtimoiy marketpleys backendi: real-time chat, Stripe Connect orqali sotuvchilarga to'lovlar, ko'p kanalli bildirishnomalar, RBAC va 50+ jadvalli PostgreSQL sxemasi.",
        ),
        techStack: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Stripe', 'Socket.IO', 'Supabase'],
        links: {},
        featured: false,
        order: 7,
    },
    {
        title: L('Claude Usage Tracker'),
        description: T(
            'Chrome extension that shows your Claude.ai Pro/Max session and weekly usage limits right in the browser toolbar. Published on the Chrome Web Store.',
            'Расширение Chrome, которое показывает лимиты сессии и недели Claude.ai Pro/Max прямо в панели браузера. Опубликовано в Chrome Web Store.',
            "Claude.ai Pro/Max sessiya va haftalik limitlarini to'g'ridan-to'g'ri brauzer panelida ko'rsatadigan Chrome kengaytmasi. Chrome Web Store'da nashr etilgan.",
        ),
        techStack: ['Chrome Extension', 'TypeScript'],
        links: {
            other: CLAUDE_USAGE_TRACKER_STORE,
            github: 'https://github.com/umidjon-2231/claude-usage-tracker',
        },
        featured: false,
        order: 8,
    },
    {
        title: L('Bron24 AI Analytics'),
        description: T(
            'Automation that pulls venue data and sends nightly Claude-generated analytics reports to Telegram.',
            'Автоматизация, которая собирает данные площадок и каждую ночь отправляет в Telegram аналитику, сгенерированную Claude.',
            "Maydonlar ma'lumotlarini yig'ib, har kecha Telegram'ga Claude yaratgan analitik hisobotlarni yuboradigan avtomatlashtirish.",
        ),
        techStack: ['Claude API', 'Telegram Bot API'],
        links: {},
        featured: false,
        order: 9,
    },
];

const skillCat = (category: string, names: string[], start: number) =>
    names.map((name, i) => ({name, category, order: start + i}));

export const skillSeed = [
    ...skillCat('AI / ML', ['LLM agents', 'RAG', 'Qdrant', 'MCP', 'Claude API', 'Claude Code', 'STT / TTS', 'YOLO', 'ByteTrack', 'LLM inference on GPUs', 'n8n'], 0),
    ...skillCat('Backend', ['Node.js', 'NestJS', 'Express', 'REST', 'Socket.IO', 'BullMQ', 'Prisma', 'Drizzle ORM', 'Zod', 'FastAPI'], 20),
    ...skillCat('Languages', ['TypeScript', 'JavaScript', 'Python', 'SQL'], 40),
    ...skillCat('Frontend & Mobile', ['React', 'Next.js', 'Vue.js', 'React Native', 'Expo', 'Three.js', 'Telegram Mini Apps'], 50),
    ...skillCat('Data & Infra', ['PostgreSQL', 'ClickHouse', 'Redis', 'MongoDB', 'S3', 'Docker', 'Supabase', 'CI/CD', 'Linux'], 60),
    ...skillCat('Payments & Integrations', ['Stripe', 'Multicard', 'Payme', 'Click', 'Eskiz SMS', 'SIP telephony', 'RS-485'], 80),
];

export const educationSeed = [
    {
        institution: 'Amity University Tashkent',
        degree: T(
            'BSc in Information Technology',
            'Бакалавр информационных технологий',
            "Axborot texnologiyalari bo'yicha bakalavr",
        ),
        startDate: new Date('2024-09-01'),
        endDate: new Date('2027-05-01'),
        notes: [
            T(
                'State-order scholarship',
                'Обучение по госзаказу (грант)',
                "Davlat granti asosida o'qish",
            ),
        ],
        order: 0,
    },
    {
        institution: 'Amity University Tashkent',
        degree: T(
            'Foundation Year, Information Technology',
            'Подготовительный год, информационные технологии',
            "Tayyorlov yili, axborot texnologiyalari",
        ),
        startDate: new Date('2023-09-01'),
        endDate: new Date('2024-05-01'),
        notes: [],
        order: 1,
    },
    {
        institution: 'PDP Academy',
        degree: T(
            'Java Backend Development',
            'Backend-разработка на Java',
            'Java Backend dasturlash',
        ),
        startDate: new Date('2021-09-01'),
        endDate: new Date('2022-05-01'),
        grade: '100/100',
        notes: [L('Spring Framework, PostgreSQL')],
        order: 2,
    },
    {
        institution: 'PDP Academy',
        degree: T(
            'Frontend Development',
            'Frontend-разработка',
            'Frontend dasturlash',
        ),
        startDate: new Date('2021-01-01'),
        endDate: new Date('2021-07-01'),
        grade: '100/100',
        notes: [L('React, JavaScript')],
        order: 3,
    },
    {
        institution: 'School #307',
        degree: T('High School Diploma', 'Аттестат о среднем образовании', "O'rta ta'lim attestati"),
        startDate: new Date('2012-09-01'),
        endDate: new Date('2023-05-01'),
        notes: [],
        order: 4,
    },
];

const CLAUDE_ACADEMY = 'Anthropic — Claude Academy';
const CLAUDE_ACADEMY_DATE = new Date('2026-12-01');

export const certificationSeed = [
    {name: L('Claude Code 101'), issuer: CLAUDE_ACADEMY, date: CLAUDE_ACADEMY_DATE, order: 0},
    {name: L('Claude 101'), issuer: CLAUDE_ACADEMY, date: CLAUDE_ACADEMY_DATE, order: 1},
    {name: L('AI Fluency: Framework & Foundations'), issuer: CLAUDE_ACADEMY, date: CLAUDE_ACADEMY_DATE, order: 2},
    {name: L('Introduction to Referencing'), issuer: 'UCL (University College London)', order: 3},
];

export const writingSeed = [
    {
        title: T(
            '25 Iron Rules of Database Design in PostgreSQL',
            '25 железных правил проектирования баз данных в PostgreSQL',
            "PostgreSQL'da ma'lumotlar bazasini loyihalashning 25 temir qoidasi",
        ),
        summary: T(
            'Practical PostgreSQL patterns, anti-patterns and production decisions. Top-5 publication of the day on Habr; led to an invitation to the Habr content studio.',
            'Практические паттерны, антипаттерны и production-решения PostgreSQL. Топ-5 публикаций дня на Habr; после неё меня пригласили в контент-студию Habr.',
            "Amaliy PostgreSQL patternlari, anti-patternlar va production yechimlari. Habr'da kunning top-5 nashri; shundan so'ng Habr kontent-studiyasiga taklif oldim.",
        ),
        platform: 'Habr',
        url: HABR_ARTICLE,
        metrics: T(
            '5,692 readers · 134 bookmarks · 48 comments · rating +24',
            '5 692 читателя · 134 в закладках · 48 комментариев · рейтинг +24',
            "5 692 o'quvchi · 134 xatcho'p · 48 izoh · reyting +24",
        ),
        featured: true,
        order: 0,
    },
];

export const openSourceSeed = [
    {
        name: 'expo-plausible',
        description: T(
            'Plausible Analytics client for Expo / React Native — provider + hook, offline queue with retry, batching, consent helpers.',
            'Клиент Plausible Analytics для Expo / React Native — провайдер + хук, офлайн-очередь с повторами, батчинг, consent-хелперы.',
            "Expo / React Native uchun Plausible Analytics klienti — provider + hook, qayta urinishli oflayn navbat, batching, rozilik (consent) yordamchilari.",
        ),
        url: EXPO_PLAUSIBLE_NPM,
        repoUrl: 'https://github.com/umidjon-2231/expo-plausible',
        order: 0,
    },
    {
        name: 'Claude Usage Tracker',
        description: T(
            'Chrome extension showing Claude.ai Pro/Max usage limits in the browser toolbar.',
            'Расширение Chrome, показывающее лимиты Claude.ai Pro/Max в панели браузера.',
            "Claude.ai Pro/Max limitlarini brauzer panelida ko'rsatadigan Chrome kengaytmasi.",
        ),
        url: CLAUDE_USAGE_TRACKER_STORE,
        repoUrl: 'https://github.com/umidjon-2231/claude-usage-tracker',
        order: 1,
    },
];

export const eventSeed = [
    {
        title: T(
            'Academic talk, Amity University Tashkent',
            'Академический доклад, Amity University Tashkent',
            "Akademik ma'ruza, Amity University Tashkent",
        ),
        description: T(
            'Presented time-aware agentic retrieval-augmented generation for Uzbek legislation at the IT department.',
            'Представил time-aware агентный RAG для законодательства Узбекистана на IT-кафедре.',
            "IT kafedrasida O'zbekiston qonunchiligi uchun vaqtni hisobga oluvchi agentli RAG'ni taqdim etdim.",
        ),
        date: new Date('2026-11-01'),
        order: 0,
    },
    {
        title: T(
            'International AI Forum, Tashkent',
            'Международный AI-форум, Ташкент',
            'Xalqaro AI forum, Toshkent',
        ),
        description: T(
            'Participant at the launch of the "Five Million Uzbek AI Prompters" national initiative.',
            'Участник запуска национальной инициативы «Пять миллионов узбекских AI-промптеров».',
            "«Besh million o'zbek AI prompteri» milliy tashabbusi ochilishida ishtirok etdim.",
        ),
        order: 1,
    },
];

export const courseworkSeed: never[] = [];

export const socialProofSeed = {
    items: [
        {platform: 'Habr', stat: T('5,692 readers · Top-5 of the day', '5 692 читателя · Топ-5 дня', "5 692 o'quvchi · Kunning top-5 maqolasi"), url: HABR_ARTICLE, order: 0},
        {platform: 'npm', stat: T('expo-plausible published', 'Опубликован expo-plausible', "expo-plausible npm'da nashr etilgan"), url: EXPO_PLAUSIBLE_NPM, order: 1},
        {platform: 'Chrome Web Store', stat: T('Claude Usage Tracker published', 'Опубликован Claude Usage Tracker', "Claude Usage Tracker nashr etilgan"), url: CLAUDE_USAGE_TRACKER_STORE, order: 2},
        {platform: 'iOS', stat: T('DachaBook app released on iOS', 'Приложение DachaBook выпущено в iOS', "DachaBook ilovasi iOS'da chiqarilgan"), order: 3},
    ],
};
