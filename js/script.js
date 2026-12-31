document.documentElement.classList.add("js-ready");
const PROFILE = {
  name: "HLDLNQ-SEC",
  roleRu: "Студент факультета информационной безопасности · Junior / Internship",
  roleEn: "Information Security Student · Junior / Internship",
  summaryRu: "Студент БГУИР. Изучаю компьютерные сети, Linux и информационную безопасность; проверяю знания на практике и в собственных проектах.",
  summaryEn: "BSUIR Information Security student. I study computer networks, Linux, and security, then test what I learn through practical work and personal projects.",
  university: "Белорусский государственный университет информатики и радиоэлектроники",
  facultyRu: "Факультет информационной безопасности",
  facultyEn: "Faculty of Information Security",
  studyPeriod: "2025—2028",
  gpa: "8.75",
  locationRu: "Минск, Беларусь",
  locationEn: "Minsk, Belarus",
  languages: "RU · EN · FR",
  languageLevelsRu: "Родной · A2–B1 · B1–B2",
  languageLevelsEn: "Native · A2–B1 · B1–B2",
  scholarshipRu: "Стипендиат",
  scholarshipEn: "Scholarship recipient",
  email: "y.rimashevski.work@gmail.com",
  github: "https://github.com/hldlnq-sec",
  linkedin: "",
  telegram: "https://t.me/hldlnq",
  instagram: "https://www.instagram.com/hldlnq",
};

