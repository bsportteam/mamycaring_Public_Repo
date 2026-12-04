export const languages = { en: 'English', vi: 'Tiếng Việt' } as const;
export type Lang = keyof typeof languages;

/** Public address shown on the site; forwards to the Gmail inbox below. */
export const CONTACT_EMAIL = 'hello@bsportteam.com';
/** Private inbox for contact-form notifications (never shown on the site). */
export const NOTIFY_INBOX = 'minhtranvu1992@gmail.com';
export const BRAND = 'Bsportteam';

/**
 * Phone for Call, Zalo and WhatsApp, in Vietnamese format (e.g. '0901234567').
 * Leave empty and the three buttons stay hidden. ZALO_PHONE / WHATSAPP_PHONE override it when they differ.
 */
export const CONTACT_PHONE = '0393345792';
export const ZALO_PHONE = '';
export const WHATSAPP_PHONE = '';

const digits = (p: string) => p.replace(/\D/g, '');
/** +84 international form without the leading 0 (WhatsApp and tel: links). */
const intl = (p: string) => { const d = digits(p); return d.startsWith('84') ? d : d.replace(/^0/, '84'); };
const pretty = (p: string) => { const d = digits(p).replace(/^84/, '0'); return d.replace(/^(\d{4})(\d{3})(\d+)$/, '$1 $2 $3'); };

export function contactChannels() {
  const call = CONTACT_PHONE, zalo = ZALO_PHONE || CONTACT_PHONE, wa = WHATSAPP_PHONE || CONTACT_PHONE;
  return {
    call: call ? { href: `tel:+${intl(call)}`, label: pretty(call) } : null,
    zalo: zalo ? { href: `https://zalo.me/${digits(zalo).replace(/^84/, '0')}`, label: pretty(zalo) } : null,
    whatsapp: wa ? { href: `https://wa.me/${intl(wa)}`, label: pretty(wa) } : null,
  };
}

export const routes = {
  home: '/',
  services: '/services',
  cases: '/case-studies',
  about: '/about',
  contact: '/contact',
} as const;
export type RouteKey = keyof typeof routes;

export function localePath(lang: Lang, key: RouteKey) {
  const p = routes[key];
  if (lang === 'en') return p;
  return p === '/' ? '/vi' : `/vi${p}`;
}

export function getLangFromUrl(url: URL): Lang {
  return url.pathname.split('/')[1] === 'vi' ? 'vi' : 'en';
}

/** Path of the same page in the other language. */
export function switchLangPath(url: URL, to: Lang) {
  const parts = url.pathname.replace(/\/$/, '').split('/').filter(Boolean);
  if (parts[0] === 'vi') parts.shift();
  const rest = parts.length ? '/' + parts.join('/') : '';
  if (to === 'en') return rest || '/';
  return '/vi' + rest;
}

type ServiceKey = 'powerbi' | 'fabric' | 'etl' | 'apps';

