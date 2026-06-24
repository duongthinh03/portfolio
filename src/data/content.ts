export type Locale = 'vi' | 'en'

// ── Vai trò gõ chữ ở hero ──
export const roles: Record<Locale, string[]> = {
  vi: ['.NET Developer', 'Backend Engineer', 'Microservices', 'Xây dựng API'],
  en: ['.NET Developer', 'Backend Engineer', 'Microservices', 'API Builder'],
}

// ── Dự án (song ngữ) ──
export interface Project {
  idx: string
  link?: string
  locked?: boolean
  tags: string[]
  role: Record<Locale, string>
  title: Record<Locale, string>
  desc: Record<Locale, string>
  lockTitle?: Record<Locale, string>
}

export const projects: Project[] = [
  {
    idx: '01',
    locked: true,
    tags: ['C#', '.NET 7', 'Microservices', 'SQL Server', 'Kafka', 'Redis', 'JWT', 'Docker'],
    role: {
      vi: 'Novax · TTS → Cộng tác viên .NET · 2025–2026',
      en: 'Novax · Intern → .NET Collaborator · 2025–2026',
    },
    title: {
      vi: 'CIC – LPBank · Hệ thống tín dụng',
      en: 'CIC – LPBank · Credit system',
    },
    desc: {
      vi: 'Bảo trì và phát triển hệ thống CIC theo kiến trúc microservices cho ngân hàng. Phát triển/tích hợp API qua REST và SOAP/WCF, tối ưu Stored Procedure xử lý dữ liệu tín dụng trên SQL Server, dựng luồng bất đồng bộ với Kafka + Redis, mở rộng RBAC (User–Group–Role–Action) và xác thực JWT giữa các service.',
      en: 'Maintaining and developing the CIC system on a banking microservices architecture. Building/integrating APIs over REST and SOAP/WCF, optimizing Stored Procedures for credit data on SQL Server, building async flows with Kafka + Redis, extending RBAC (User–Group–Role–Action) and JWT authentication between services.',
    },
    lockTitle: {
      vi: 'Hệ thống nội bộ ngân hàng — không công khai',
      en: 'Internal banking system — private',
    },
  },
  {
    idx: '02',
    link: 'https://giongnoiviet.com',
    tags: ['Fastify', 'Node 20', 'PostgreSQL', 'Redis', 'FastAPI', 'Whisper AI', 'Docker', 'Caddy', 'Cloudflare Tunnel'],
    role: {
      vi: 'Phụ trách · đang vận hành (live)',
      en: 'Owner · live in production',
    },
    title: {
      vi: 'giongnoiviet.com · Nền tảng học giọng nói có AI Coach',
      en: 'giongnoiviet.com · AI-Coach speech-learning platform',
    },
    desc: {
      vi: 'Web app e-learning luyện giọng với AI Coach chấm phát âm. Kiến trúc 3 service tách biệt: API Fastify (Node 20) trên PostgreSQL + Redis (SQL viết tay, không ORM); frontend HTML/CSS/JS thuần; và service Python (FastAPI + OpenAI Whisper) để chấm giọng nói. Xác thực JWT + Google OAuth2, thanh toán QR ngân hàng qua SePay/VietQR, video qua Bunny Stream. Triển khai bằng Docker + Caddy + Cloudflare Tunnel. Tôi phụ trách phát triển và vận hành.',
      en: 'An e-learning web app for voice practice with an AI Coach that scores pronunciation. Three separate services: a Fastify API (Node 20) on PostgreSQL + Redis (hand-written SQL, no ORM); a vanilla HTML/CSS/JS frontend; and a Python service (FastAPI + OpenAI Whisper) for speech scoring. JWT + Google OAuth2 auth, bank QR payments via SePay/VietQR, video via Bunny Stream. Deployed with Docker + Caddy + Cloudflare Tunnel. I own development and operations.',
    },
  },
  {
    idx: '03',
    link: 'https://nolimittopup.com/',
    tags: ['ASP.NET Core', '.NET 8', 'EF Core', 'SQL Server', 'Vue.js'],
    role: {
      vi: 'NoLimit · Thực tập sinh .NET · 2025',
      en: 'NoLimit · .NET Intern · 2025',
    },
    title: {
      vi: 'Hệ thống quản lý quảng cáo & nạp tiền',
      en: 'Ad management & top-up system',
    },
    desc: {
      vi: 'Phát triển REST API bằng ASP.NET Core (.NET 8): các chức năng CRUD, phân trang, tìm kiếm và lọc dữ liệu. Làm việc với Entity Framework Core + SQL Server, hỗ trợ tích hợp frontend Vue.js với backend API.',
      en: 'Building REST APIs with ASP.NET Core (.NET 8): CRUD, pagination, search and filtering. Working with Entity Framework Core + SQL Server, supporting Vue.js frontend integration with the backend API.',
    },
  },
  {
    idx: '04',
    link: 'https://github.com/duongthinh03/CsharpASP-.Net',
    tags: ['C#', 'Web Forms', 'SQL Server', 'CKEditor', 'HTML/CSS', 'JavaScript'],
    role: {
      vi: 'Dự án cá nhân · 2024',
      en: 'Personal project · 2024',
    },
    title: {
      vi: 'Website tin tức',
      en: 'News website',
    },
    desc: {
      vi: 'Xây dựng website tin tức với C# Web Forms: chức năng đăng nhập, tích hợp CKEditor để soạn và thêm bài viết. Dữ liệu trên SQL Server.',
      en: 'A news website built with C# Web Forms: login and CKEditor integration to compose and publish articles. Data on SQL Server.',
    },
  },
  {
    idx: '05',
    link: 'https://github.com/duongthinh03/Csharp-.Net',
    tags: ['C#', 'WinForms', 'SQL Server'],
    role: {
      vi: 'Dự án cá nhân · 2023',
      en: 'Personal project · 2023',
    },
    title: {
      vi: 'Phần mềm quản lý quán cafe',
      en: 'Cafe management software',
    },
    desc: {
      vi: 'Ứng dụng WinForms C#: đăng nhập, quản lý thêm/sửa/xóa/tìm kiếm, chuyển bàn, đặt bàn, thanh toán. Dữ liệu trên SQL Server.',
      en: 'A C# WinForms app: login, add/edit/delete/search management, table transfer, reservations and payment. Data on SQL Server.',
    },
  },
]