const translations = {
  ru: {
    skip: "Перейти к содержанию", navAbout: "Обо мне", navExperience: "Образование", navExpertise: "Навыки", navProjects: "Проекты", navPlayground: "Резюме", navContact: "Контакты", headerCta: "Связаться",
    heroEyebrow: "ИНФОРМАЦИОННАЯ БЕЗОПАСНОСТЬ / ПОРТФОЛИО", heroTitleA: "Изучаю системы.", heroTitleB: "Ищу слабые места", heroTitleC: "и разбираю защиту.", heroLead: "Студент факультета информационной безопасности БГУИР. Работаю с сетями, Linux и CTF-задачами, а новые знания проверяю на практике.", heroProjects: "Смотреть проекты", heroContact: "Обсудить возможность", metaFocus: "ФОКУС", metaStatus: "СТАТУС", metaOpen: "Открыт к стажировке", codeStatus: "ПРОФИЛЬ АКТИВЕН", heroScroll: "ЛИСТАЙТЕ, ЧТОБЫ ИЗУЧИТЬ ПРОФИЛЬ",
    aboutIndex: "ПРОФИЛЬ", aboutKicker: "НЕМНОГО ОБО МНЕ", aboutTitle: "Сначала понять, <span class=\"text-accent\">как всё устроено.</span>", aboutP1: "Я учусь на факультете информационной безопасности БГУИР. В первую очередь меня интересуют компьютерные сети, операционные системы и то, как на практике работают механизмы защиты.", aboutP2: "Проверяю теорию в собственной виртуальной лаборатории, сетевых упражнениях и CTF-задачах. В работе использую Linux, Windows, VirtualBox и Cisco Packet Tracer.", aboutP3: "Ищу стажировку или junior-позицию, где смогу работать с техническими задачами, учиться у команды и постепенно расширять практический опыт.", statGpa: "СРЕДНИЙ БАЛЛ", statScholarship: "Стипендиат", statStudy: "ОБУЧЕНИЕ", statLanguages: "ЯЗЫКИ", statLanguageLevels: "Родной · A2–B1 · B1–B2",
    universityIndex: "УНИВЕРСИТЕТ", universityKicker: "МОЯ ОБРАЗОВАТЕЛЬНАЯ СРЕДА", universityTitle: "БГУИР — место, где <span class=\"text-accent\">формируется моя техническая база.</span>", universityText: "Я учусь на факультете информационной безопасности Белорусского государственного университета информатики и радиоэлектроники. Учебная программа помогает выстраивать фундамент в сетях, операционных системах, программировании и принципах информационной безопасности, а самостоятельная практика позволяет закреплять эти знания в лабораторных проектах.", universityFactLocation: "ГОРОД", universityFactFaculty: "ФАКУЛЬТЕТ", universityFactFacultyValue: "Информационной безопасности", universityFactPeriod: "ПЕРИОД ОБУЧЕНИЯ", universityOfficial: "Официальный сайт университета", universityPhotoMain: "Главный корпус · Минск", universityPhotoAerial: "Корпус № 5 · вид с высоты", universityPhotoBuilding: "Учебный корпус № 6", universityPhotoNote: "Фотография учебного корпуса № 5 представлена для визуального контекста. Автор и условия лицензирования указаны под изображением.", universityAltMain: "Главный корпус Белорусского государственного университета информатики и радиоэлектроники", universityAltAerial: "Учебный корпус № 5 БГУИР, вид с высоты", universityAltBuilding: "Учебный корпус № 6 БГУИР", universityGalleryLabel: "Фотографии Белорусского государственного университета информатики и радиоэлектроники", terminalWindowLabel: "Интерактивный терминал с командами профиля",
    terminalStep1Title: "Выберите команду", terminalStep1Text: "Нажмите на одну из подсказок ниже или откройте справочник команд.", terminalStep2Title: "Посмотрите результат", terminalStep2Text: "Ответ появится в окне терминала. Можно вводить команды вручную и нажимать Enter.", terminalStep3Title: "Продолжайте исследовать", terminalStep3Text: "Команды не зависят друг от друга. Для очистки истории используйте clear.", terminalLocalDemo: "ЛОКАЛЬНАЯ ДЕМО-СЕССИЯ", terminalSafetyNote: "Безопасная демонстрация: команды показывают только информацию портфолио и не запускают системные процессы.", terminalCommandsKicker: "СПРАВОЧНИК", terminalCommandsTitle: "Команды, которые можно попробовать", terminalCommandsText: "Нажмите на карточку — команда выполнится автоматически. Или введите её самостоятельно в строке терминала.", terminalCmdHelp: "Показать полный список команд и краткую справку.", terminalCmdWhoami: "Кратко представить профиль, обучение и карьерный фокус.", terminalCmdSkills: "Посмотреть технические навыки и инструменты.", terminalCmdNetwork: "Узнать, с какими сетевыми технологиями я работаю.", terminalCmdProjects: "Получить список проектов и перейти к их описанию.", terminalCmdEducation: "Посмотреть образование, GPA и курсы.", terminalCmdContact: "Узнать о доступных способах связи.", terminalCmdClear: "Очистить историю вывода и начать заново.",

    expertiseIndex: "КОМПЕТЕНЦИИ", expertiseKicker: "ЧТО Я ИЗУЧАЮ", expertiseTitle: "Техническая база<br>и <span class=\"text-accent\">направления развития.</span>", expertiseLead: "Мои текущие знания и учебная практика. Уровень навыков — начальный; список отражает технологии, с которыми я знакомлюсь и работаю в учебной среде.", skillNetwork: "Основы сетевой архитектуры и взаимодействия устройств. OSI, TCP/IP, IPv4/IPv6, DNS, DHCP, HTTP/HTTPS, базовая настройка и проверка соединений.", skillCyber: "Основы информационной безопасности, знакомство с анализом уязвимостей, моделями безопасности, цифровыми подписями и базовыми концепциями реагирования на инциденты.", skillLinux: "Работа с командной строкой Linux и Windows, основы администрирования и изучение системной информации и событий безопасности Windows.", skillPentest: "Знакомство с методами контролируемого тестирования в собственной лаборатории, анализом поведения уязвимых систем и вводными CTF-заданиями.", toolkitLabel: "ИНСТРУМЕНТЫ И ТЕХНОЛОГИИ",
    terminalIndex: "ИНТЕРАКТИВ", terminalKicker: "ПОПРОБУЙТЕ КОМАНДЫ", terminalTitle: "Загляните в мой <span class=\"text-accent\">терминал.</span>", terminalText: "Это интерактивная версия моего профиля. Через короткие команды можно посмотреть направления обучения, проекты, инструменты и контакты, не переходя по всей странице.", terminalHintLabel: "БЫСТРЫЙ СТАРТ:", terminalWelcome: "Локальная демонстрационная консоль профиля. Начните с help, чтобы увидеть все доступные команды.", terminalPlaceholder: "например, skills или projects...", terminalKeyboardHelp: "ENTER — выполнить команду · ↑ / ↓ — история команд · clear — очистить консоль",
    projectWindowLabel: "Просмотр выбранного репозитория", projectPrevLabel: "Предыдущий репозиторий", projectNextLabel: "Следующий репозиторий", projectsIndex: "ПРОЕКТЫ", projectsKicker: "ПУБЛИЧНЫЙ КОД", projectsTitle: "Проекты, которые<br><span class=\"text-accent\">можно проверить.</span>", projectsLead: "Публичные репозитории с исходным кодом и README. Репозиторий самого портфолио в список не входит.", 
    educationIndex: "ОБРАЗОВАНИЕ", educationKicker: "ОБУЧЕНИЕ И СЕРТИФИКАТЫ", educationTitle: "Фундамент для <span class=\"text-accent\">дальнейшего роста.</span>", university: "Белорусский государственный университет информатики и радиоэлектроники", faculty: "Факультет информационной безопасности · Бакалавриат", scholarship: "Стипендиат", courseworkLabel: "ПРОФИЛЬНЫЕ ДИСЦИПЛИНЫ", course1: "Информационная безопасность", course2: "Компьютерные сети", course3: "Программирование и алгоритмы", course4: "Операционные системы", course5: "Цифровые подписи", course6: "Модели безопасности", certTitle: "Курсы и сертификаты", certNote: "Также самостоятельно изучал вводные материалы по OSINT (без сертификата).",
    resumeKicker: "РЕЗЮМЕ", resumeSectionKicker: "ЧЕТЫРЕ ВЕРСИИ", resumeTitle: "Выберите <span class=\"text-accent\">свой фокус.</span>", resumeText: "Четыре версии резюме с разными профессиональными акцентами. Выберите ту, которая лучше подходит под интересующую позицию.", resumeAvailability: "Документы доступны в формате PDF.", resumeLoading: "Загружаю доступные версии резюме…", resumeOpen: "ОТКРЫТЬ PDF", resumeDownload: "СКАЧАТЬ PDF", resumeFallback: "Не удалось загрузить список документов. Откройте папку резюме на GitHub.", resumeFileLabel: "РЕЗЮМЕ / PDF",
    contactIndex: "КОНТАКТЫ", contactKicker: "НА СВЯЗИ", contactTitle: "Давайте обсудим <span class=\"text-accent\">возможности.</span>", contactText: "Открыт к стажировкам, Junior-возможностям и профессиональному общению в сфере информационной безопасности. Напишите мне через удобный канал или посмотрите мои проекты в профессиональных профилях.", contactGithubMeta: "КОД И ПРОЕКТЫ", contactLinkedinMeta: "ПРОФЕССИОНАЛЬНЫЕ КОНТАКТЫ", contactTelegramMeta: "БЫСТРАЯ СВЯЗЬ", contactInstagramMeta: "ЛИЧНЫЙ ПРОФИЛЬ", contactEmailMeta: "ЭЛЕКТРОННАЯ ПОЧТА", contactSetupNote: "Ссылки на профили появятся после заполнения контактных данных в файле js/script.js перед публикацией.", contactChannelsLabel: "Контактные каналы", contactSelectedLabel: "Выбранный контактный канал", footerTagline: "Постоянное обучение. Осознанная практика. Ответственный подход к безопасности.", backTop: "НАВЕРХ ↑", footerRights: "Все права защищены.", footerLocation: "ПОРТФОЛИО ПО ИНФОРМАЦИОННОЙ БЕЗОПАСНОСТИ",
    terminalCmdMission: "Перейти к учебному сценарию реагирования.",
    terminalUnknown: "Команда не найдена. Введите help, чтобы посмотреть доступные команды.",
  },
  en: {
    skip: "Skip to content", navAbout: "About", navExperience: "Education", navExpertise: "Skills", navProjects: "Projects", navPlayground: "Resume", navContact: "Contact", headerCta: "Contact me",
    heroEyebrow: "INFORMATION SECURITY / PORTFOLIO", heroTitleA: "I study systems.", heroTitleB: "Look for weak points", heroTitleC: "and understand defense.", heroLead: "Information Security student at BSUIR. I work with networks, Linux, and CTF challenges, using practical work to test what I learn.", heroProjects: "Explore projects", heroContact: "Discuss an opportunity", metaFocus: "FOCUS", metaStatus: "STATUS", metaOpen: "Open to internships", codeStatus: "PROFILE ACTIVE", heroScroll: "SCROLL TO EXPLORE THE PROFILE",
    aboutIndex: "PROFILE", aboutKicker: "A LITTLE ABOUT ME", aboutTitle: "Understand the system <span class=\"text-accent\">before securing it.</span>", aboutP1: "I study Information Security at BSUIR. My main interests are computer networks, operating systems, and how security controls work in practice.", aboutP2: "I test what I learn in a virtual lab, networking exercises, and CTF challenges. My current toolkit includes Linux, Windows, VirtualBox, and Cisco Packet Tracer.", aboutP3: "I am looking for an internship or junior role where I can work on technical tasks, learn from the team, and build practical experience.", statGpa: "GRADE POINT AVERAGE", statScholarship: "Scholarship recipient", statStudy: "EDUCATION", statLanguages: "LANGUAGES", statLanguageLevels: "Native · A2–B1 · B1–B2",
    universityIndex: "UNIVERSITY", universityKicker: "MY ACADEMIC ENVIRONMENT", universityTitle: "BSUIR is where <span class=\"text-accent\">I am building my technical foundation.</span>", universityText: "I study at the Faculty of Information Security at the Belarusian State University of Informatics and Radioelectronics. The programme helps me build a foundation in networking, operating systems, programming, and information-security principles, while independent practice lets me reinforce this knowledge through lab projects.", universityFactLocation: "LOCATION", universityFactFaculty: "FACULTY", universityFactFacultyValue: "Information Security", universityFactPeriod: "STUDY PERIOD", universityOfficial: "University official website", universityPhotoMain: "Main building · Minsk", universityPhotoAerial: "Academic building No. 5 · aerial view", universityPhotoBuilding: "Academic building No. 6", universityPhotoNote: "The photograph of academic building No. 5 is included for visual context. Photographer credit and license details are provided below the image.", universityAltMain: "Main building of the Belarusian State University of Informatics and Radioelectronics", universityAltAerial: "BSUIR academic building No. 5, aerial view", universityAltBuilding: "BSUIR academic building No. 6", universityGalleryLabel: "Photographs of the Belarusian State University of Informatics and Radioelectronics", terminalWindowLabel: "Interactive portfolio command terminal",
    terminalStep1Title: "Choose a command", terminalStep1Text: "Click one of the shortcuts or choose a command from the reference below.", terminalStep2Title: "Read the output", terminalStep2Text: "The result appears in the terminal window. You can also type a command and press Enter.", terminalStep3Title: "Explore further", terminalStep3Text: "Commands are independent. Use clear to remove the output and start again.", terminalLocalDemo: "LOCAL DEMO SESSION", terminalSafetyNote: "Safe demo: commands only display portfolio information and do not run system processes.", terminalCommandsKicker: "REFERENCE", terminalCommandsTitle: "Commands to try", terminalCommandsText: "Click a card to run its command, or type it yourself in the terminal input.", terminalCmdHelp: "Show the full command list and a short help message.", terminalCmdWhoami: "See a short profile summary, study details, and career focus.", terminalCmdSkills: "Review technical foundations and tools.", terminalCmdNetwork: "See the networking technologies I study and practise.", terminalCmdProjects: "List my projects and find their descriptions on the page.", terminalCmdEducation: "Review education, GPA, and completed courses.", terminalCmdContact: "See the available ways to contact me.", terminalCmdClear: "Clear the terminal output and start over.",

    expertiseIndex: "EXPERTISE", expertiseKicker: "AREAS I STUDY", expertiseTitle: "Technical foundations<br>and <span class=\"text-accent\">areas of development.</span>", expertiseLead: "My current knowledge and hands-on learning. These are foundational skills; the list reflects technologies I have studied and used in an academic or lab environment.", skillNetwork: "Networking architecture and device communication fundamentals. OSI, TCP/IP, IPv4/IPv6, DNS, DHCP, HTTP/HTTPS, basic configuration, and connectivity testing.", skillCyber: "Information security fundamentals, introduction to vulnerability analysis, security models, digital signatures, and basic incident response concepts.", skillLinux: "Linux and Windows command-line use, basic administration concepts, and an introduction to Windows system information and security events.", skillPentest: "An introduction to controlled testing in a personal lab, observing vulnerable systems, and working through introductory CTF exercises.", toolkitLabel: "TOOLS & TECHNOLOGIES",
    terminalIndex: "INTERACTIVE", terminalKicker: "TRY A FEW COMMANDS", terminalTitle: "Take a look at my <span class=\"text-accent\">terminal.</span>", terminalText: "An interactive version of my profile. Explore my learning areas, projects, tools, and contact details through short terminal commands instead of browsing the whole page.", terminalHintLabel: "QUICK START:", terminalWelcome: "Local profile demo console. Start with help to see all available commands.", terminalPlaceholder: "e.g. skills or projects...", terminalKeyboardHelp: "ENTER — run command · ↑ / ↓ — command history · clear — reset the console",
    projectWindowLabel: "Selected repository preview", projectPrevLabel: "Previous repository", projectNextLabel: "Next repository", projectsIndex: "PROJECTS", projectsKicker: "PUBLIC SOURCE", projectsTitle: "Projects you can<br><span class=\"text-accent\">inspect yourself.</span>", projectsLead: "Public repositories with source code and README files. The portfolio repository is excluded from this list.", 
    educationIndex: "EDUCATION", educationKicker: "STUDY & CERTIFICATIONS", educationTitle: "A foundation for <span class=\"text-accent\">continued growth.</span>", university: "Belarusian State University of Informatics and Radioelectronics", faculty: "Faculty of Information Security · Bachelor's degree", scholarship: "Scholarship recipient", courseworkLabel: "RELEVANT COURSEWORK", course1: "Information Security", course2: "Computer Networks", course3: "Programming & Algorithms", course4: "Operating Systems", course5: "Digital Signatures", course6: "Security Models", certTitle: "Courses & certifications", certNote: "Also completed self-directed introductory OSINT study (no certificate).",
    resumeKicker: "RESUME", resumeSectionKicker: "FOUR VERSIONS", resumeTitle: "Choose <span class=\"text-accent\">your focus.</span>", resumeText: "Four resume versions with different professional emphasis. Choose the one that best matches the role you are applying for.", resumeAvailability: "Documents are available as PDF files.", resumeLoading: "Loading available resume versions…", resumeOpen: "OPEN PDF", resumeDownload: "DOWNLOAD PDF", resumeFallback: "The document list could not be loaded. Open the resume folder on GitHub.", resumeFileLabel: "RESUME / PDF",
    contactIndex: "CONTACT", contactKicker: "LET'S CONNECT", contactTitle: "Let's discuss <span class=\"text-accent\">opportunities.</span>", contactText: "I am open to internships, junior-level opportunities, and professional conversations in information security. Reach out through a channel that works for you, or explore my professional profiles and projects.", contactGithubMeta: "CODE & PROJECTS", contactLinkedinMeta: "PROFESSIONAL NETWORK", contactTelegramMeta: "DIRECT MESSAGES", contactInstagramMeta: "PERSONAL PROFILE", contactEmailMeta: "EMAIL", contactSetupNote: "Your profile links will appear here after you add your contact details in js/script.js before publishing.", contactChannelsLabel: "Contact channels", contactSelectedLabel: "Selected contact channel", footerTagline: "Continuous learning. Deliberate practice. A responsible approach to security.", backTop: "BACK TO TOP ↑", footerRights: "All rights reserved.", footerLocation: "INFORMATION SECURITY PORTFOLIO",
    terminalCmdMission: "Jump to the incident-response learning scenario.",
    terminalUnknown: "Command not found. Type help to see the available commands.",
  }
};