const en = {
  meta: {
    title: 'Bsportteam — Data engineering & Business Intelligence on Microsoft',
    description:
      'Power BI dashboards, Microsoft Fabric and Azure data platforms, ETL pipelines and data-driven apps. Turn scattered data into decisions.',
  },
  nav: { services: 'Services', cases: 'Demo projects', about: 'About', contact: 'Contact', cta: 'Book a free call', menu: 'Menu', close: 'Close menu', home: 'Bsportteam home', skip: 'Skip to content' },
  hero: {
    eyebrow: 'Data engineering · BI · Microsoft stack',
    title: 'Power BI consultants for growing companies',
    lead:
      'We connect your ERP, CRM and spreadsheets in one Microsoft Fabric or Azure model, then build the Power BI reports your managers open every morning.',
    primary: 'Book a free call',
    secondary: 'See demo projects',
    fact: 'First call: 30 minutes, free. We reply within one business day.',
    stackLabel: 'Built on',
  },
  pipeline: { sources: 'Sources', ingest: 'Ingest', model: 'Model', insight: 'Insight' },
  services: {
    eyebrow: 'Services',
    title: 'Four services on the Microsoft data stack',
    lead: 'Start with the one report that hurts most. Each service stands alone; together they make one data platform.',
    items: {
      powerbi: {
        title: 'Power BI & dashboards',
        summary: 'Reports your managers open every day: fast, consistent, and built on one clean semantic model.',
        points: ['Star-schema data models & DAX measures', 'Executive and operational dashboards', 'Row-level security & workspace governance', 'Report performance tuning'],
      },
      fabric: {
        title: 'Microsoft Fabric & Azure',
        summary: 'A modern lakehouse that grows with you, without a zoo of disconnected tools.',
        points: ['Fabric Lakehouse / Warehouse design', 'OneLake & medallion architecture', 'Migration from on-prem SQL Server', 'Capacity sizing & cost control'],
      },
      etl: {
        title: 'ETL & data warehouse',
        summary: 'Reliable pipelines that load, clean and reconcile data from every system on schedule.',
        points: ['Data Factory / Fabric pipelines', 'Incremental loads & change data capture', 'Data quality checks & alerting', 'SQL Server & Synapse warehousing'],
      },
      apps: {
        title: 'Data apps & AI',
        summary: 'Your data inside the tools your team already uses, from internal apps to AI assistants.',
        points: ['Internal web apps on top of your data', 'AI assistants grounded in company documents', 'Forecasting & anomaly detection', 'APIs to share data with partners'],
      },
    } satisfies Record<ServiceKey, { title: string; summary: string; points: string[] }>,
    more: 'Explore services',
  },
  process: {
    eyebrow: 'How we work',
    title: 'How a project runs, in four steps',
    lead: 'Fixed milestones, a working report early, and a handover your team can run without us.',
    steps: [
      { title: 'Discover', body: 'A short workshop to map your data sources, reports and the decisions they should support.' },
      { title: 'Design', body: 'A target architecture and data model you can review before anything is built.' },
      { title: 'Build', body: 'Iterative delivery in 1–2 week cycles, with a working report in your hands early.' },
      { title: 'Hand over', body: 'Documentation, training and optional support so your team owns the result.' },
    ],
  },
  cases: {
    eyebrow: 'Case studies',
    title: 'Three demo projects',
    lead:
      'Built on public or synthetic data to show how we work. They are demonstrations, not client engagements.',
    badge: 'Demo',
    challenge: 'Challenge',
    approach: 'Approach',
    outcome: 'What it shows',
    stack: 'Stack',
    items: [
      {
        slug: 'retail-sales',
        title: 'Retail sales command center',
        sector: 'Retail',
        challenge: 'Sales, inventory and store data live in separate exports, so weekly reporting takes a full day.',
        approach: 'A Fabric Lakehouse ingests the sources nightly; a star-schema model feeds one Power BI report for HQ and store managers.',
        outcome: 'One trusted sales number, drill-down from region to SKU, and stock-out alerts.',
        stack: ['Microsoft Fabric', 'Data Factory', 'Power BI', 'DAX'],
      },
      {
        slug: 'finance-close',
        title: 'Month-end finance close',
        sector: 'Finance',
        challenge: 'Accountants reconcile ERP and bank data by hand in Excel every month.',
        approach: 'Incremental pipelines land ERP and bank data in a SQL warehouse with automated reconciliation rules.',
        outcome: 'A P&L and cash-flow report that refreshes itself, with exceptions flagged for review.',
        stack: ['Azure Data Factory', 'Azure SQL', 'Power BI'],
      },
      {
        slug: 'football-analytics',
        title: 'Football performance analytics',
        sector: 'Sports',
        challenge: 'Match event data is rich but hard to turn into insight for coaches.',
        approach: 'Open match-event data is modelled in a lakehouse and exposed through an interactive Power BI report.',
        outcome: 'Player and team metrics such as xG, pressing and passing networks in a few clicks.',
        stack: ['Python', 'Fabric Lakehouse', 'Power BI'],
      },
    ],
    more: 'View all demos',
  },
  about: {
    eyebrow: 'About',
    title: 'A small, senior team focused on the Microsoft data stack',
    body: [
      'Bsportteam is a data engineering and BI studio. We work hands-on across the Microsoft data platform — Power BI, Fabric, Azure Data Factory and SQL Server — and keep the team small so you always talk to the person doing the work.',
      'We care about plain-language communication, documentation you can actually use, and solutions your own team can maintain after we leave.',
    ],
    valuesTitle: 'What you can expect',
    values: [
      { title: 'Direct access', body: 'No account managers in between — you work with the engineer.' },
      { title: 'Transparent scope', body: 'Fixed milestones and clear estimates before work starts.' },
      { title: 'Ownership', body: 'Your tenant, your code, your data. Everything is handed over.' },
      { title: 'Bilingual', body: 'We work comfortably in English and Vietnamese.' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Tell us about your data',
    lead: 'Share a few lines about where you are today. We reply within one business day.',
    name: 'Your name',
    email: 'Work email',
    company: 'Company',
    message: 'What would you like to improve?',
    submit: 'Send message',
    alt: 'Prefer email?',
    note: 'The form opens your email app with the message ready to send.',
  },
  cta: {
    title: 'Tell us which report should come first',
    body: 'A free 30-minute call. We look at your sources and your reports, and suggest the first milestone.',
    button: 'Book a free call',
  },
  faq: {
    title: 'Questions before the first call',
    items: [
      { q: 'What do you need from us to start?', a: 'Read access to the data sources, one person who knows the numbers, and the reports or spreadsheets you use today.' },
      { q: 'Do we need Microsoft Fabric?', a: 'No. Many projects run on Power BI with Azure SQL or SQL Server. We suggest Fabric when data volume or the number of teams makes it worth it.' },
      { q: 'How is a project priced?', a: 'A fixed price per milestone, agreed after the first call and a short look at your sources.' },
      { q: 'Who owns the result?', a: 'You do. Everything runs in your Microsoft tenant, and the code, models and documentation are handed over.' },
      { q: 'Which languages do you work in?', a: 'English and Vietnamese, in meetings, documentation and the reports themselves.' },
    ],
  },
  timeline: { title: 'Example plan', weeks: 'Week', rows: ['Discover', 'Design', 'Build: first report', 'Build: model and pipelines', 'Hand over'] },
  footer: { tagline: 'Data engineering & BI on the Microsoft stack.', rights: 'All rights reserved.' },
  notFound: { title: 'Page not found', body: 'The page you are looking for does not exist or has moved.', home: 'Back to home' },
};

type Dict = typeof en;

const vi: Dict = {
  meta: {
    title: 'Bsportteam — Data engineering & Business Intelligence trên nền tảng Microsoft',
    description:
      'Dashboard Power BI, nền tảng dữ liệu Microsoft Fabric và Azure, ETL pipeline và ứng dụng dữ liệu. Biến dữ liệu rời rạc thành quyết định.',
  },
  nav: { services: 'Dịch vụ', cases: 'Dự án demo', about: 'Giới thiệu', contact: 'Liên hệ', cta: 'Đặt lịch gọi miễn phí', menu: 'Menu', close: 'Đóng menu', home: 'Trang chủ Bsportteam', skip: 'Bỏ qua đến nội dung' },
  hero: {
    eyebrow: 'Data engineering · BI · Microsoft stack',
    title: 'Tư vấn Power BI cho doanh nghiệp vừa và nhỏ',
    lead:
      'Chúng tôi kết nối ERP, CRM và các file Excel vào một mô hình trên Microsoft Fabric hoặc Azure, rồi xây báo cáo Power BI mà quản lý mở mỗi sáng.',
    primary: 'Đặt lịch gọi miễn phí',
    secondary: 'Xem dự án demo',
    fact: 'Buổi gọi đầu tiên: 30 phút, miễn phí. Phản hồi trong một ngày làm việc.',
    stackLabel: 'Công nghệ',
  },
  pipeline: { sources: 'Nguồn', ingest: 'Thu thập', model: 'Mô hình', insight: 'Insight' },
  services: {
    eyebrow: 'Dịch vụ',
    title: 'Bốn dịch vụ trên Microsoft data stack',
    lead: 'Bắt đầu từ báo cáo đang gây khó nhất. Mỗi dịch vụ dùng độc lập được; kết hợp lại thành một nền tảng dữ liệu.',
    items: {
      powerbi: {
        title: 'Power BI & dashboard',
        summary: 'Báo cáo quản lý mở xem mỗi ngày: nhanh, nhất quán, xây trên một semantic model sạch.',
        points: ['Data model dạng star schema & DAX measure', 'Dashboard cho lãnh đạo và vận hành', 'Row-level security & quản trị workspace', 'Tối ưu hiệu năng báo cáo'],
      },
      fabric: {
        title: 'Microsoft Fabric & Azure',
        summary: 'Một lakehouse hiện đại, mở rộng theo doanh nghiệp, không phải ghép nối hàng loạt công cụ rời rạc.',
        points: ['Thiết kế Fabric Lakehouse / Warehouse', 'OneLake & kiến trúc medallion', 'Chuyển đổi từ SQL Server on-prem', 'Tính toán capacity & kiểm soát chi phí'],
      },
      etl: {
        title: 'ETL & data warehouse',
        summary: 'Pipeline ổn định, tự động nạp, làm sạch và đối soát dữ liệu từ mọi hệ thống theo lịch.',
        points: ['Data Factory / Fabric pipeline', 'Incremental load & change data capture', 'Kiểm tra chất lượng dữ liệu & cảnh báo', 'Data warehouse trên SQL Server & Synapse'],
      },
      apps: {
        title: 'Ứng dụng dữ liệu & AI',
        summary: 'Đưa dữ liệu vào công cụ đội ngũ đang dùng, từ app nội bộ đến trợ lý AI.',
        points: ['Web app nội bộ trên nền dữ liệu của bạn', 'Trợ lý AI dựa trên tài liệu công ty', 'Dự báo & phát hiện bất thường', 'API chia sẻ dữ liệu với đối tác'],
      },
    },
    more: 'Xem các dịch vụ',
  },
  process: {
    eyebrow: 'Cách làm việc',
    title: 'Một dự án diễn ra qua bốn bước',
    lead: 'Mốc công việc cố định, sớm có báo cáo chạy được, và bàn giao để đội ngũ của bạn tự vận hành.',
    steps: [
      { title: 'Khảo sát', body: 'Một buổi workshop ngắn để nắm nguồn dữ liệu, báo cáo hiện có và các quyết định cần hỗ trợ.' },
      { title: 'Thiết kế', body: 'Kiến trúc và data model để bạn xem xét trước khi bắt tay xây dựng.' },
      { title: 'Xây dựng', body: 'Triển khai theo chu kỳ 1–2 tuần, sớm có báo cáo chạy được trong tay.' },
      { title: 'Bàn giao', body: 'Tài liệu, đào tạo và hỗ trợ tùy chọn để đội ngũ của bạn làm chủ kết quả.' },
    ],
  },
  cases: {
    eyebrow: 'Dự án mẫu',
    title: 'Ba dự án demo',
    lead:
      'Xây trên dữ liệu công khai hoặc dữ liệu giả lập để thể hiện cách chúng tôi làm việc. Đây là bản minh họa, không phải dự án khách hàng.',
    badge: 'Demo',
    challenge: 'Bài toán',
    approach: 'Giải pháp',
    outcome: 'Kết quả minh họa',
    stack: 'Công nghệ',
    items: [
      {
        slug: 'retail-sales',
        title: 'Trung tâm điều hành doanh số bán lẻ',
        sector: 'Bán lẻ',
        challenge: 'Dữ liệu bán hàng, tồn kho và cửa hàng nằm ở nhiều file export khác nhau, báo cáo tuần mất trọn một ngày.',
        approach: 'Fabric Lakehouse nạp dữ liệu hằng đêm; data model star schema cung cấp một báo cáo Power BI duy nhất cho văn phòng và quản lý cửa hàng.',
        outcome: 'Một con số doanh thu đáng tin cậy, drill-down từ vùng đến SKU, cảnh báo hết hàng.',
        stack: ['Microsoft Fabric', 'Data Factory', 'Power BI', 'DAX'],
      },
      {
        slug: 'finance-close',
        title: 'Khóa sổ tài chính cuối tháng',
        sector: 'Tài chính',
        challenge: 'Kế toán đối chiếu dữ liệu ERP và ngân hàng thủ công bằng Excel mỗi tháng.',
        approach: 'Pipeline incremental đưa dữ liệu ERP và ngân hàng vào SQL warehouse, áp dụng quy tắc đối soát tự động.',
        outcome: 'Báo cáo P&L và dòng tiền tự cập nhật, các sai lệch được đánh dấu để kiểm tra.',
        stack: ['Azure Data Factory', 'Azure SQL', 'Power BI'],
      },
      {
        slug: 'football-analytics',
        title: 'Phân tích hiệu suất bóng đá',
        sector: 'Thể thao',
        challenge: 'Dữ liệu sự kiện trận đấu rất phong phú nhưng khó chuyển thành insight cho ban huấn luyện.',
        approach: 'Dữ liệu sự kiện trận đấu công khai được mô hình hóa trong lakehouse và trình bày qua báo cáo Power BI tương tác.',
        outcome: 'Chỉ số cầu thủ và đội như xG, pressing, mạng lưới chuyền bóng chỉ trong vài cú click.',
        stack: ['Python', 'Fabric Lakehouse', 'Power BI'],
      },
    ],
    more: 'Xem tất cả dự án demo',
  },
  about: {
    eyebrow: 'Giới thiệu',
    title: 'Đội ngũ nhỏ, giàu kinh nghiệm, tập trung vào Microsoft data stack',
    body: [
      'Bsportteam là studio về data engineering và BI. Chúng tôi trực tiếp làm việc trên nền tảng dữ liệu Microsoft — Power BI, Fabric, Azure Data Factory và SQL Server — và giữ đội ngũ nhỏ để bạn luôn trao đổi với chính người làm.',
      'Chúng tôi coi trọng giao tiếp dễ hiểu, tài liệu dùng được thật sự, và giải pháp mà đội ngũ của bạn có thể tự duy trì sau khi bàn giao.',
    ],
    valuesTitle: 'Bạn có thể kỳ vọng',
    values: [
      { title: 'Làm việc trực tiếp', body: 'Không qua trung gian — bạn trao đổi thẳng với kỹ sư.' },
      { title: 'Phạm vi minh bạch', body: 'Mốc công việc cố định, ước tính rõ ràng trước khi bắt đầu.' },
      { title: 'Quyền sở hữu', body: 'Tenant, code và dữ liệu là của bạn. Mọi thứ đều được bàn giao.' },
      { title: 'Song ngữ', body: 'Làm việc thoải mái bằng tiếng Anh và tiếng Việt.' },
    ],
  },
  contact: {
    eyebrow: 'Liên hệ',
    title: 'Kể cho chúng tôi về dữ liệu của bạn',
    lead: 'Chia sẻ vài dòng về tình hình hiện tại. Chúng tôi phản hồi trong vòng một ngày làm việc.',
    name: 'Họ tên',
    email: 'Email công việc',
    company: 'Công ty',
    message: 'Bạn muốn cải thiện điều gì?',
    submit: 'Gửi tin nhắn',
    alt: 'Muốn gửi email trực tiếp?',
    note: 'Form sẽ mở ứng dụng email với nội dung đã soạn sẵn.',
  },
  cta: {
    title: 'Cho chúng tôi biết báo cáo nào cần làm trước',
    body: 'Buổi gọi 30 phút miễn phí. Chúng tôi xem nguồn dữ liệu và báo cáo hiện có, rồi đề xuất mốc đầu tiên.',
    button: 'Đặt lịch gọi miễn phí',
  },
  faq: {
    title: 'Câu hỏi trước buổi gọi đầu tiên',
    items: [
      { q: 'Để bắt đầu, chúng tôi cần chuẩn bị gì?', a: 'Quyền đọc các nguồn dữ liệu, một người nắm rõ số liệu, và các báo cáo hoặc file Excel đang dùng.' },
      { q: 'Có bắt buộc dùng Microsoft Fabric không?', a: 'Không. Nhiều dự án chạy trên Power BI với Azure SQL hoặc SQL Server. Chúng tôi đề xuất Fabric khi khối lượng dữ liệu hoặc số đội ngũ đủ lớn.' },
      { q: 'Dự án được báo giá thế nào?', a: 'Giá cố định theo từng mốc, thống nhất sau buổi gọi đầu tiên và một lần xem nhanh nguồn dữ liệu.' },
      { q: 'Ai sở hữu kết quả?', a: 'Bạn. Mọi thứ chạy trong tenant Microsoft của bạn; code, model và tài liệu đều được bàn giao.' },
      { q: 'Các bạn làm việc bằng ngôn ngữ nào?', a: 'Tiếng Anh và tiếng Việt, trong họp, tài liệu và cả trong báo cáo.' },
    ],
  },
  timeline: { title: 'Kế hoạch mẫu', weeks: 'Tuần', rows: ['Khảo sát', 'Thiết kế', 'Xây dựng: báo cáo đầu tiên', 'Xây dựng: model và pipeline', 'Bàn giao'] },
  footer: { tagline: 'Data engineering & BI trên Microsoft stack.', rights: 'Bảo lưu mọi quyền.' },
  notFound: { title: 'Không tìm thấy trang', body: 'Trang bạn tìm không tồn tại hoặc đã được di chuyển.', home: 'Về trang chủ' },
};

export const dict: Record<Lang, Dict> = { en, vi };
export const serviceKeys: ServiceKey[] = ['powerbi', 'fabric', 'etl', 'apps'];
export const stack = ['Power BI', 'Microsoft Fabric', 'Azure Data Factory', 'SQL Server', 'Python'];