// ── Các cột "Công nghệ" (giá trị không dịch) ──
export interface StackCol {
  key: 'k1' | 'k2' | 'k3' | 'k4' | 'k5' | 'k6'
  items: string[]
}
export const stackCols: StackCol[] = [
  { key: 'k1', items: ['C#', 'JavaScript', 'Python · Java · C++', 'SQL'] },
  { key: 'k2', items: ['ASP.NET Core', 'MVC 5 · Web API', '.NET 7 / 8', 'Node.js · Fastify'] },
  { key: 'k3', items: ['SQL Server', 'Stored Procedure', 'EF Core', 'PostgreSQL · Redis'] },
  { key: 'k4', items: ['Vue.js', 'HTML / CSS'] },
  { key: 'k5', items: ['Apache Kafka', 'Docker · IIS', 'Caddy · Cloudflare', 'JWT · RBAC'] },
  { key: 'k6', items: ['Git / GitHub', 'Postman', 'Visual Studio', 'VS Code'] },
]

// ── Văn bản giao diện (song ngữ). HTML thô được render bằng v-html. ──
export interface Messages {
  nav: { about: string; focus: string; projects: string; stack: string; contact: string }
  hero: {
    role0: string; loc: string; h1: string; lede: string
    cta1: string; cta2: string; cv: string
    s1: string; s2: string; s3: string; s4: string
  }
  about: { tag: string; p1: string; p2: string; p3: string; eduName: string; eduMeta: string }
  focus: {
    tag: string; h2: string
    a: { h: string; p: string }; b: { h: string; p: string }; c: { h: string; p: string }
  }
  proj: { tag: string; h2: string; more: string }
  stack: { tag: string; h2: string; k1: string; k2: string; k3: string; k4: string; k5: string; k6: string }
  contact: { tag: string; h2: string; lede: string; copy: string; copied: string }
  foot: { left: string; right: string }
}

