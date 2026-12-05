document.documentElement.classList.add("js-ready");
const PROFILE = {
  // EDIT THIS OBJECT FIRST. It is the single quick-setup point for your personal data.
  name: "HLDLNQ-SEC",
  roleRu: "Студент факультета информационной безопасности · Junior / Internship",
  roleEn: "Information Security Student · Junior / Internship",
  summaryRu: "Студент БГУИР, изучаю сетевую безопасность, Linux и основы тестирования на проникновение. Закрепляю знания в собственной лаборатории и учебных проектах.",
  summaryEn: "Information Security student at BSUIR, learning network security, Linux, and penetration-testing fundamentals through a personal lab and academic projects.",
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
  // Add only public contact details you are comfortable sharing. Empty fields stay hidden.
  email: "y.rimashevski.work@gmail.com",
  github: "https://github.com/hldlnq-sec",
  linkedin: "",
  telegram: "https://t.me/hldlnq",
  instagram: "https://www.instagram.com/hldlnq",
};

const translations = {
  ru: {
    skip: "Перейти к содержанию", introKicker: "ЦИФРОВОЙ ПРОФИЛЬ", introStatus: "ЗАГРУЗКА ПОРТФОЛИО", introSkip: "ПРОПУСТИТЬ ВСТУПЛЕНИЕ ↗", navAbout: "Обо мне", navUniversity: "БГУИР", navExpertise: "Компетенции", navProjects: "Проекты", navEducation: "Образование", navResume: "Резюме", navContact: "Контакты", headerCta: "Связаться",
    heroEyebrow: "ИНФОРМАЦИОННАЯ БЕЗОПАСНОСТЬ / ПОРТФОЛИО", heroTitleA: "Изучаю угрозы.", heroTitleB: "Строю понимание", heroTitleC: "цифровой защиты.", heroLead: "Студент факультета информационной безопасности БГУИР. Изучаю сетевую безопасность, Linux и основы тестирования на проникновение — и закрепляю знания на собственных учебных проектах.", heroProjects: "Смотреть проекты", heroContact: "Обсудить возможность", metaFocus: "ФОКУС", metaStatus: "СТАТУС", metaOpen: "Открыт к стажировке", codeStatus: "ПРОФИЛЬ АКТИВЕН", heroScroll: "ЛИСТАЙТЕ, ЧТОБЫ ИЗУЧИТЬ ПРОФИЛЬ",
    aboutIndex: "ПРОФИЛЬ", aboutKicker: "НЕМНОГО ОБО МНЕ", aboutTitle: "Интерес к безопасности начинается с <span class=\"text-accent\">понимания систем.</span>", aboutP1: "Я учусь на факультете информационной безопасности Белорусского государственного университета информатики и радиоэлектроники. Мне интересно разбираться в том, как устроены сети и операционные системы, где возникают уязвимости и как выстраиваются базовые механизмы защиты.", aboutP2: "Теорию стараюсь закреплять практикой: развернул изолированную виртуальную лабораторию на Kali Linux и Metasploitable, выполняю сетевые упражнения в Cisco Packet Tracer, изучаю Linux, Windows и основы анализа безопасности.", aboutP3: "Сейчас ищу возможность присоединиться к команде в качестве стажёра или начинающего специалиста, учиться у опытных коллег и постепенно брать на себя реальные технические задачи.", statGpa: "СРЕДНИЙ БАЛЛ", statScholarship: "Стипендиат", statStudy: "ОБУЧЕНИЕ", statLanguages: "ЯЗЫКИ", statLanguageLevels: "Родной · A2–B1 · B1–B2",
    universityIndex: "УНИВЕРСИТЕТ", universityKicker: "МОЯ ОБРАЗОВАТЕЛЬНАЯ СРЕДА", universityTitle: "БГУИР — место, где <span class=\"text-accent\">формируется моя техническая база.</span>", universityText: "Я учусь на факультете информационной безопасности Белорусского государственного университета информатики и радиоэлектроники. Учебная программа помогает выстраивать фундамент в сетях, операционных системах, программировании и принципах информационной безопасности, а самостоятельная практика позволяет закреплять эти знания в лабораторных проектах.", universityFactLocation: "ГОРОД", universityFactFaculty: "ФАКУЛЬТЕТ", universityFactFacultyValue: "Информационной безопасности", universityFactPeriod: "ПЕРИОД ОБУЧЕНИЯ", universityOfficial: "Официальный сайт университета", universityPhotoMain: "Главный корпус · Минск", universityPhotoAerial: "Корпус № 5 · вид с высоты", universityPhotoBuilding: "Учебный корпус № 6", universityPhotoNote: "Фотография учебного корпуса № 5 представлена для визуального контекста. Автор и условия лицензирования указаны под изображением.", universityAltMain: "Главный корпус Белорусского государственного университета информатики и радиоэлектроники", universityAltAerial: "Учебный корпус № 5 БГУИР, вид с высоты", universityAltBuilding: "Учебный корпус № 6 БГУИР", universityGalleryLabel: "Фотографии Белорусского государственного университета информатики и радиоэлектроники", terminalWindowLabel: "Интерактивный терминал с командами профиля",
    terminalStep1Title: "Выберите команду", terminalStep1Text: "Нажмите на одну из подсказок ниже или откройте справочник команд.", terminalStep2Title: "Посмотрите результат", terminalStep2Text: "Ответ появится в окне терминала. Можно вводить команды вручную и нажимать Enter.", terminalStep3Title: "Продолжайте исследовать", terminalStep3Text: "Команды не зависят друг от друга. Для очистки истории используйте clear.", terminalLocalDemo: "ЛОКАЛЬНАЯ ДЕМО-СЕССИЯ", terminalSafetyNote: "Безопасная демонстрация: команды показывают только информацию портфолио и не запускают системные процессы.", terminalCommandsKicker: "СПРАВОЧНИК", terminalCommandsTitle: "Команды, которые можно попробовать", terminalCommandsText: "Нажмите на карточку — команда выполнится автоматически. Или введите её самостоятельно в строке терминала.", terminalCmdHelp: "Показать полный список команд и краткую справку.", terminalCmdWhoami: "Кратко представить профиль, обучение и карьерный фокус.", terminalCmdSkills: "Посмотреть технические навыки и инструменты.", terminalCmdNetwork: "Узнать, с какими сетевыми технологиями я работаю.", terminalCmdProjects: "Получить список проектов и перейти к их описанию.", terminalCmdEducation: "Посмотреть образование, GPA и курсы.", terminalCmdContact: "Узнать о доступных способах связи.", terminalCmdClear: "Очистить историю вывода и начать заново.",

    expertiseIndex: "КОМПЕТЕНЦИИ", expertiseKicker: "ЧТО Я ИЗУЧАЮ", expertiseTitle: "Техническая база<br>и <span class=\"text-accent\">направления развития.</span>", expertiseLead: "Мои текущие знания и учебная практика. Уровень навыков — начальный; список отражает технологии, с которыми я знакомлюсь и работаю в учебной среде.", skillNetwork: "Основы сетевой архитектуры и взаимодействия устройств. OSI, TCP/IP, IPv4/IPv6, DNS, DHCP, HTTP/HTTPS, базовая настройка и проверка соединений.", skillCyber: "Основы информационной безопасности, знакомство с анализом уязвимостей, моделями безопасности, цифровыми подписями и базовыми концепциями реагирования на инциденты.", skillLinux: "Работа с командной строкой Linux и Windows, основы администрирования и изучение системной информации и событий безопасности Windows.", skillPentest: "Знакомство с методами контролируемого тестирования в собственной лаборатории, анализом поведения уязвимых систем и вводными CTF-заданиями.", toolkitLabel: "ИНСТРУМЕНТЫ И ТЕХНОЛОГИИ",
    terminalIndex: "ИНТЕРАКТИВ", terminalKicker: "ПОПРОБУЙТЕ КОМАНДЫ", terminalTitle: "Загляните в мой <span class=\"text-accent\">терминал.</span>", terminalText: "Это интерактивная версия моего профиля. Через короткие команды можно посмотреть направления обучения, проекты, инструменты и контакты, не переходя по всей странице.", terminalHintLabel: "БЫСТРЫЙ СТАРТ:", terminalWelcome: "Локальная демонстрационная консоль профиля. Начните с help, чтобы увидеть все доступные команды.", terminalPlaceholder: "например, skills или projects...", terminalKeyboardHelp: "ENTER — выполнить команду · ↑ / ↓ — история команд · clear — очистить консоль",
    projectWindowLabel: "Просмотр выбранного проекта", projectPrevLabel: "Предыдущий проект", projectNextLabel: "Следующий проект", projectsIndex: "ПРОЕКТЫ", projectsKicker: "ПРАКТИКА И ОБУЧЕНИЕ", projectsTitle: "Практика — мой способ<br><span class=\"text-accent\">закреплять знания.</span>", projectsLead: "Учебные и самостоятельные проекты, в которых я применяю изучаемые концепции. Описания отражают выполненную работу без преувеличения результатов.", projectPersonal: "ЛИЧНЫЙ ПРОЕКТ", projectAcademic: "УЧЕБНЫЙ / ТРЕНИНГОВЫЙ ПРОЕКТ", projectIndependent: "САМОСТОЯТЕЛЬНОЕ ОБУЧЕНИЕ", projectLabText: "Создал изолированную виртуальную среду для изучения анализа уязвимостей и контролируемого тестирования. Настроил Kali Linux и Metasploitable в VirtualBox, изучал поведение системы и сетевое взаимодействие в лабораторных условиях.", projectNetworkText: "Выполнял упражнения по основам сетевой настройки и проверке связности в Cisco Packet Tracer. Работал с концепциями OSI и TCP/IP, адресацией IPv4/IPv6 и назначением DNS, DHCP, HTTP и HTTPS.", projectWindowsText: "Изучал основы безопасности Windows и вводные концепции реагирования на инциденты. Практиковал работу с командной строкой, системной информацией и журналами, имеющими отношение к безопасности.", projectCtfText: "Знакомился с вводными заданиями Capture The Flag, применяя базовые знания информационной безопасности и навыки решения задач. Самостоятельно изучал принципы OSINT и работу с общедоступной информацией.", projectCText: "Разработал учебный проект на языке C для подбора и рекомендации подходящих вакансий. Применял алгоритмические концепции, реализовывал основную логику и обработку данных, тестировал функциональность.", outcomeLabel: "РЕЗУЛЬТАТ", outcomeLab: "Практика работы с виртуализированной лабораторией и базовыми сценариями оценки уязвимостей.", outcomeNetwork: "Закрепление базовых принципов сетевой архитектуры, адресации и взаимодействия протоколов.", outcomeWindows: "Знакомство с источниками системной информации и базовыми подходами к анализу событий.", outcomeCtf: "Первичное знакомство с форматом практических задач и методами анализа открытых источников.",
    educationIndex: "ОБРАЗОВАНИЕ", educationKicker: "ОБУЧЕНИЕ И СЕРТИФИКАТЫ", educationTitle: "Фундамент для <span class=\"text-accent\">дальнейшего роста.</span>", university: "Белорусский государственный университет информатики и радиоэлектроники", faculty: "Факультет информационной безопасности · Бакалавриат", scholarship: "Стипендиат", courseworkLabel: "ПРОФИЛЬНЫЕ ДИСЦИПЛИНЫ", course1: "Информационная безопасность", course2: "Компьютерные сети", course3: "Программирование и алгоритмы", course4: "Операционные системы", course5: "Цифровые подписи", course6: "Модели безопасности", certTitle: "Курсы и сертификаты", certNote: "Также самостоятельно изучал вводные материалы по OSINT (без сертификата).",
    resumeKicker: "08 / РЕЗЮМЕ В PDF", resumeTitle: "Подробности моего<br><span class=\"text-accent\">профессионального профиля.</span>", resumeText: "Подготовлены три версии резюме с разными акцентами — общий профиль информационной безопасности, сетевая безопасность и основы Pentest / Red Team.", resumeGeneral: "Общий профиль ИБ", resumeNetwork: "Сетевая безопасность", resumePentest: "Pentest / Red Team",
    contactIndex: "КОНТАКТЫ", contactKicker: "НА СВЯЗИ", contactTitle: "Давайте обсудим <span class=\"text-accent\">возможности.</span>", contactText: "Открыт к стажировкам, Junior-возможностям и профессиональному общению в сфере информационной безопасности. Напишите мне через удобный канал или посмотрите мои проекты в профессиональных профилях.", contactGithubMeta: "КОД И ПРОЕКТЫ", contactLinkedinMeta: "ПРОФЕССИОНАЛЬНЫЕ КОНТАКТЫ", contactTelegramMeta: "БЫСТРАЯ СВЯЗЬ", contactInstagramMeta: "ЛИЧНЫЙ ПРОФИЛЬ", contactEmailMeta: "ЭЛЕКТРОННАЯ ПОЧТА", contactSetupNote: "Ссылки на профили появятся после заполнения контактных данных в файле js/script.js перед публикацией.", contactChannelsLabel: "Контактные каналы", contactSelectedLabel: "Выбранный контактный канал", footerTagline: "Постоянное обучение. Осознанная практика. Ответственный подход к безопасности.", backTop: "НАВЕРХ ↑", footerRights: "Все права защищены.", footerLocation: "ПОРТФОЛИО ПО ИНФОРМАЦИОННОЙ БЕЗОПАСНОСТИ",
    terminalCmdMission: "Перейти к учебному сценарию реагирования.",
    terminalUnknown: "Команда не найдена. Введите help, чтобы посмотреть доступные команды.",
  },
  en: {
    skip: "Skip to content", introKicker: "DIGITAL PROFILE", introStatus: "INITIALIZING PORTFOLIO ENVIRONMENT", introSkip: "SKIP INTRO ↗", navAbout: "About", navUniversity: "BSUIR", navExpertise: "Expertise", navProjects: "Projects", navEducation: "Education", navResume: "Resume", navContact: "Contact", headerCta: "Get in touch",
    heroEyebrow: "INFORMATION SECURITY / PORTFOLIO", heroTitleA: "Studying threats.", heroTitleB: "Building an understanding", heroTitleC: "of digital defense.", heroLead: "Information Security student at BSUIR. I study network security, Linux, and penetration-testing fundamentals, then reinforce that knowledge through hands-on academic and personal projects.", heroProjects: "Explore projects", heroContact: "Discuss an opportunity", metaFocus: "FOCUS", metaStatus: "STATUS", metaOpen: "Open to internships", codeStatus: "PROFILE ACTIVE", heroScroll: "SCROLL TO EXPLORE THE PROFILE",
    aboutIndex: "PROFILE", aboutKicker: "A LITTLE ABOUT ME", aboutTitle: "My interest in security starts with <span class=\"text-accent\">understanding systems.</span>", aboutP1: "I study at the Faculty of Information Security at the Belarusian State University of Informatics and Radioelectronics. I enjoy understanding how networks and operating systems work, where vulnerabilities arise, and how foundational security mechanisms are designed.", aboutP2: "I reinforce theory with practice: I built an isolated virtual lab using Kali Linux and Metasploitable, complete networking exercises in Cisco Packet Tracer, and study Linux, Windows, and security analysis fundamentals.", aboutP3: "I am looking for an opportunity to join a team as an intern or junior-level candidate, learn from experienced colleagues, and gradually take on real technical tasks.", statGpa: "GRADE POINT AVERAGE", statScholarship: "Scholarship recipient", statStudy: "EDUCATION", statLanguages: "LANGUAGES", statLanguageLevels: "Native · A2–B1 · B1–B2",
    universityIndex: "UNIVERSITY", universityKicker: "MY ACADEMIC ENVIRONMENT", universityTitle: "BSUIR is where <span class=\"text-accent\">I am building my technical foundation.</span>", universityText: "I study at the Faculty of Information Security at the Belarusian State University of Informatics and Radioelectronics. The programme helps me build a foundation in networking, operating systems, programming, and information-security principles, while independent practice lets me reinforce this knowledge through lab projects.", universityFactLocation: "LOCATION", universityFactFaculty: "FACULTY", universityFactFacultyValue: "Information Security", universityFactPeriod: "STUDY PERIOD", universityOfficial: "University official website", universityPhotoMain: "Main building · Minsk", universityPhotoAerial: "Academic building No. 5 · aerial view", universityPhotoBuilding: "Academic building No. 6", universityPhotoNote: "The photograph of academic building No. 5 is included for visual context. Photographer credit and license details are provided below the image.", universityAltMain: "Main building of the Belarusian State University of Informatics and Radioelectronics", universityAltAerial: "BSUIR academic building No. 5, aerial view", universityAltBuilding: "BSUIR academic building No. 6", universityGalleryLabel: "Photographs of the Belarusian State University of Informatics and Radioelectronics", terminalWindowLabel: "Interactive portfolio command terminal",
    terminalStep1Title: "Choose a command", terminalStep1Text: "Click one of the shortcuts or choose a command from the reference below.", terminalStep2Title: "Read the output", terminalStep2Text: "The result appears in the terminal window. You can also type a command and press Enter.", terminalStep3Title: "Explore further", terminalStep3Text: "Commands are independent. Use clear to remove the output and start again.", terminalLocalDemo: "LOCAL DEMO SESSION", terminalSafetyNote: "Safe demo: commands only display portfolio information and do not run system processes.", terminalCommandsKicker: "REFERENCE", terminalCommandsTitle: "Commands to try", terminalCommandsText: "Click a card to run its command, or type it yourself in the terminal input.", terminalCmdHelp: "Show the full command list and a short help message.", terminalCmdWhoami: "See a short profile summary, study details, and career focus.", terminalCmdSkills: "Review technical foundations and tools.", terminalCmdNetwork: "See the networking technologies I study and practise.", terminalCmdProjects: "List my projects and find their descriptions on the page.", terminalCmdEducation: "Review education, GPA, and completed courses.", terminalCmdContact: "See the available ways to contact me.", terminalCmdClear: "Clear the terminal output and start over.",

    expertiseIndex: "EXPERTISE", expertiseKicker: "AREAS I STUDY", expertiseTitle: "Technical foundations<br>and <span class=\"text-accent\">areas of development.</span>", expertiseLead: "My current knowledge and hands-on learning. These are foundational skills; the list reflects technologies I have studied and used in an academic or lab environment.", skillNetwork: "Networking architecture and device communication fundamentals. OSI, TCP/IP, IPv4/IPv6, DNS, DHCP, HTTP/HTTPS, basic configuration, and connectivity testing.", skillCyber: "Information security fundamentals, introduction to vulnerability analysis, security models, digital signatures, and basic incident response concepts.", skillLinux: "Linux and Windows command-line use, basic administration concepts, and an introduction to Windows system information and security events.", skillPentest: "An introduction to controlled testing in a personal lab, observing vulnerable systems, and working through introductory CTF exercises.", toolkitLabel: "TOOLS & TECHNOLOGIES",
    terminalIndex: "INTERACTIVE", terminalKicker: "TRY A FEW COMMANDS", terminalTitle: "Take a look at my <span class=\"text-accent\">terminal.</span>", terminalText: "An interactive version of my profile. Explore my learning areas, projects, tools, and contact details through short terminal commands instead of browsing the whole page.", terminalHintLabel: "QUICK START:", terminalWelcome: "Local profile demo console. Start with help to see all available commands.", terminalPlaceholder: "e.g. skills or projects...", terminalKeyboardHelp: "ENTER — run command · ↑ / ↓ — command history · clear — reset the console",
    projectWindowLabel: "Selected project preview", projectPrevLabel: "Previous project", projectNextLabel: "Next project", projectsIndex: "PROJECTS", projectsKicker: "PRACTICE & LEARNING", projectsTitle: "Practice is how I <br><span class=\"text-accent\">reinforce knowledge.</span>", projectsLead: "Academic and independent projects where I apply the concepts I study. The descriptions are intentionally factual and do not overstate the outcomes.", projectPersonal: "PERSONAL PROJECT", projectAcademic: "ACADEMIC / TRAINING PROJECT", projectIndependent: "INDEPENDENT LEARNING", projectLabText: "Built an isolated virtual environment to study vulnerability analysis and controlled security testing. Configured Kali Linux and Metasploitable in VirtualBox and explored system behavior and network interaction in a lab setting.", projectNetworkText: "Completed networking configuration and connectivity exercises in Cisco Packet Tracer. Worked with OSI and TCP/IP concepts, IPv4/IPv6 addressing, and the roles of DNS, DHCP, HTTP, and HTTPS.", projectWindowsText: "Studied Windows security fundamentals and introductory incident response concepts. Practiced command-line interaction and reviewed system information and security-relevant logs.", projectCtfText: "Worked through introductory Capture The Flag exercises, applying foundational security knowledge and problem-solving skills. Independently studied OSINT principles and the use of publicly available information.", projectCText: "Developed an academic project in C to select and recommend suitable vacancies. Applied algorithmic concepts, implemented core logic and data processing, and tested the functionality.", outcomeLabel: "OUTCOME", outcomeLab: "Hands-on experience with a virtualized lab and introductory vulnerability-assessment scenarios.", outcomeNetwork: "Reinforced foundational concepts in network architecture, addressing, and protocol communication.", outcomeWindows: "Initial familiarity with system information sources and basic approaches to event analysis.", outcomeCtf: "An introduction to practical challenge formats and open-source information analysis.",
    educationIndex: "EDUCATION", educationKicker: "STUDY & CERTIFICATIONS", educationTitle: "A foundation for <span class=\"text-accent\">continued growth.</span>", university: "Belarusian State University of Informatics and Radioelectronics", faculty: "Faculty of Information Security · Bachelor's degree", scholarship: "Scholarship recipient", courseworkLabel: "RELEVANT COURSEWORK", course1: "Information Security", course2: "Computer Networks", course3: "Programming & Algorithms", course4: "Operating Systems", course5: "Digital Signatures", course6: "Security Models", certTitle: "Courses & certifications", certNote: "Also completed self-directed introductory OSINT study (no certificate).",
    resumeKicker: "08 / PDF RESUMES", resumeTitle: "More details about my<br><span class=\"text-accent\">professional profile.</span>", resumeText: "Three resume versions are available, each with a different focus: general information security, network security, and Pentest / Red Team foundations.", resumeGeneral: "General InfoSec profile", resumeNetwork: "Network Security", resumePentest: "Pentest / Red Team",
    contactIndex: "CONTACT", contactKicker: "LET'S CONNECT", contactTitle: "Let's discuss <span class=\"text-accent\">opportunities.</span>", contactText: "I am open to internships, junior-level opportunities, and professional conversations in information security. Reach out through a channel that works for you, or explore my professional profiles and projects.", contactGithubMeta: "CODE & PROJECTS", contactLinkedinMeta: "PROFESSIONAL NETWORK", contactTelegramMeta: "DIRECT MESSAGES", contactInstagramMeta: "PERSONAL PROFILE", contactEmailMeta: "EMAIL", contactSetupNote: "Your profile links will appear here after you add your contact details in js/script.js before publishing.", contactChannelsLabel: "Contact channels", contactSelectedLabel: "Selected contact channel", footerTagline: "Continuous learning. Deliberate practice. A responsible approach to security.", backTop: "BACK TO TOP ↑", footerRights: "All rights reserved.", footerLocation: "INFORMATION SECURITY PORTFOLIO",
    terminalCmdMission: "Jump to the incident-response learning scenario.",
    terminalUnknown: "Command not found. Type help to see the available commands.",
  }
};

