import { computed, ref, watch } from 'vue';

export type Locale = 'uz' | 'en';

const en = {
  nav: { features: 'Features', ai: 'AI access', install: 'Install', faq: 'FAQ' },
  hero: {
    badge: 'Free and open source · Windows',
    title: 'A fast MySQL client that respects your data',
    lead: 'MySQL Lens is a lightweight desktop client for MySQL and MariaDB: an editable data grid, foreign key navigation, an ER diagram, safe transactions, and AI assistants that ask before they change anything.',
    download: 'Download for Windows',
    downloadVersion: 'Download {v} for Windows',
    size: '4 MB installer · updates itself',
    orInstall: 'or install from PowerShell:',
    github: 'Source on GitHub',
  },
  stats: [
    { value: '4 MB', label: 'installer' },
    { value: 'Rust', label: 'native core' },
    { value: '∞', label: 'connections' },
    { value: 'MIT', label: 'license' },
  ],
  features: {
    title: 'Everything you do every day, faster',
    lead: 'Built for developers and DBAs who live in their databases.',
    items: [
      { icon: 'table', title: 'Editable data grid', text: 'Edit cells like a spreadsheet, add and delete rows, paste from Excel. Every change is shown as SQL before it is saved in one transaction.' },
      { icon: 'link', title: 'Foreign key navigation', text: 'Ctrl+click a foreign key to open the row it points at. The row panel lists every table that points back, with counts.' },
      { icon: 'network', title: 'ER diagram', text: 'See tables, columns and relations of a database at a glance. Drag, zoom, and click a table to highlight its links.' },
      { icon: 'git', title: 'Manual commit mode', text: 'Run statements in one transaction and press Commit or Rollback when you are sure. The toolbar shows what is not committed yet.' },
      { icon: 'code', title: 'Smart SQL editor', text: 'Autocomplete for tables and columns, one-key formatting, saved queries, and a searchable history of everything you ran.' },
      { icon: 'braces', title: 'JSON and BLOB editor', text: 'JSON is formatted and validated; images stored in BLOBs are previewed; anything else is shown as hex. Save to and load from files.' },
      { icon: 'arrows', title: 'Import and export', text: 'CSV, Excel, JSON and SQL dumps, with progress for big tables. Back up a whole database in a few clicks.' },
      { icon: 'shield', title: 'Production safety', text: 'Tag a connection red and every write asks for confirmation. UPDATE or DELETE without WHERE, DROP and TRUNCATE always ask.' },
      { icon: 'lock', title: 'SSH, SSL and keychain', text: 'Connect through SSH tunnels with keys or passwords. Passwords stay in the Windows Credential Manager, never in plain files.' },
    ],
  },
  shots: {
    table: 'Data grid with foreign key links and the row panel',
    er: 'ER diagram of a database',
    query: 'SQL editor in manual commit mode',
  },
  ai: {
    eyebrow: 'New in 0.8',
    title: 'Let AI work with your databases, on your terms',
    lead: 'MySQL Lens has a built-in MCP server. Claude Code, Cursor, VS Code or Claude Desktop can use the connections you allow, and every change waits for your approval.',
    points: [
      { title: 'You choose what AI sees', text: 'Each connection is Off, Read only, or Read & write. Production connections start as off.' },
      { title: 'Reads cannot change data', text: 'Read queries run in a read-only transaction, so MySQL itself refuses any write. Results are limited in rows and time.' },
      { title: 'Every write needs your OK', text: 'MySQL Lens comes to the front and shows the exact SQL. Nothing runs until you press Allow.' },
      { title: 'Nothing is hidden', text: 'Every AI request is in the query history, marked with the assistant’s name.' },
    ],
    setup: 'Connect Claude Code in one command:',
    approveAlt: 'MySQL Lens asking for approval before an AI change',
    settingsAlt: 'AI access settings in MySQL Lens',
  },
  install: {
    title: 'Install in a minute',
    lead: 'No administrator rights needed. After installation the app updates itself.',
    ps: 'PowerShell',
    cmd: 'Command Prompt (cmd)',
    manual: 'Or download the installer',
    manualText: 'Run the setup file from GitHub Releases.',
    smartscreen: 'The installer is not code-signed yet, so Windows may show a SmartScreen warning: click “More info”, then “Run anyway”.',
    winget: 'Coming soon: winget install Azizdevfull.MySQLLens',
    extension: 'Prefer VS Code? MySQL Lens is also an extension.',
    extensionLink: 'Get the VS Code extension',
    copy: 'Copy',
    copied: 'Copied',
  },
  faq: {
    title: 'Questions',
    items: [
      { q: 'Is it really free?', a: 'Yes. MySQL Lens is open source under the MIT license, with no paid tier and no limits on connections.' },
      { q: 'Which databases does it support?', a: 'MySQL 5.7, 8.x and 9.x, and MariaDB, on your computer, on servers, or behind an SSH bastion.' },
      { q: 'Does it send my data anywhere?', a: 'No. It connects only to your databases and to GitHub to check for updates. There is no telemetry.' },
      { q: 'Can the AI see all my databases?', a: 'No. AI access is off until you turn it on, and then only the connections you choose are visible. Every change needs your approval.' },
      { q: 'Is there a version for macOS or Linux?', a: 'The desktop app is for Windows. On other systems you can use the VS Code extension.' },
    ],
  },
  footer: { made: 'Made in Uzbekistan by', telegram: 'Telegram channel', issues: 'Report an issue', license: 'MIT license' },
};