export const messages: Record<Locale, Messages> = {
  vi: {
    nav: { about: 'Giới thiệu', focus: 'Chuyên môn', projects: 'Dự án', stack: 'Công nghệ', contact: 'Liên hệ' },
    hero: {
      role0: 'Fullstack', loc: 'Hà Nội',
      h1: 'Tôi xây <span class="gradtext">API &amp; hệ thống</span> chạy ổn định phía sau sản phẩm.',
      lede: 'Tôi là <strong>Dương Quang Thịnh</strong> — lập trình viên .NET. Tôi đã phát triển hệ thống <strong>microservices cho ngân hàng</strong> (CIC – LPBank) tại Novax, và hiện phụ trách nền tảng học giọng nói <strong>giongnoiviet.com</strong>. Tôi thích những hệ thống chạy thật, dùng thật và bàn giao được.',
      cta1: 'Xem dự án →', cta2: 'Liên hệ', cv: '🖨 In CV / Lưu PDF',
      s1: 'Chuyên môn chính — C# / ASP.NET', s2: 'Kiến trúc đã làm thực tế', s3: 'Dự án CIC – LPBank', s4: 'Dự án đã hoàn thành',
    },
    about: {
      tag: '01 / giới thiệu',
      p1: '<strong>Tôi là sinh viên CNTT đang trên đường trở thành lập trình viên chính thức.</strong> Phần lớn kinh nghiệm của tôi đến từ thực chiến: thực tập rồi làm cộng tác viên .NET, tham gia những hệ thống có người dùng thật và yêu cầu chặt chẽ.',
      p2: 'Tại <strong>Novax</strong>, tôi làm trên dự án <strong>CIC – LPBank</strong> theo kiến trúc microservices — phát triển và tích hợp API (REST, SOAP/WCF), tối ưu Stored Procedure trên SQL Server, xử lý dữ liệu bất đồng bộ với Kafka và Redis, mở rộng phân quyền RBAC và xác thực JWT giữa các service.',
      p3: 'Tôi thoải mái ở phần backend (ASP.NET Core, EF Core, SQL Server) và biết ghép nối frontend (Vue.js). Điều tôi quan tâm không phải công nghệ thời thượng, mà là <strong>thứ chạy ổn định trên Production và người khác tiếp quản được</strong>.',
      eduName: 'Đại học Kinh Doanh và Công Nghệ Hà Nội',
      eduMeta: 'Khoa Công nghệ Thông tin · 2021 – nay · GPA 3.0',
    },
    focus: {
      tag: '02 / chuyên môn', h2: 'Ba mảng tôi làm chắc tay',
      a: { h: 'Backend &amp; API (.NET)', p: 'ASP.NET Core, MVC, Web API. Phát triển REST API và tích hợp SOAP/WCF với hệ thống nội bộ lẫn đối tác. Quen với kiến trúc microservices, JWT, phân quyền RBAC.' },
      b: { h: 'Dữ liệu &amp; xử lý hệ thống', p: 'SQL Server, Stored Procedure, Entity Framework Core. Xử lý dữ liệu bất đồng bộ với Apache Kafka và Redis. Quen làm với dữ liệu nghiệp vụ ngân hàng đòi hỏi chính xác.' },
      c: { h: 'Full-stack &amp; triển khai', p: 'Tích hợp frontend Vue.js với backend API. Đóng gói bằng Docker, deploy trên IIS, giám sát và xử lý lỗi trên môi trường UAT/Production. Làm việc với Git, Postman.' },
    },
    proj: {
      tag: '03 / dự án', h2: 'Một số dự án đã làm',
      more: 'Thêm dự án (quản lý sinh viên…) trên <a href="https://github.com/duongthinh03" target="_blank" rel="noopener">github.com/duongthinh03 →</a>',
    },
    stack: {
      tag: '04 / công nghệ', h2: 'Công cụ thường dùng',
      k1: 'Ngôn ngữ', k2: 'Backend', k3: 'Dữ liệu', k4: 'Frontend', k5: 'Hệ thống', k6: 'Công cụ',
    },
    contact: {
      tag: '05 / liên hệ',
      h2: 'Đang tìm cơ hội <span class="gradtext">.NET / Fullstack</span>. Kết nối nhé.',
      lede: 'Tôi sẵn sàng cho vị trí lập trình viên chính thức và các dự án thực tế. Liên hệ trực tiếp qua các kênh dưới đây.',
      copy: '⧉ Copy email', copied: '✓ Đã sao chép ',
    },
    foot: { left: '© 2026 Dương Quang Thịnh · Thường Tín, Hà Nội', right: 'Dựng tay · không template' },
  },
  en: {
    nav: { about: 'About', focus: 'Expertise', projects: 'Projects', stack: 'Stack', contact: 'Contact' },
    hero: {
      role0: 'Fullstack', loc: 'Hanoi',
      h1: 'I build <span class="gradtext">APIs &amp; systems</span> that run reliably behind the product.',
      lede: "I'm <strong>Dương Quang Thịnh</strong> — a .NET developer. I've built <strong>banking microservices</strong> (CIC – LPBank) at Novax, and currently run the speech-learning platform <strong>giongnoiviet.com</strong>. I like systems that actually ship, get used, and can be handed over.",
      cta1: 'View projects →', cta2: 'Contact', cv: '🖨 Print CV / Save PDF',
      s1: 'Core focus — C# / ASP.NET', s2: 'Architecture used in production', s3: 'CIC – LPBank project', s4: 'Projects completed',
    },
    about: {
      tag: '01 / about',
      p1: "<strong>I'm an IT student on the way to becoming a full-time developer.</strong> Most of my experience comes from real work: an internship, then a .NET collaborator role, on systems with real users and strict requirements.",
      p2: 'At <strong>Novax</strong> I worked on the <strong>CIC – LPBank</strong> project on a microservices architecture — building and integrating APIs (REST, SOAP/WCF), optimizing Stored Procedures on SQL Server, handling async data with Kafka and Redis, extending RBAC authorization and JWT authentication between services.',
      p3: "I'm comfortable on the backend (ASP.NET Core, EF Core, SQL Server) and can wire up the frontend (Vue.js). What I care about isn't trendy tech, but <strong>things that run reliably in production and that others can take over</strong>.",
      eduName: 'Hanoi University of Business and Technology',
      eduMeta: 'Faculty of Information Technology · 2021 – present · GPA 3.0',
    },
    focus: {
      tag: '02 / expertise', h2: "Three areas I'm solid in",
      a: { h: 'Backend &amp; API (.NET)', p: 'ASP.NET Core, MVC, Web API. Building REST APIs and integrating SOAP/WCF with internal and partner systems. Familiar with microservices, JWT and RBAC authorization.' },
      b: { h: 'Data &amp; system processing', p: 'SQL Server, Stored Procedures, Entity Framework Core. Async data processing with Apache Kafka and Redis. Used to precision-critical banking data.' },
      c: { h: 'Full-stack &amp; deployment', p: 'Integrating a Vue.js frontend with backend APIs. Packaging with Docker, deploying on IIS, monitoring and troubleshooting on UAT/Production. Working with Git and Postman.' },
    },
    proj: {
      tag: '03 / projects', h2: 'Selected projects',
      more: 'More projects (student management…) on <a href="https://github.com/duongthinh03" target="_blank" rel="noopener">github.com/duongthinh03 →</a>',
    },
    stack: {
      tag: '04 / stack', h2: 'Tools I use',
      k1: 'Languages', k2: 'Backend', k3: 'Data', k4: 'Frontend', k5: 'Infra', k6: 'Tools',
    },
    contact: {
      tag: '05 / contact',
      h2: "Open to <span class=\"gradtext\">.NET / Fullstack</span> roles. Let's connect.",
      lede: "I'm ready for a full-time developer role and real-world projects. Reach me directly through the channels below.",
      copy: '⧉ Copy email', copied: '✓ Copied ',
    },
    foot: { left: '© 2026 Dương Quang Thịnh · Thường Tín, Hanoi', right: 'Hand-built · no template' },
  },
}