let currentLanguage = "ru";
const languageToggle = document.querySelector(".language-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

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

// Short, optional intro: the content is available immediately underneath it.
const intro = document.getElementById("intro-screen");
function dismissIntro() {
  if (!intro || intro.classList.contains("is-done")) return;
  intro.classList.add("is-done");
  document.body.classList.remove("intro-active");
  window.setTimeout(() => intro.remove(), 850);
}
if (intro) {
  document.body.classList.add("intro-active");
  const skip = document.getElementById("intro-skip");
  skip?.addEventListener("click", dismissIntro);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(dismissIntro, reduceMotion ? 100 : 1750);
}

// Scroll-led reveal system: content panels open as the visitor reaches them.
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-main, .stat-card, .university-copy, .university-photo, .expertise-card, .terminal-copy, .terminal-window, .education-block, .cert-block, .resume-panel, .contact-copy, .contact-links, .story-console"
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

  const navLinks = [...document.querySelectorAll(".primary-nav a")];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-34% 0px -56% 0px", threshold: 0 });
  sections.forEach((section) => navObserver.observe(section));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
  document.querySelectorAll(".section").forEach((section) => section.classList.add("is-in-view"));
}

// Each terminal window opens once; its output arrives in a measured sequence.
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

// Locale strings for the new scroll terminals.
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