let currentLanguage = "ru";
const languageToggle = document.querySelector(".language-toggle");
const themeToggle = document.querySelector(".theme-toggle");
function applyTheme(theme) {
  const selected = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = selected;
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(selected === "dark"));
    themeToggle.setAttribute("aria-label", currentLanguage === "ru" ? (selected === "dark" ? "Включить светлую тему" : "Включить тёмную тему") : (selected === "dark" ? "Switch to light theme" : "Switch to dark theme"));
    const symbol = themeToggle.querySelector("[data-theme-symbol]");
    if (symbol) symbol.textContent = selected === "dark" ? "☀" : "☾";
  }
  try { localStorage.setItem("hldlnq-theme", selected); } catch {}
}
try { applyTheme(localStorage.getItem("hldlnq-theme") || "light"); } catch { applyTheme("light"); }
themeToggle?.addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
let navIndicator = primaryNav?.querySelector(".nav-indicator") || null;
let activeNavLink = primaryNav?.querySelector('a[href^="#"]') || null;

function positionNavIndicator(link) {
  if (!primaryNav || !navIndicator || !link || window.innerWidth <= 860) return;
  const navRect = primaryNav.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  navIndicator.style.width = `${linkRect.width}px`;
  navIndicator.style.height = `${linkRect.height}px`;
  navIndicator.style.transform = `translate3d(${linkRect.left - navRect.left}px, ${linkRect.top - navRect.top}px, 0)`;
  navIndicator.classList.add("is-positioned");
}