type Messages = typeof en;

const uz: Messages = {
  nav: { features: 'Imkoniyatlar', ai: 'AI bilan ishlash', install: 'Oʻrnatish', faq: 'Savollar' },
  hero: {
    badge: 'Bepul va ochiq kodli · Windows',
    title: 'Maʼlumotlaringizni asraydigan tezkor MySQL klient',
    lead: 'MySQL Lens — MySQL va MariaDB uchun yengil desktop klient: tahrirlanadigan jadval, foreign key boʻylab yurish, ER diagramma, xavfsiz tranzaksiyalar va biror narsani oʻzgartirishdan oldin ruxsat soʻraydigan AI yordamchilar.',
    download: 'Windows uchun yuklab olish',
    downloadVersion: '{v} versiyani yuklab olish',
    size: '4 MB · oʻzini oʻzi yangilaydi',
    orInstall: 'yoki PowerShell orqali oʻrnating:',
    github: 'GitHubʼdagi kodi',
  },
  stats: [
    { value: '4 MB', label: 'oʻrnatuvchi' },
    { value: 'Rust', label: 'tezkor yadro' },
    { value: '∞', label: 'ulanishlar' },
    { value: 'MIT', label: 'litsenziya' },
  ],
  features: {
    title: 'Har kungi ishingiz — tezroq',
    lead: 'Bazalar bilan kun boʻyi ishlaydigan dasturchilar va DBAʼlar uchun.',
    items: [
      { icon: 'table', title: 'Tahrirlanadigan jadval', text: 'Kataklarni Exceldagidek tahrirlang, qator qoʻshing va oʻchiring, Exceldan nusxa qoʻying. Har bir oʻzgarish saqlashdan oldin SQL koʻrinishida koʻrsatiladi va bitta tranzaksiyada saqlanadi.' },
      { icon: 'link', title: 'Foreign key boʻylab yurish', text: 'Foreign key qiymatini Ctrl+bosish bogʻlangan qatorni ochadi. Qator panelida shu qatorga havola qilgan barcha jadvallar soni bilan koʻrinadi.' },
      { icon: 'network', title: 'ER diagramma', text: 'Bazaning jadvallari, ustunlari va bogʻlanishlarini bir qarashda koʻring. Suring, kattalashtiring, jadvalni bosib bogʻlanishlarini ajrating.' },
      { icon: 'git', title: 'Qoʻlda commit rejimi', text: 'Soʻrovlarni bitta tranzaksiyada bajaring va ishonch hosil qilgach Commit yoki Rollback bosing. Tugmalar panelida nimalar commit qilinmagani koʻrinib turadi.' },
      { icon: 'code', title: 'Aqlli SQL muharrir', text: 'Jadval va ustunlar uchun avtomatik toʻldirish, bir tugmada formatlash, saqlangan soʻrovlar va bajarilgan hamma narsaning qidiriladigan tarixi.' },
      { icon: 'braces', title: 'JSON va BLOB muharriri', text: 'JSON formatlanadi va tekshiriladi, BLOBdagi rasmlar koʻrsatiladi, qolgani hex koʻrinishida chiqadi. Faylga saqlash va fayldan yuklash mumkin.' },
      { icon: 'arrows', title: 'Import va eksport', text: 'CSV, Excel, JSON va SQL dump, katta jadvallar uchun jarayon koʻrsatkichi bilan. Butun bazani bir necha bosishda zaxiralang.' },
      { icon: 'shield', title: 'Production himoyasi', text: 'Ulanishni qizil deb belgilang — har bir yozish tasdiq soʻraydi. WHEREʼsiz UPDATE yoki DELETE, DROP va TRUNCATE har doim soʻraydi.' },
      { icon: 'lock', title: 'SSH, SSL va xavfsiz parollar', text: 'SSH tunnel orqali kalit yoki parol bilan ulaning. Parollar Windows Credential Managerʼda saqlanadi, oddiy faylda emas.' },
    ],
  },
  shots: {
    table: 'Foreign key havolalari va qator paneli bilan jadval',
    er: 'Bazaning ER diagrammasi',
    query: 'Qoʻlda commit rejimidagi SQL muharrir',
  },
  ai: {
    eyebrow: '0.8 versiyada yangi',
    title: 'AI bazalaringiz bilan ishlasin — sizning shartlaringiz bilan',
    lead: 'MySQL Lens ichida MCP server bor. Claude Code, Cursor, VS Code yoki Claude Desktop siz ruxsat bergan ulanishlardan foydalanadi, har bir oʻzgarish esa sizning tasdiqingizni kutadi.',
    points: [
      { title: 'AI nimani koʻrishini siz tanlaysiz', text: 'Har bir ulanish uchun: yopiq, faqat oʻqish yoki oʻqish va yozish. Production ulanishlar boshida yopiq turadi.' },
      { title: 'Oʻqish maʼlumotni oʻzgartira olmaydi', text: 'Oʻqish soʻrovlari read-only tranzaksiyada bajariladi — MySQLʼning oʻzi har qanday yozishni rad etadi. Natijalar qator va vaqt boʻyicha cheklangan.' },
      { title: 'Har bir yozish uchun sizning ruxsatingiz', text: 'MySQL Lens oldinga chiqadi va aniq SQLʼni koʻrsatadi. Siz «Allow» bosmaguningizcha hech narsa bajarilmaydi.' },
      { title: 'Hech narsa yashirin emas', text: 'AIʼning har bir soʻrovi soʻrovlar tarixida yordamchi nomi bilan qoladi.' },
    ],
    setup: 'Claude Codeʼni bitta buyruq bilan ulang:',
    approveAlt: 'AI oʻzgarishidan oldin MySQL Lens ruxsat soʻramoqda',
    settingsAlt: 'MySQL Lensʼdagi AI ruxsatlari sozlamalari',
  },
  install: {
    title: 'Bir daqiqada oʻrnating',
    lead: 'Administrator huquqi kerak emas. Oʻrnatilgach, ilova oʻzini oʻzi yangilaydi.',
    ps: 'PowerShell',
    cmd: 'Buyruqlar qatori (cmd)',
    manual: 'Yoki oʻrnatuvchini yuklab oling',
    manualText: 'GitHub Releases sahifasidagi setup faylini ishga tushiring.',
    smartscreen: 'Oʻrnatuvchi hali raqamli imzolanmagan, shuning uchun Windows SmartScreen ogohlantirishi chiqishi mumkin: «More info», keyin «Run anyway» ni bosing.',
    winget: 'Tez orada: winget install Azizdevfull.MySQLLens',
    extension: 'VS Code yoqadimi? MySQL Lens kengaytma sifatida ham bor.',
    extensionLink: 'VS Code kengaytmasini olish',
    copy: 'Nusxalash',
    copied: 'Nusxalandi',
  },
  faq: {
    title: 'Savollar',
    items: [
      { q: 'Haqiqatan bepulmi?', a: 'Ha. MySQL Lens MIT litsenziyasi ostidagi ochiq kodli dastur: pullik versiyasi yoʻq, ulanishlar soni cheklanmagan.' },
      { q: 'Qaysi bazalarni qoʻllab-quvvatlaydi?', a: 'MySQL 5.7, 8.x va 9.x hamda MariaDB — kompyuteringizda, serverda yoki SSH bastion ortida.' },
      { q: 'Maʼlumotlarimni biror joyga yuboradimi?', a: 'Yoʻq. U faqat sizning bazalaringizga va yangilanishni tekshirish uchun GitHubʼga ulanadi. Hech qanday telemetriya yoʻq.' },
      { q: 'AI hamma bazalarimni koʻradimi?', a: 'Yoʻq. Siz yoqmaguningizcha AI uchun kirish yopiq, yoqilganda esa faqat siz tanlagan ulanishlar koʻrinadi. Har bir oʻzgarish sizning tasdiqingizni talab qiladi.' },
      { q: 'macOS yoki Linux uchun versiyasi bormi?', a: 'Desktop ilova Windows uchun. Boshqa tizimlarda VS Code kengaytmasidan foydalanishingiz mumkin.' },
    ],
  },
  footer: { made: 'Oʻzbekistonda yaratildi:', telegram: 'Telegram kanal', issues: 'Muammo haqida xabar berish', license: 'MIT litsenziya' },
};

const messages: Record<Locale, Messages> = { en, uz };

function initial(): Locale {
  try {
    const saved = localStorage.getItem('locale');
    if (saved === 'uz' || saved === 'en') return saved;
  } catch {
    // storage blocked: fall through to the browser language
  }
  return /^(uz|ru)\b/i.test(navigator.language) ? 'uz' : 'en';
}

export const locale = ref<Locale>(initial());
export const t = computed(() => messages[locale.value]);

watch(
  locale,
  (l) => {
    document.documentElement.lang = l;
    try {
      localStorage.setItem('locale', l);
    } catch {
      // not saved: the choice lasts for this visit
    }
  },
  { immediate: true },
);