// Header glass state and smooth in-page navigation.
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

// Compact portfolio terminal. Commands are a fixed local allow-list; no shell is exposed.
const terminalOutput = document.getElementById("terminal-output");
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalHistory = [];
let historyIndex = 0;

const terminalData = {
  help: {
    ru: ["ДОСТУПНЫЕ КОМАНДЫ", "whoami — профиль и карьерный фокус", "skills — технические компетенции", "network — сетевые технологии", "projects — перейти к проектам", "education — образование и курсы", "contact — способы связи", "resume — PDF-резюме", "clear — очистить консоль"],
    en: ["AVAILABLE COMMANDS", "whoami — profile and career focus", "skills — technical skills", "network — networking technologies", "projects — jump to projects", "education — education and courses", "contact — contact channels", "resume — PDF resumes", "clear — clear the console"]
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
    ru: ["ПРОЕКТЫ", "01 — Virtual Cybersecurity Laboratory", "02 — Network Fundamentals Laboratory", "03 — Windows Security & Incident Response", "04 — Introductory CTF Practice & OSINT", "05 — Vacancy Recommendation System (C)"],
    en: ["PROJECTS", "01 — Virtual Cybersecurity Laboratory", "02 — Network Fundamentals Laboratory", "03 — Windows Security & Incident Response", "04 — Introductory CTF Practice & OSINT", "05 — Vacancy Recommendation System (C)"]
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

// Ambient network canvas: lightweight, local and reduced-motion aware.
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

// Global ambient network field. It pauses when the tab is hidden and respects reduced motion.
(function initAmbientField() {
  const canvas = document.getElementById("ambient-field");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha:true });
  if (!ctx) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const points = [];
  let w = 0, h = 0, raf = 0;
  const pointer = { x:-1000, y:-1000 };
  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.35);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    points.length = 0;
    const count = Math.max(18, Math.min(38, Math.round(w*h/36000)));
    for (let i=0;i<count;i++) points.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.12,vy:(Math.random()-.5)*.12});
    draw();
  }
  function draw() {
    ctx.clearRect(0,0,w,h);
    for (let i=0;i<points.length;i++) {
      const p=points[i];
      if (!reduced && !document.hidden) { p.x+=p.vx; p.y+=p.vy; }
      if (p.x<0||p.x>w) p.vx*=-1;
      if (p.y<0||p.y>h) p.vy*=-1;
      const dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy);
      if (d<150 && !reduced) { p.x+=dx/(d||1)*.018; p.y+=dy/(d||1)*.018; }
      for (let j=i+1;j<points.length;j++) {
        const q=points[j], dist=Math.hypot(p.x-q.x,p.y-q.y);
        if (dist<145) { ctx.strokeStyle=`rgba(94,205,145,${(1-dist/145)*.12})`; ctx.lineWidth=.65; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke(); }
      }
      ctx.fillStyle="rgba(117,224,164,.38)"; ctx.beginPath(); ctx.arc(p.x,p.y,1.1,0,Math.PI*2); ctx.fill();
    }
    if (!reduced && !document.hidden) raf=requestAnimationFrame(draw);
  }
  canvas.addEventListener("pointermove",e=>{pointer.x=e.clientX;pointer.y=e.clientY;},{passive:true});
  canvas.addEventListener("pointerleave",()=>{pointer.x=-1000;pointer.y=-1000;});
  document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(raf);if(!document.hidden&&!reduced)draw();});
  window.addEventListener("resize",resize,{passive:true});
  resize();
})();

document.getElementById("current-year").textContent = new Date().getFullYear();
applyLanguage("ru");