function setActiveNav(link) {
  if (!link) return;
  activeNavLink = link;
  primaryNav?.querySelectorAll('a[href^="#"]').forEach((item) => {
    const active = item === link;
    item.classList.toggle("is-active", active);
    if (active) item.setAttribute("aria-current", "location");
    else item.removeAttribute("aria-current");
  });
  positionNavIndicator(link);
}

if (primaryNav) {
  primaryNav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => setActiveNav(link));
  });
  requestAnimationFrame(() => setActiveNav(activeNavLink));
  window.addEventListener("resize", () => requestAnimationFrame(() => positionNavIndicator(activeNavLink)));
  document.documentElement.addEventListener("langchange", () => requestAnimationFrame(() => positionNavIndicator(activeNavLink)));
}

const profileValues = () => ({
  name: PROFILE.name,
  role: currentLanguage === "ru" ? PROFILE.roleRu : PROFILE.roleEn,
  summary: currentLanguage === "ru" ? PROFILE.summaryRu : PROFILE.summaryEn,
  university: PROFILE.university,
  faculty: currentLanguage === "ru" ? PROFILE.facultyRu : PROFILE.facultyEn,
  studyPeriod: PROFILE.studyPeriod,
  gpa: PROFILE.gpa,
  location: currentLanguage === "ru" ? PROFILE.locationRu : PROFILE.locationEn,
  languages: PROFILE.languages,
  languageLevels: currentLanguage === "ru" ? PROFILE.languageLevelsRu : PROFILE.languageLevelsEn,
  scholarship: currentLanguage === "ru" ? PROFILE.scholarshipRu : PROFILE.scholarshipEn
});

function applyProfileData() {
  const values = profileValues();
  document.querySelectorAll("[data-profile]").forEach((node) => {
    const value = values[node.dataset.profile];
    if (typeof value === "string" && value.trim()) node.textContent = value;
  });
  document.querySelectorAll("[data-profile-name]").forEach((node) => {
    node.textContent = PROFILE.name;
  });
  const brand = document.querySelector(".brand");
  if (brand) brand.setAttribute("aria-label", `${PROFILE.name} — home`);
}

function safeProfileUrl(value, allowedHosts) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const parsed = new URL(value.trim());
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname.replace(/\/+$/, "");
    if (parsed.protocol !== "https:" || !allowedHosts.includes(host) || !path || path === "/" || parsed.username || parsed.password) return null;
    return parsed;
  } catch { return null; }
}

function applyContacts() {
  const allowed = {
    github: ["github.com"],
    linkedin: ["linkedin.com", "www.linkedin.com"],
    telegram: ["t.me", "www.t.me"],
    instagram: ["instagram.com", "www.instagram.com"]
  };
  let count = 0;
  document.querySelectorAll("[data-contact-social]").forEach((card) => {
    const key = card.dataset.contactSocial;
    const value = card.querySelector("[data-contact-value]");
    let href = "";
    let display = "";
    if (key === "email") {
      const email = String(PROFILE.email || "").trim();
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254) {
        href = `mailto:${email}`;
        display = email;
      }
    } else {
      const parsed = safeProfileUrl(PROFILE[key], allowed[key] || []);
      if (parsed) { href = parsed.href; display = `${parsed.hostname}${parsed.pathname}`; }
    }
    if (!href) { card.hidden = true; return; }
    card.href = href;
    if (key !== "email") { card.target = "_blank"; card.rel = "noopener noreferrer"; }
    if (value) value.textContent = display;
    card.hidden = false;
    count += 1;
  });
  const note = document.getElementById("contact-setup-note");
  if (note) note.hidden = count > 0;
}

function applyLanguage(language) {
  currentLanguage = translations[language] ? language : "ru";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations[currentLanguage][element.dataset.i18n];
    if (typeof value === "string") element.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const value = translations[currentLanguage][element.dataset.i18nAlt];
    if (typeof value === "string") element.alt = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = translations[currentLanguage][element.dataset.i18nAria];
    if (typeof value === "string") element.setAttribute("aria-label", value);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const value = translations[currentLanguage][element.dataset.i18nPlaceholder];
    if (typeof value === "string") element.placeholder = value;
  });
  if (themeToggle) applyTheme(document.documentElement.dataset.theme || "light");
  if (languageToggle) {
    languageToggle.querySelector(".lang-current").textContent = currentLanguage.toUpperCase();
    languageToggle.querySelector(".lang-next").textContent = currentLanguage === "ru" ? "EN" : "RU";
    languageToggle.setAttribute("aria-label", currentLanguage === "ru" ? "Switch to English" : "Переключить на русский");
  }
  if (menuToggle) menuToggle.setAttribute("aria-label", currentLanguage === "ru" ? "Открыть меню" : "Open menu");
  document.title = currentLanguage === "ru" ? `${PROFILE.name} — Портфолио по кибербезопасности` : `${PROFILE.name} — Cybersecurity Portfolio`;
  applyProfileData();
  applyContacts();
  renderTerminalWelcome();
  document.documentElement.dispatchEvent(new Event("langchange"));
}

if (languageToggle) languageToggle.addEventListener("click", () => applyLanguage(currentLanguage === "ru" ? "en" : "ru"));

function closeMenu() {
  if (!menuToggle || !primaryNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  primaryNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    primaryNav.classList.toggle("is-open", !open);
    document.body.classList.toggle("menu-open", !open);
  });
  primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => { if (window.innerWidth > 760) closeMenu(); });
}
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-main, .stat-card, .university-copy, .university-photo, .expertise-card, .terminal-copy, .terminal-window, .education-block, .cert-block, .resume-panel, .resume-layout, .contact-copy, .contact-links, .story-console"
);
revealTargets.forEach((element, index) => {
  if (element.classList.contains("story-console")) return;
  element.classList.add("reveal");
  element.style.setProperty("--reveal-delay", `${(index % 5) * 85}ms`);
});
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  revealTargets.forEach((el) => { if (!el.matches(".story-console")) revealObserver.observe(el); });

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-in-view");
    });
  }, { threshold: 0.12, rootMargin: "-12% 0px -18% 0px" });
  document.querySelectorAll("main > section[id]").forEach((section) => sectionObserver.observe(section));

  const navPairs = [...(primaryNav?.querySelectorAll('a[href^="#"]') || [])]
    .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
    .filter((item) => item.section);
  const navObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    const match = navPairs.find((item) => item.section === visible.target);
    if (match) setActiveNav(match.link);
  }, { rootMargin: "-36% 0px -54% 0px", threshold: [0, 0.12, 0.35, 0.6] });
  navPairs.forEach((item) => navObserver.observe(item.section));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
  document.querySelectorAll(".section").forEach((section) => section.classList.add("is-in-view"));
}
const storyPanels = document.querySelectorAll("[data-scroll-story]");
function openStoryPanel(panel) {
  if (panel.dataset.opened === "true") return;
  panel.dataset.opened = "true";
  panel.classList.add("is-open");
  const lines = [...panel.querySelectorAll("[data-story-line]")];
  if (reduceMotion) { lines.forEach((line) => line.classList.add("is-lit")); return; }
  lines.forEach((line, index) => window.setTimeout(() => line.classList.add("is-lit"), 280 + index * 155));
}
if ("IntersectionObserver" in window && !reduceMotion) {
  const storyObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { openStoryPanel(entry.target); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.28, rootMargin: "0px 0px -6% 0px" });
  storyPanels.forEach((panel) => storyObserver.observe(panel));
} else {
  storyPanels.forEach(openStoryPanel);
}
function applyStoryLocale() {
  document.querySelectorAll("[data-locale-ru][data-locale-en]").forEach((node) => {
    node.textContent = currentLanguage === "ru" ? node.dataset.localeRu : node.dataset.localeEn;
  });
}
const applyLanguageOriginal = applyLanguage;
applyLanguage = function(language) {
  applyLanguageOriginal(language);
  applyStoryLocale();
};
applyStoryLocale();
const siteHeader = document.querySelector(".site-header");
let scrollTicking = false;
function updateHeaderState() {
  if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
  scrollTicking = false;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) { window.requestAnimationFrame(updateHeaderState); scrollTicking = true; }
}, { passive:true });
updateHeaderState();
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block:"start" });
    if (target.matches("section")) history.replaceState(null, "", link.getAttribute("href"));
  });
});
const progress = document.querySelector("#scroll-progress span");
function updateScrollProgress() {
  if (!progress) return;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const value = height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
  progress.style.transform = `scaleX(${value})`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();
const terminalOutput = document.getElementById("terminal-output");
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalHistory = [];
let historyIndex = 0;

const terminalData = {
  help: {
    ru: ["ДОСТУПНЫЕ КОМАНДЫ", "whoami — профиль и карьерный фокус", "skills — технические компетенции", "network — сетевые технологии", "projects — перейти к проектам", "education — образование и курсы", "contact — способы связи", "resume — открыть версии резюме", "clear — очистить консоль"],
    en: ["AVAILABLE COMMANDS", "whoami — profile and career focus", "skills — technical skills", "network — networking technologies", "projects — jump to projects", "education — education and courses", "contact — contact channels", "resume — browse resume versions", "clear — clear the console"]
  },
  whoami: {
    ru: ["ПРОФИЛЬ", PROFILE.roleRu, `GPA: ${PROFILE.gpa}/10 · обучение ${PROFILE.studyPeriod}`, "Фокус: Network Security · Information Security · Pentest Foundations", "Открыт к стажировке и Junior-возможностям."],
    en: ["PROFILE", PROFILE.roleEn, `GPA: ${PROFILE.gpa}/10 · study period ${PROFILE.studyPeriod}`, "Focus: Network Security · Information Security · Pentest Foundations", "Open to internship and junior opportunities."]
  },
  skills: {
    ru: ["ТЕХНИЧЕСКИЕ КОМПЕТЕНЦИИ", "Networking: OSI, TCP/IP, IPv4/IPv6, DNS, DHCP, HTTP/HTTPS", "Security: основы оценки уязвимостей, модели безопасности, OSINT", "Systems: Kali Linux, Windows CLI, журналы событий", "Tools: VirtualBox, Metasploitable, VMware, Cisco Packet Tracer", "Programming: C, алгоритмы, обработка данных"],
    en: ["TECHNICAL SKILLS", "Networking: OSI, TCP/IP, IPv4/IPv6, DNS, DHCP, HTTP/HTTPS", "Security: vulnerability-assessment fundamentals, security models, OSINT", "Systems: Kali Linux, Windows CLI, event logs", "Tools: VirtualBox, Metasploitable, VMware, Cisco Packet Tracer", "Programming: C, algorithms, data processing"]
  },
  network: {
    ru: ["NETWORK FUNDAMENTALS", "Модели: OSI и TCP/IP", "Адресация: IPv4 и IPv6", "Службы: DNS и DHCP", "Протоколы: HTTP и HTTPS", "Практика: Cisco Packet Tracer"],
    en: ["NETWORK FUNDAMENTALS", "Models: OSI and TCP/IP", "Addressing: IPv4 and IPv6", "Services: DNS and DHCP", "Protocols: HTTP and HTTPS", "Practice: Cisco Packet Tracer"]
  },
  projects: {
    ru: ["ПУБЛИЧНЫЕ РЕПОЗИТОРИИ", "Список загружается из GitHub.", "Откройте выбранный репозиторий, чтобы посмотреть исходный код и README."],
    en: ["PUBLIC REPOSITORIES", "The list is loaded from GitHub.", "Open a repository to inspect its source code and README."]
  },
  education: {
    ru: ["ОБРАЗОВАНИЕ", PROFILE.university, `${PROFILE.facultyRu} · ${PROFILE.studyPeriod}`, `GPA ${PROFILE.gpa}/10 · ${PROFILE.scholarshipRu}`, "Cisco Networking Academy · Stepik"],
    en: ["EDUCATION", PROFILE.university, `${PROFILE.facultyEn} · ${PROFILE.studyPeriod}`, `GPA ${PROFILE.gpa}/10 · ${PROFILE.scholarshipEn}`, "Cisco Networking Academy · Stepik"]
  },
  contact: {
    ru: ["КОНТАКТЫ", `Email: ${PROFILE.email}`, `GitHub: ${PROFILE.github}`, `Telegram: ${PROFILE.telegram}`, "LinkedIn: пока не указан"],
    en: ["CONTACT", `Email: ${PROFILE.email}`, `GitHub: ${PROFILE.github}`, `Telegram: ${PROFILE.telegram}`, "LinkedIn: not provided"]
  }
};


window.addEventListener("githubprojectsloaded", (event) => {
  const names = Array.isArray(event.detail?.names) ? event.detail.names : [];
  const fallbackRu = ["ПУБЛИЧНЫЕ РЕПОЗИТОРИИ", "Список проектов не удалось получить из GitHub API."];
  const fallbackEn = ["PUBLIC REPOSITORIES", "The GitHub API repository list is currently unavailable."];
  terminalData.projects.ru = names.length ? ["ПУБЛИЧНЫЕ РЕПОЗИТОРИИ", ...names.map((name, index) => `${String(index + 1).padStart(2, "0")} — ${name}`)] : fallbackRu;
  terminalData.projects.en = names.length ? ["PUBLIC REPOSITORIES", ...names.map((name, index) => `${String(index + 1).padStart(2, "0")} — ${name}`)] : fallbackEn;
});

function appendTerminalLine(text, type = "result") {
  if (!terminalOutput) return;
  const line = document.createElement("p");
  line.className = `terminal-${type} terminal-line-enter`;
  line.textContent = text;
  terminalOutput.append(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
function renderTerminalWelcome() {
  if (!terminalOutput) return;
  terminalOutput.innerHTML = "";
  appendTerminalLine("SECURITY PROFILE TERMINAL  /  LOCAL SESSION", "welcome");
  appendTerminalLine(currentLanguage === "ru" ? "Введите help, чтобы посмотреть команды. Терминал показывает только публичную информацию портфолио." : "Type help to view commands. This terminal only displays public portfolio information.", "muted");
  appendTerminalLine(`guest@${PROFILE.name.toLowerCase()}:~$`, "prompt");
}
function runTerminalCommand(raw) {
  const command = raw.trim().toLowerCase().split(/\s+/)[0];
  if (!command) return;
  appendTerminalLine(`guest@${PROFILE.name.toLowerCase()}:~$ ${command}`, "prompt");
  if (command === "clear") { renderTerminalWelcome(); return; }
  if (["about","home"].includes(command)) { document.querySelector("#about")?.scrollIntoView({ behavior:"smooth" }); appendTerminalLine(currentLanguage === "ru" ? "Переход к разделу «Обо мне»." : "Jumping to About."); return; }
  if (command === "projects" || command === "education" || command === "contact" || command === "resume") {
    const id = command === "education" ? "#experience" : `#${command}`;
    document.querySelector(id)?.scrollIntoView({ behavior:"smooth" });
    appendTerminalLine(currentLanguage === "ru" ? "Переход к выбранному разделу." : "Jumping to the selected section.");
    return;
  }
  const data = terminalData[command];
  if (data) data[currentLanguage].forEach((line, index) => appendTerminalLine(line, index === 0 ? "heading" : "result"));
  else if (command === "certificates") {
    appendTerminalLine(currentLanguage === "ru" ? "Сертификаты находятся в разделе «Образование»." : "Certificates are listed in Education.");
    document.querySelector("#experience")?.scrollIntoView({ behavior:"smooth" });
  } else appendTerminalLine(translations[currentLanguage].terminalUnknown, "muted");
}
if (terminalForm && terminalInput) {
  terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = terminalInput.value.slice(0, 32);
    if (!value.trim()) return;
    terminalHistory.push(value);
    historyIndex = terminalHistory.length;
    runTerminalCommand(value);
    terminalInput.value = "";
  });
  terminalInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      historyIndex = event.key === "ArrowUp" ? Math.max(0, historyIndex - 1) : Math.min(terminalHistory.length, historyIndex + 1);
      terminalInput.value = terminalHistory[historyIndex] || "";
    }
  });
}
document.querySelectorAll("[data-command]").forEach((button) => {
  button.addEventListener("click", () => {
    const command = button.dataset.command;
    if (terminalInput) terminalInput.value = command;
    runTerminalCommand(command);
    terminalInput?.focus();
  });
});
(function initAmbientNetwork() {
  const canvas = document.getElementById("ambient-network");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0, height = 0, points = [], frame = 0;
  const pointer = { x: -1000, y: -1000 };
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = rect.width; height = rect.height;
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.max(22, Math.min(54, Math.round(width * height / 14500)));
    points = Array.from({ length: count }, () => ({ x: Math.random()*width, y:Math.random()*height, vx:(Math.random()-.5)*.16, vy:(Math.random()-.5)*.16 }));
    draw();
  }
  function draw() {
    ctx.clearRect(0,0,width,height);
    points.forEach((p) => {
      if (!reduce) { p.x += p.vx; p.y += p.vy; }
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
      const dx = p.x-pointer.x, dy=p.y-pointer.y, d=Math.hypot(dx,dy);
      if (d < 130 && !reduce) { p.x += dx/d*.04; p.y += dy/d*.04; }
    });
    for (let i=0;i<points.length;i++) {
      for (let j=i+1;j<points.length;j++) {
        const a=points[i], b=points[j], d=Math.hypot(a.x-b.x,a.y-b.y);
        if (d < 145) {
          ctx.strokeStyle=`rgba(75,220,160,${(1-d/145)*.17})`;
          ctx.lineWidth=.7; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
        }
      }
      const p=points[i];
      ctx.fillStyle="rgba(105,240,184,.55)";
      ctx.beginPath(); ctx.arc(p.x,p.y,1.6,0,Math.PI*2); ctx.fill();
    }
    if (!reduce) frame=requestAnimationFrame(draw);
  }
  canvas.addEventListener("pointermove",(event) => {
    const r=canvas.getBoundingClientRect(); pointer.x=event.clientX-r.left; pointer.y=event.clientY-r.top;
  });
  canvas.addEventListener("pointerleave",()=>{pointer.x=-1000;pointer.y=-1000;});
  window.addEventListener("resize",resize);
  resize();
})();
document.getElementById("current-year").textContent = new Date().getFullYear();
applyLanguage("ru");
