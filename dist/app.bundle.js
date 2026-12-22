/* src/data/projects.js */
(() => {
  window.Portfolio = window.Portfolio || {};

  window.Portfolio.categoryLabelKeys = {
    "web-development": "projects.category.web",
    "desktop-applications": "projects.category.desktop",
    "mobile-applications": "projects.category.mobile",
  };

  // Non-localized project metadata (single source of truth).
  // Localized descriptions, features, and architecture layers live in
  // src/data/translations.en.js and src/data/translations.ar.js.
  window.Portfolio.projectsData = [
    {
      id: "project-five",
      featured: true,
      title: "Online Bookstore",
      titleKey: "project.five.title",
      technologies: [
        "C#",
        "ASP.NET Core MVC",
        "Entity Framework Core",
        "SQL Server",
        "Razor Views",
        "Bootstrap",
        "HTML",
        "CSS",
        "JavaScript",
        "jQuery",
        "ASP.NET Core Identity",
      ],
      categories: ["web-development"],
      image: "./assets/images/online-bookstore-dashboard.webp",
      detailImage: "./assets/images/online-bookstore-dashboard.webp",
      imageWidth: 768,
      imageHeight: 432,
      detailImageWidth: 768,
      detailImageHeight: 432,
      imageAltKey: "project.image.five",
      githubUrl: "https://github.com/azher-devs/OnlineBookstore",
      youtubeUrl: "",
    },
    {
      id: "project-two",
      featured: true,
      title: "ITSM Device Registration System",
      titleKey: "project.two.title",
      technologies: [
        "Flutter",
        "Dart",
        "Riverpod",
        "Dio",
        "Google ML Kit Barcode Scanning",
        "Shared Preferences",
        "Flutter Localization",
        "Image Picker",
        "Permission Handler",
        "Audio Players",
      ],
      categories: ["mobile-applications"],
      image: "./assets/images/itsm-device-registration-showcase-card.webp",
      detailImage: "./assets/images/itsm-device-registration-showcase-detail.webp",
      imageWidth: 768,
      imageHeight: 432,
      detailImageWidth: 1200,
      detailImageHeight: 675,
      imageAltKey: "project.image.two",
      githubUrl: "https://github.com/azher-devs/itsm-device-registration-system",
      youtubeUrl: "https://youtube.com/shorts/YnAZRDnqSNs?si=NSnE66X8hRv67TOJ",
    },
    {
      id: "project-one",
      title: "Student Management System",
      titleKey: "project.one.title",
      technologies: ["C#", ".NET 10 for Windows", "Windows Forms", "ClosedXML 0.104.2", "Excel (.xlsx)"],
      categories: ["desktop-applications"],
      image: "./assets/images/student-management-system-dashboard-card.webp",
      detailImage: "./assets/images/student-management-system-dashboard-detail.webp",
      imageWidth: 768,
      imageHeight: 432,
      detailImageWidth: 1200,
      detailImageHeight: 675,
      imageAltKey: "project.image.one",
      githubUrl: "https://github.com/azher-devs/Student-Management-System",
      youtubeUrl: "https://youtu.be/9AqC1JDK598?si=rj4etM1C9XWKPT0w",
    },
    {
      id: "project-three",
      title: "Habit Tracker",
      titleKey: "project.three.title",
      technologies: [
        "Flutter",
        "Dart",
        "Riverpod",
        "Drift",
        "SQLite",
        "GoRouter",
        "Flutter Quill",
        "FL Chart",
        "Archive",
        "File Picker",
        "Path Provider",
        "UUID",
        "Intl",
        "Flutter Localization",
      ],
      categories: ["mobile-applications"],
      image: "./assets/images/habit-tracker-showcase-card.webp",
      detailImage: "./assets/images/habit-tracker-showcase-detail.webp",
      imageWidth: 768,
      imageHeight: 432,
      detailImageWidth: 1200,
      detailImageHeight: 675,
      imageAltKey: "project.image.three",
      githubUrl: "https://github.com/azher-devs/habit-tracker",
      youtubeUrl: "https://youtube.com/shorts/Q9aArNgEMTI?si=yFn2S4T1EVMBL-Lm",
    },
    {
      id: "project-seven",
      title: "Nizwa Fort Explorer",
      titleKey: "project.seven.title",
      technologies: ["React 19", "TypeScript", "Three.js", "React Three Fiber", "Drei", "Vite"],
      categories: ["web-development"],
      image: "./assets/images/nizwa-fort-explorer-card.webp",
      detailImage: "./assets/images/nizwa-fort-explorer.webp",
      imageWidth: 768,
      imageHeight: 576,
      detailImageWidth: 1200,
      detailImageHeight: 900,
      imageAltKey: "project.image.seven",
      githubUrl: "https://github.com/azher-devs/nizwa-fort-explorer",
      youtubeUrl: "",
    },
    {
      id: "project-six",
      title: "Weather App",
      titleKey: "project.six.title",
      technologies: [
        "React 19",
        "Vite 6",
        "JavaScript (ES6+)",
        "Tailwind CSS 4",
        "Lucide React",
        "Open-Meteo Forecast API",
        "Open-Meteo Geocoding API",
        "BigDataCloud Reverse Geocoding API",
        "Browser Geolocation API",
        "LocalStorage",
      ],
      categories: ["web-development"],
      image: "./assets/images/weather-app-card.webp",
      detailImage: "./assets/images/weather-app.webp",
      imageWidth: 768,
      imageHeight: 512,
      detailImageWidth: 1200,
      detailImageHeight: 800,
      imageAltKey: "project.image.six",
      githubUrl: "https://github.com/azher-devs/weather-app",
      youtubeUrl: "",
    },
  ];
})();
;
/* src/data/translations.en.js */
window.portfolioTranslations = window.portfolioTranslations || {};
window.portfolioTranslations.en = {
  strings: {
    pageTitle: "Al Azher Al Kindi | Full-Stack Software Engineer",
    metaDescription: "Al Azher Al Kindi's portfolio showcasing full-stack software engineering skills and projects in C#, ASP.NET Core, React, Flutter, and SQL Server.",
    primaryNavigation: "Primary navigation",
    mobileNavigation: "Mobile navigation",
    mobileNavigationLinks: "Mobile navigation links",
    footerNavigation: "Footer navigation",
    socialLinks: "Social links",
    "drawer.preferences": "Appearance and language",
    "language.switchToArabic": "Switch language to Arabic",
    "language.switchToEnglish": "Switch language to English",
    "theme.switchToDark": "Switch to dark mode",
    "theme.switchToLight": "Switch to light mode",
    "theme.darkMode": "Dark Mode",
    "theme.lightMode": "Light Mode",
    "menu.open": "Open menu",
    "menu.close": "Close menu",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.backToTop": "Back to top",
    "nav.skipToContent": "Skip to main content",
    "social.github": "GitHub profile",
    "social.linkedin": "LinkedIn profile",
    "social.githubTitle": "Visit GitHub profile",
    "social.linkedinTitle": "Visit LinkedIn profile",
    "hero.greeting": "Hello, I’m",
    "hero.name": "<span>Al Azher</span> Al Kindi",
    "hero.role": "<span class=\"hero-role-accent\">Full-Stack</span> Software Engineer",
    "hero.summary": "Designing and building maintainable full-stack web, mobile, and desktop applications with C#, ASP.NET Core, React, Flutter, and SQL Server.",
    "hero.projects": "View Projects",
    "hero.contact": "Contact Me",
    "hero.portrait": "Al Azher Al Kindi in traditional Omani dress",
    "about.title": "About Me",
    "about.heading": "More About Me",
    "about.body": "I’m a <strong>Software Engineering</strong> graduate with a passion for <strong>Full-Stack Development</strong>. I enjoy building modern, reliable, and user-focused applications, turning ideas into practical solutions with clean architecture and maintainable code.",
    "about.card.education.title": "Education",
    "about.card.education.line1": "Software Engineering",
    "about.card.education.line2": "(2021 – 2026)",
    "about.card.internship.title": "Internship",
    "about.card.internship.line1": "Sultan Qaboos University",
    "about.card.internship.line2": "(8 Weeks)",
    "about.card.location.title": "Location",
    "about.card.location.line1": "Muscat, Oman",
    "about.card.focus.title": "Focus",
    "about.card.focus.line1": "Full-Stack Development",
    "about.techListLabel": "Core technologies",
    "about.andMore": "and more...",
    "experience.title": "Experience",
    "experience.intro": "Practical experience in software development and real-world projects.",
    "experience.role": "Software Engineering Trainee",
    "experience.organization": "Sultan Qaboos University (SQU)",
    "experience.department": "Information Systems Center – Web and E-Services Department",
    "experience.type": "Internship",
    "experience.duration": "8 Weeks",
    "experience.contributions": "Key Contributions",
    "experience.contribution.one": "Developed mobile application interfaces using Flutter and Dart.",
    "experience.contribution.two": "Implemented state management using Riverpod.",
    "experience.contribution.three": "Integrated REST APIs using Dio.",
    "experience.contribution.four": "Added barcode scanning for device identification.",
    "experience.contribution.five": "Supported Arabic and English localization.",
    "experience.technologies": "Technologies",
    "experience.restApi": "REST API",
    "experience.localization": "Localization",
    "experience.description": "Contributed to the development of an ITSM Device Registration mobile application designed to simplify employee device registration and management.",
    "experience.relatedProject": "View Related Project",
    "skills.title": "Skills",
    "skills.intro": "Technologies and tools I work with to build modern and scalable applications.",
    "skills.languages": "Languages",
    "skills.frontendMobile": "Frontend & Mobile",
    "skills.backendData": "Backend & Databases",
    "skills.devopsAi": "DevOps & AI Tooling",
    "projects.kicker": "My Recent Work",
    "projects.title": "Projects",
    "projects.filter.label": "Filter projects by category",
    "projects.category.all": "All",
    "projects.category.web": "Web Development",
    "projects.category.desktop": "Desktop Applications",
    "projects.category.mobile": "Mobile Applications",
    "projects.empty": "There are no projects in this category yet. Try another category.",
    "projects.emptyTitle": "No projects in this category yet",
    "projects.resetFilter": "Show All Projects",
    "projects.results": "Showing {visibleCount} of {totalCount} projects.",
    "projects.showMore": "Show More Projects",
    "projects.showLess": "Show Less",
    "projects.moreCount": "{count} more projects",
    "projects.moreCount.one": "{count} more project",
    "projects.watchYoutube": "Watch on YouTube",
    "projects.featured": "Featured",
    "projects.viewDetails": "View Details",
    "project.card.one": "View details for Student Management System",
    "project.card.two": "View details for ITSM Device Registration System",
    "project.card.three": "View details for Habit Tracker",
    "project.card.five": "View details for Online Bookstore",
    "project.card.six": "View details for Weather App",
    "project.card.seven": "View details for Nizwa Fort Explorer",
    "project.github.one": "GitHub repository for Student Management System",
    "project.github.two": "GitHub repository for ITSM Device Registration System",
    "project.github.three": "GitHub repository for Habit Tracker",
    "project.github.five": "GitHub repository for Online Bookstore",
    "project.github.six": "GitHub repository for Weather App",
    "project.github.seven": "GitHub repository for Nizwa Fort Explorer",
    "project.githubRepository": "GitHub repository",
    "project.githubRepositoryTitle": "Visit GitHub repository",
    "project.image.one": "Student Management System dashboard screenshot",
    "project.image.two": "ITSM Device Registration System mobile app screens",
    "project.image.three": "Habit Tracker mobile application showcase",
    "project.image.five": "Online bookstore catalog, shopping cart, and admin dashboard illustration",
    "project.image.six": "Weather App dashboard and mobile forecast illustration",
    "project.image.seven": "Nizwa Fort Explorer interface preview",
    "project.one.title": "Student Management System",
    "project.two.title": "ITSM Device Registration System",
    "project.three.title": "Habit Tracker",
    "project.five.title": "Online Bookstore",
    "project.six.title": "Weather App",
    "project.seven.title": "Nizwa Fort Explorer",
    "project.one.card": "A Windows desktop application for managing student records, course grades, and average grades, with local Excel data storage.",
    "project.two.card": "A Flutter mobile application for registering employee devices, verifying assignments, scanning barcodes, and managing device assignments through a simple workflow.",
    "project.three.card": "An offline Flutter app for tracking daily habits and goals, with monthly calendars, detailed statistics, daily notes, and local backup and restore.",
    "project.five.card": "An online bookstore built with ASP.NET Core MVC, featuring book browsing, search and category filtering, a session-based shopping cart, guest checkout, order tracking, and an admin dashboard for managing books, categories, and orders.",
    "project.six.card": "A modern and responsive weather application built with React and Tailwind CSS, providing real-time weather information, city search, hourly forecasts, and a 7-day forecast.",
    "project.seven.card": "A bilingual interactive 3D explorer for Nizwa Fort, built with React, TypeScript, and Three.js.",
    "contact.title": "Contact Me",
    "contact.subtitle": "Open to full-stack software engineering opportunities and technical collaborations. Let’s connect.",
    "contact.copyEmail": "Copy email",
    "contact.copied": "Copied!",
    "contact.copyFailed": "Could not copy email",
    "footer.credit": "© 2026 Al Azher Al Kindi. All rights reserved.",
    "modal.close": "Close project details",
    "modal.overview": "Overview",
    "modal.projectTitlePlaceholder": "Project title",
    "modal.technologies": "Technologies",
    "modal.features": "Key Features",
    "modal.architecture": "Architecture",
    "modal.projectPreview": "preview",
  },
  languageOption: "عربي",
  projects: {
    "project-one": {
      description: "Student Management System is a Windows desktop application built with C# and Windows Forms. It allows users to manage student records and their course grades, search for students, calculate average grades, and save data locally in an Excel workbook.",
      features: [
        "Add, edit, and delete student records.",
        "Search students by student ID, full name, or major.",
        "Manage course grades for each student.",
        "Validate required student fields and enforce unique student IDs when adding students.",
        "Validate grades within the range of 0–100.",
        "Calculate and display each student's average grade.",
        "Save and load student and grade data from a local Excel workbook.",
        "Display validation, loading, and saving error messages.",
      ],
      architecture: [
        "Presentation Layer — Windows Forms UI.",
        "Business Layer — StudentService and GradeService.",
        "Data Access Layer — ExcelManager using ClosedXML.",
      ],
    },
    "project-two": {
      description: "ITSM Device Registration System is a Flutter mobile application designed to help IT departments register and manage employee device assignments. It supports device lookup using tag numbers, employee verification, barcode scanning, and adding or removing device assignments through a simple mobile workflow.",
      features: [
        "Login and device registration workflow.",
        "Device lookup using Tag Number.",
        "Employee verification using Employee ID.",
        "Display device and employee details after validation.",
        "Barcode scanning using the camera and Google ML Kit.",
        "Add and remove device assignments.",
        "English and Arabic localization.",
        "Light and Dark themes.",
        "Persisted language and appearance preferences.",
        "Demo mode for reviewing the UI without a backend.",
      ],
      architecture: [
        "Architecture pattern: MVC-style layered architecture with the Repository Pattern, Service Layer, and Riverpod for state management and dependency injection.",
        "Presentation Layer — views and reusable widgets.",
        "Controller Layer — registration state, validation, loading, errors, and assignment actions.",
        "Repository Layer — abstracts the data source and provides demo and REST API implementations.",
        "Service Layer — builds API operations.",
        "Transport Layer — Dio HTTP client communicating with a REST API.",
      ],
    },
    "project-three": {
      description: "Habit Tracker is an offline-first Flutter application that helps users organize personal goals into folders and track daily progress. It provides monthly calendars, daily status tracking, rich-text notes, statistics, and local data backup and restore.",
      features: [
        "Create, edit, organize, archive, and restore goal folders.",
        "Track daily progress using a monthly calendar.",
        "Mark days as completed or missed.",
        "Add rich-text daily notes.",
        "View monthly completion rates and current/longest streaks.",
        "Review weekly and monthly statistics.",
        "Compare performance with the previous month.",
        "Back up and restore local data using ZIP files.",
        "Switch between Arabic and English.",
        "Choose light or dark appearance.",
        "Store data locally without requiring an account or backend.",
      ],
      architecture: [
        "The application follows a feature-based architecture with a clear separation between presentation, state management, data access, domain logic, and backup operations.",
        "Presentation Layer: Flutter screens and reusable widgets.",
        "State Management: Riverpod providers and reactive database streams.",
        "Data Access Layer: Feature repositories and Drift database queries.",
        "Domain Logic: Services for date handling, completion rates, streaks, and statistics.",
        "Backup Layer: ZIP backup validation, export, and transactional restore.",
      ],
    },
    "project-five": {
      description: "An online bookstore built with ASP.NET Core MVC, featuring book browsing, search and category filtering, a session-based shopping cart, guest checkout, order tracking, and an admin dashboard for managing books, categories, and orders.",
      features: [
        "Browse, search, and filter books by category.",
        "View book details and manage the shopping cart.",
        "Place orders as a guest without creating an account.",
        "Track orders using an order number and tracking code.",
        "View catalog and order counts in the admin dashboard.",
        "Add, edit, and delete books and categories.",
        "Review orders and update their status in the role-protected admin area.",
        "Use a session-based cart with stock validation during checkout.",
        "Manage database schema changes with Entity Framework Core migrations.",
      ],
      architecture: [
        "Backend — C# and ASP.NET Core MVC controllers coordinate requests and application operations.",
        "Frontend — Razor Views, HTML, CSS, Bootstrap, JavaScript, and jQuery render the storefront and admin interfaces.",
        "Database — Entity Framework Core accesses SQL Server for catalog, order, and Identity data.",
        "Architecture — MVC controllers return Razor Views; shared helpers support storefront and order tracking.",
        "Session — Guest shopping cart contents are stored in ASP.NET Core session.",
      ],
    },
    "project-seven": {
      description: "A bilingual interactive 3D explorer for Nizwa Fort. Explore a procedurally built fort model, select sections to learn more, and review historical context with linked references.",
      features: [
        "Explore a procedurally built 3D fort model with mouse, touch, and camera controls.",
        "Rotate, zoom, and reset the view; toggle automatic rotation and model hotspots.",
        "Select fort sections to read descriptions, topics, notes, and references.",
        "Switch between Arabic and English with right-to-left and left-to-right layouts.",
      ],
      architecture: [
        "React and TypeScript application built with Vite.",
        "Three.js scene rendered with React Three Fiber and Drei.",
        "The fort model is generated locally in code as an educational visualization.",
      ],
    },
    "project-six": {
      description: "A modern and responsive weather application built with React and Tailwind CSS, providing real-time weather information, city search, hourly forecasts, and a 7-day forecast.",
      features: [
        "Displays real-time weather conditions including humidity, wind speed, pressure, and UV index.",
        "Provides city search with autocomplete and browser geolocation lookup.",
        "Renders 24-hour hourly forecasts and a 7-day daily weather outlook.",
        "Supports saving favorite cities in LocalStorage and switching between Celsius and Fahrenheit.",
        "Adapts cleanly across desktop and mobile screen sizes.",
      ],
      architecture: [
        "Presentation Layer — renders the weather dashboard and interactive controls.",
        "Business Logic Layer — coordinates search, forecasts, favorites, units, and geolocation.",
        "Data Access Layer — retrieves weather and location data from Open-Meteo and BigDataCloud APIs and persists favorites in LocalStorage.",
      ],
    },
  },
};
;
/* src/scripts/i18n.js */
(() => {
  const Portfolio = (window.Portfolio = window.Portfolio || {});
  const STORAGE_KEY = "portfolio-language";
  const AR_CATALOG_SRC = "./src/data/translations.ar.js?v=portfolio-redesign-20261222";
  const AR_FONT_HREF = "https://fonts.googleapis.com/css2?family=Alexandria:wght@400..800&display=swap";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pageDescription = document.querySelector('meta[name="description"]');
  const languageToggle = document.querySelector("#language-toggle");
  const languageToggleLabel = document.querySelector("#language-toggle-label");
  const mobileLanguageToggle = document.querySelector("#mobile-language-toggle");
  const mobileLanguageLabel = document.querySelector("#mobile-language-label");
  const menuToggle = document.querySelector("#menu-toggle");
  const mainContent = document.querySelector("main");

  let langSwitchTimeout = null;
  let arCatalogPromise = null;

  function getCatalog() {
    return window.portfolioTranslations;
  }

  function getSavedLanguage() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "ar" ? "ar" : "en";
    } catch {
      return "en";
    }
  }

  let currentLanguage = getSavedLanguage();

  function getLanguage() {
    return currentLanguage;
  }

  function translate(key) {
    const catalog = getCatalog();
    return catalog?.[currentLanguage]?.strings?.[key] || catalog?.en?.strings?.[key] || key;
  }

  function getLocalizedProject(projectId) {
    const catalog = getCatalog();
    return catalog?.[currentLanguage]?.projects?.[projectId] || catalog?.en?.projects?.[projectId];
  }

  function ensureArabicFontLoaded() {
    if (document.getElementById("font-ar-stylesheet")) return;
    const link = document.createElement("link");
    link.id = "font-ar-stylesheet";
    link.rel = "stylesheet";
    link.media = "print";
    link.onload = () => {
      link.media = "all";
    };
    link.href = AR_FONT_HREF;
    document.head.appendChild(link);
  }

  function loadArabicCatalog() {
    if (getCatalog()?.ar) return Promise.resolve(true);
    if (arCatalogPromise) return arCatalogPromise;

    arCatalogPromise = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = AR_CATALOG_SRC;
      script.async = true;
      script.onload = () => resolve(Boolean(getCatalog()?.ar));
      script.onerror = () => {
        arCatalogPromise = null;
        resolve(false);
      };
      document.head.appendChild(script);
    });

    return arCatalogPromise;
  }

  function commitLanguage(language, persist) {
    const catalog = getCatalog();
    if (!catalog?.[language]) {
      delete document.documentElement.dataset.langHydrating;
      return;
    }

    currentLanguage = language === "ar" ? "ar" : "en";
    const { strings, languageOption } = catalog[currentLanguage];
    const switchLanguageKey = currentLanguage === "en" ? "language.switchToArabic" : "language.switchToEnglish";

    if (persist && mainContent && !prefersReducedMotion.matches) {
      window.clearTimeout(langSwitchTimeout);
      mainContent.classList.add("is-lang-switching");
    }

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    document.title = strings.pageTitle;
    if (pageDescription) pageDescription.content = strings.metaDescription;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = translate(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      element.innerHTML = translate(element.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", translate(element.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      element.title = translate(element.dataset.i18nTitle);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      element.alt = translate(element.dataset.i18nAlt);
    });

    const targetLangAttr = currentLanguage === "en" ? "ar" : "en";
    if (languageToggleLabel) {
      languageToggleLabel.textContent = languageOption;
      languageToggleLabel.lang = targetLangAttr;
    }
    languageToggle?.setAttribute("aria-label", translate(switchLanguageKey));

    if (mobileLanguageLabel) {
      mobileLanguageLabel.textContent = languageOption;
      mobileLanguageLabel.lang = targetLangAttr;
    }
    mobileLanguageToggle?.setAttribute("aria-label", translate(switchLanguageKey));

    menuToggle?.setAttribute(
      "aria-label",
      translate(menuToggle.getAttribute("aria-expanded") === "true" ? "menu.close" : "menu.open")
    );

    Portfolio.ui?.syncCopyEmailTranslation?.();
    Portfolio.projects?.onLanguageChanged?.();

    delete document.documentElement.dataset.langHydrating;

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, currentLanguage);
      } catch {
        // Language still applies for the active session when storage is unavailable.
      }

      if (mainContent && !prefersReducedMotion.matches) {
        langSwitchTimeout = window.setTimeout(() => {
          mainContent.classList.remove("is-lang-switching");
        }, 220);
      }
    }

    window.dispatchEvent(new CustomEvent("portfolio:language-changed", { detail: { language: currentLanguage } }));
  }

  function applyLanguage(language, persist = true) {
    const nextLang = language === "ar" ? "ar" : "en";

    if (nextLang === "ar") {
      ensureArabicFontLoaded();
      if (!getCatalog()?.ar) {
        loadArabicCatalog().then((loaded) => {
          commitLanguage(loaded ? "ar" : "en", persist);
        });
        return;
      }
    }

    commitLanguage(nextLang, persist);
  }

  function init() {
    languageToggle?.addEventListener("click", () => {
      applyLanguage(currentLanguage === "en" ? "ar" : "en");
    });

    mobileLanguageToggle?.addEventListener("click", () => {
      applyLanguage(currentLanguage === "en" ? "ar" : "en");
    });

    applyLanguage(currentLanguage, false);
  }

  Portfolio.i18n = {
    init,
    getLanguage,
    translate,
    getLocalizedProject,
    applyLanguage,
  };
})();
;
/* src/scripts/theme.js */
(() => {
  const Portfolio = (window.Portfolio = window.Portfolio || {});
  const STORAGE_KEY = "portfolio-theme";
  const THEME_COLORS = {
    light: "#fffaf0",
    dark: "#111315",
  };
  const REVEAL_DURATION_MS = 520;
  const FALLBACK_DURATION_MS = 520;

  const root = document.documentElement;
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const colorSchemeMedia = window.matchMedia("(prefers-color-scheme: dark)");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const themeToggle = document.querySelector("#theme-toggle");
  const mobileThemeToggle = document.querySelector("#mobile-theme-toggle");
  const mobileThemeLabel = document.querySelector("#mobile-theme-label");

  let transitionTimeout = null;
  let vtSafetyTimeout = null;
  let activeViewTransition = null;
  let activeVtIconEl = null;

  const t = (key, fallback) => {
    const translated = Portfolio.i18n?.translate?.(key);
    return translated && translated !== key ? translated : fallback;
  };

  function getSavedTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "dark" || saved === "light" ? saved : null;
    } catch {
      return null;
    }
  }

  function resolveInitialTheme() {
    const attrTheme = root.dataset.theme;
    if (attrTheme === "dark" || attrTheme === "light") return attrTheme;
    const saved = getSavedTheme();
    if (saved) return saved;
    return colorSchemeMedia.matches ? "dark" : "light";
  }

  let currentTheme = resolveInitialTheme();

  function getTheme() {
    return currentTheme;
  }

  function syncToggleUI() {
    const isDark = currentTheme === "dark";
    const actionLabel = isDark
      ? t("theme.switchToLight", "Switch to light mode")
      : t("theme.switchToDark", "Switch to dark mode");
    const mobileText = isDark
      ? t("theme.lightMode", "Light Mode")
      : t("theme.darkMode", "Dark Mode");

    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", actionLabel);
      themeToggle.title = actionLabel;
    }

    if (mobileThemeToggle) {
      mobileThemeToggle.setAttribute("aria-pressed", String(isDark));
      mobileThemeToggle.setAttribute("aria-label", actionLabel);
    }

    if (mobileThemeLabel) {
      mobileThemeLabel.textContent = mobileText;
    }
  }

  function commitThemeState(nextTheme, { persist = false } = {}) {
    currentTheme = nextTheme;
    root.dataset.theme = nextTheme;
    root.style.colorScheme = nextTheme;

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", THEME_COLORS[nextTheme]);
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, nextTheme);
      } catch {
        // Theme still applies for the active session when storage is unavailable.
      }
    }

    syncToggleUI();
    window.dispatchEvent(new CustomEvent("portfolio:theme-changed", { detail: { theme: nextTheme } }));
  }

  function cleanupViewTransition() {
    window.clearTimeout(vtSafetyTimeout);
    vtSafetyTimeout = null;
    root.classList.remove("theme-vt-active");
    root.style.removeProperty("--vt-x");
    root.style.removeProperty("--vt-y");
    root.style.removeProperty("--vt-r");
    if (activeVtIconEl) {
      delete activeVtIconEl.dataset.themeVtIcon;
      activeVtIconEl = null;
    }
  }

  function getRevealOrigin(triggerEl) {
    const target = triggerEl instanceof Element ? triggerEl : themeToggle;
    if (target) {
      const rect = target.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        return {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      }
    }
    return {
      x: window.innerWidth / 2,
      y: 40,
    };
  }

  function applyWithFallbackTransition(nextTheme, { persist = false } = {}) {
    window.clearTimeout(transitionTimeout);
    root.classList.add("theme-transitioning");
    commitThemeState(nextTheme, { persist });
    transitionTimeout = window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
      transitionTimeout = null;
    }, FALLBACK_DURATION_MS);
  }

  function applyWithCircularReveal(nextTheme, { persist = false, triggerEl = null } = {}) {
    if (activeViewTransition && typeof activeViewTransition.skipTransition === "function") {
      try {
        activeViewTransition.skipTransition();
      } catch {
        // Ignore if transition already finished.
      }
    }

    window.clearTimeout(transitionTimeout);
    root.classList.remove("theme-transitioning");
    cleanupViewTransition();

    const { x, y } = getRevealOrigin(triggerEl);
    const viewportW = Math.max(window.innerWidth, document.documentElement.clientWidth);
    const viewportH = Math.max(window.innerHeight, document.documentElement.clientHeight);
    const endRadius = Math.ceil(
      Math.hypot(Math.max(x, viewportW - x), Math.max(y, viewportH - y))
    ) + 4;

    root.style.setProperty("--vt-x", `${x.toFixed(1)}px`);
    root.style.setProperty("--vt-y", `${y.toFixed(1)}px`);
    root.style.setProperty("--vt-r", `${endRadius}px`);

    const iconStage = triggerEl instanceof Element ? triggerEl.querySelector(".theme-icon-stage") : null;
    if (iconStage) {
      iconStage.dataset.themeVtIcon = "true";
      activeVtIconEl = iconStage;
    }

    root.classList.add("theme-vt-active");

    let transition;
    try {
      transition = document.startViewTransition(() => {
        commitThemeState(nextTheme, { persist });
      });
    } catch {
      cleanupViewTransition();
      applyWithFallbackTransition(nextTheme, { persist });
      return;
    }

    activeViewTransition = transition;
    transition.ready?.catch(() => {});
    transition.updateCallbackDone?.catch(() => {});
    vtSafetyTimeout = window.setTimeout(() => {
      if (activeViewTransition === transition) {
        try {
          transition.skipTransition?.();
        } catch {
          // Ignore if already finished.
        }
        activeViewTransition = null;
        cleanupViewTransition();
      }
    }, REVEAL_DURATION_MS + 350);

    transition.finished
      .catch(() => {})
      .finally(() => {
        if (activeViewTransition === transition) {
          activeViewTransition = null;
          cleanupViewTransition();
        }
      });
  }

  function applyTheme(theme, { persist = false, animate = false, triggerEl = null } = {}) {
    const nextTheme = theme === "dark" ? "dark" : "light";

    if (!animate || prefersReducedMotion.matches || nextTheme === currentTheme) {
      cleanupViewTransition();
      commitThemeState(nextTheme, { persist });
      return;
    }

    const canUseViewTransition =
      typeof document.startViewTransition === "function" &&
      document.visibilityState === "visible" &&
      triggerEl instanceof Element;

    if (canUseViewTransition) {
      applyWithCircularReveal(nextTheme, { persist, triggerEl });
      return;
    }

    applyWithFallbackTransition(nextTheme, { persist });
  }

  function toggleTheme(triggerEl = null) {
    const resolvedTrigger =
      triggerEl instanceof Event ? triggerEl.currentTarget : triggerEl;
    applyTheme(currentTheme === "dark" ? "light" : "dark", {
      persist: true,
      animate: true,
      triggerEl: resolvedTrigger,
    });
  }

  function init() {
    themeToggle?.addEventListener("click", (event) => toggleTheme(event.currentTarget));
    mobileThemeToggle?.addEventListener("click", (event) => toggleTheme(event.currentTarget));

    const handleSystemThemeChange = (event) => {
      if (getSavedTheme() !== null) return;
      applyTheme(event.matches ? "dark" : "light", { persist: false, animate: true });
    };

    if (typeof colorSchemeMedia.addEventListener === "function") {
      colorSchemeMedia.addEventListener("change", handleSystemThemeChange);
    } else if (typeof colorSchemeMedia.addListener === "function") {
      colorSchemeMedia.addListener(handleSystemThemeChange);
    }

    window.addEventListener("portfolio:language-changed", syncToggleUI);
    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      const next = event.newValue === "dark" || event.newValue === "light"
        ? event.newValue
        : colorSchemeMedia.matches
          ? "dark"
          : "light";
      applyTheme(next, { persist: false, animate: false });
    });

    commitThemeState(currentTheme, { persist: false });
  }

  Portfolio.theme = {
    init,
    getTheme,
    setTheme: (theme, options) => applyTheme(theme, options),
    toggleTheme,
    syncLabels: syncToggleUI,
  };
})();
;
/* src/scripts/ui.js */
(() => {
  const Portfolio = (window.Portfolio = window.Portfolio || {});

  const menuToggle = document.querySelector("#menu-toggle");
  const mobileMenu = document.querySelector("#mobile-menu");
  const mobileMenuPanel = mobileMenu?.querySelector(".mobile-menu");
  const mobileMenuClose = document.querySelector("#mobile-menu-close");
  const mobileMenuOverlay = mobileMenu?.querySelector(".mobile-menu-overlay");
  const mobileMenuLinks = [...document.querySelectorAll("[data-menu-link]")];
  const backToTopButton = document.querySelector("#back-to-top");
  const siteHeader = document.querySelector("#site-header");
  const scrollProgressBar = document.querySelector("#scroll-progress-bar");
  const copyEmailButton = document.querySelector("#copy-email");
  const contactEmail = document.querySelector("#contact-email");
  const copyEmailIcon = document.querySelector(".copy-email-icon");
  const copySuccessIcon = document.querySelector(".copy-success-icon");
  const copyEmailFeedback = document.querySelector("#copy-email-feedback");
  const revealElements = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const lockedBodyStyles = {};
  let lockedScrollY = 0;
  let lastFocusedElement = null;
  let copyEmailFeedbackTimeout = null;
  let mobileMenuCloseTimeout = null;
  let mobileMenuOpenFrame = null;

  const t = (key) => Portfolio.i18n.translate(key);

  // ---------------------------------------------------------------------------
  // Scroll Lock & Focus Restoration
  // ---------------------------------------------------------------------------
  function saveLastFocus(element = document.activeElement) {
    lastFocusedElement = element;
  }

  function resetHorizontalScroll() {
    if (window.scrollX !== 0) {
      window.scrollTo(0, window.scrollY);
    }
  }

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? Math.min(Math.max(scrollTop / scrollableHeight, 0), 1) : 0;
    const degrees = progress * 360;

    if (scrollProgressBar) {
      scrollProgressBar.style.transform = `scaleX(${progress})`;
    }
    siteHeader?.classList.toggle("is-scrolled", scrollTop > 18);
    backToTopButton?.style.setProperty("--progress-value", `${degrees}deg`);
    backToTopButton?.classList.toggle("is-visible", scrollTop > 260);
  }

  function restoreLockedScrollPosition() {
    const previousScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, lockedScrollY);
    document.documentElement.style.scrollBehavior = previousScrollBehavior;
    updateScrollProgress();
  }

  function lockBackgroundScroll() {
    if (document.body.dataset.scrollLocked === "true") return;

    lockedScrollY = window.scrollY;
    lockedBodyStyles.position = document.body.style.position;
    lockedBodyStyles.top = document.body.style.top;
    lockedBodyStyles.left = document.body.style.left;
    lockedBodyStyles.right = document.body.style.right;
    lockedBodyStyles.width = document.body.style.width;
    lockedBodyStyles.paddingRight = document.body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.documentElement.classList.add("overflow-hidden");
    document.body.classList.add("overflow-hidden");
    document.body.style.position = "fixed";
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    document.body.dataset.scrollLocked = "true";
  }

  function unlockBackgroundScroll() {
    if (document.body.dataset.scrollLocked !== "true") return;

    document.documentElement.classList.remove("overflow-hidden");
    document.body.classList.remove("overflow-hidden");
    document.body.style.position = lockedBodyStyles.position || "";
    document.body.style.top = lockedBodyStyles.top || "";
    document.body.style.left = lockedBodyStyles.left || "";
    document.body.style.right = lockedBodyStyles.right || "";
    document.body.style.width = lockedBodyStyles.width || "";
    document.body.style.paddingRight = lockedBodyStyles.paddingRight || "";
    delete document.body.dataset.scrollLocked;

    restoreLockedScrollPosition();
  }

  function restoreLastFocus() {
    if (!lastFocusedElement) return;

    try {
      lastFocusedElement.focus({ preventScroll: true });
    } catch {
      lastFocusedElement.focus();
    }

    restoreLockedScrollPosition();
  }

  // ---------------------------------------------------------------------------
  // Mobile Navigation Drawer
  // ---------------------------------------------------------------------------
  function setMobileMenuOpen(isOpen, { restoreFocus = true } = {}) {
    if (!mobileMenu || !menuToggle || !mobileMenuPanel) return;

    if (isOpen) {
      if (!mobileMenu.hidden) return;
      window.clearTimeout(mobileMenuCloseTimeout);
      window.cancelAnimationFrame(mobileMenuOpenFrame);
      saveLastFocus();
      mobileMenu.hidden = false;
      mobileMenu.setAttribute("aria-hidden", "false");
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", t("menu.close"));
      lockBackgroundScroll();
      mobileMenuOpenFrame = requestAnimationFrame(() => {
        if (!mobileMenu.hidden) mobileMenu.classList.add("is-open");
        mobileMenuOpenFrame = null;
      });
      mobileMenuClose?.focus({ preventScroll: true });
      return;
    }

    if (mobileMenu.hidden) return;
    window.cancelAnimationFrame(mobileMenuOpenFrame);
    mobileMenuOpenFrame = null;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", t("menu.open"));
    unlockBackgroundScroll();
    if (restoreFocus && lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus({ preventScroll: true });
    }
    window.clearTimeout(mobileMenuCloseTimeout);
    mobileMenuCloseTimeout = window.setTimeout(() => {
      if (!mobileMenu.classList.contains("is-open")) mobileMenu.hidden = true;
    }, 360);
  }

  function setActiveMenuLink(hash = window.location.hash || "#home") {
    mobileMenuLinks.forEach((link) => {
      if (link.hash === hash) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  // ---------------------------------------------------------------------------
  // Copy Email Feedback
  // ---------------------------------------------------------------------------
  function resetCopyEmailFeedback() {
    copyEmailFeedbackTimeout = null;
    if (!copyEmailButton || !copyEmailFeedback) return;

    copyEmailButton.dataset.copyState = "";
    copyEmailButton.setAttribute("aria-label", t("contact.copyEmail"));
    copyEmailButton.title = t("contact.copyEmail");
    copyEmailIcon.hidden = false;
    copySuccessIcon.hidden = true;
    copyEmailFeedback.textContent = "";
    copyEmailFeedback.hidden = true;
  }

  function showCopyEmailFeedback(state) {
    if (!copyEmailButton || !copyEmailFeedback) return;

    window.clearTimeout(copyEmailFeedbackTimeout);
    copyEmailButton.dataset.copyState = state;
    const message = t(state === "success" ? "contact.copied" : "contact.copyFailed");
    copyEmailButton.setAttribute("aria-label", message);
    copyEmailButton.title = message;
    copyEmailIcon.hidden = state === "success";
    copySuccessIcon.hidden = state !== "success";
    copyEmailFeedback.textContent = message;
    copyEmailFeedback.hidden = false;

    if (state === "success") {
      window.dispatchEvent(new CustomEvent("portfolio:email-copied", { detail: { button: copyEmailButton } }));
    }

    copyEmailFeedbackTimeout = window.setTimeout(resetCopyEmailFeedback, 2000);
  }

  function syncCopyEmailTranslation() {
    if (!copyEmailButton?.dataset.copyState || !copyEmailFeedback) return;
    const message = t(copyEmailButton.dataset.copyState === "success" ? "contact.copied" : "contact.copyFailed");
    copyEmailButton.setAttribute("aria-label", message);
    copyEmailButton.title = message;
    copyEmailFeedback.textContent = message;
  }

  // ---------------------------------------------------------------------------
  // Scroll Reveals
  // ---------------------------------------------------------------------------
  function initScrollReveals() {
    const show = (element) => element.classList.add("is-visible");

    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      revealElements.forEach(show);
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            show(entry.target);
            observer.unobserve(entry.target);
          });
        },
        {
          rootMargin: "0px 0px -2% 0px",
          threshold: 0.01,
        }
      );

      const viewportRevealEdge = window.innerHeight * 1.05;
      revealElements.forEach((element) => {
        if (element.getBoundingClientRect().top < viewportRevealEdge) {
          show(element);
        } else {
          revealObserver.observe(element);
        }
      });
    }

    document.documentElement.classList.add("reveal-ready");
  }

  // ---------------------------------------------------------------------------
  // Global Keyboard Navigation & Focus Traps
  // ---------------------------------------------------------------------------
  function trapFocus(event, container, selector) {
    const focusable = container.querySelectorAll(selector);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!first) {
      event.preventDefault();
      return;
    }

    if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  function init() {
    menuToggle?.addEventListener("click", () => setMobileMenuOpen(true));
    mobileMenuClose?.addEventListener("click", () => setMobileMenuOpen(false));
    mobileMenuOverlay?.addEventListener("click", () => setMobileMenuOpen(false));

    mobileMenu?.addEventListener("transitionend", (event) => {
      const isDrawerEnd = event.target === mobileMenuPanel && event.propertyName === "transform";
      const isOverlayEnd = event.target === mobileMenuOverlay && event.propertyName === "opacity";
      if ((!isDrawerEnd && !isOverlayEnd) || mobileMenu.classList.contains("is-open")) return;
      window.clearTimeout(mobileMenuCloseTimeout);
      mobileMenu.hidden = true;
    });

    setActiveMenuLink();
    window.addEventListener("hashchange", () => setActiveMenuLink());

    mobileMenuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setActiveMenuLink(link.hash);
        setMobileMenuOpen(false, { restoreFocus: false });
      });
    });

    mobileMenu?.querySelector("[data-menu-close]")?.addEventListener("click", () => {
      setMobileMenuOpen(false, { restoreFocus: false });
    });

    copyEmailButton?.addEventListener("click", async () => {
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
        await navigator.clipboard.writeText(contactEmail.textContent.trim());
        showCopyEmailFeedback("success");
      } catch {
        showCopyEmailFeedback("failure");
      }
    });

    backToTopButton?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (mobileMenu && !mobileMenu.hidden) {
          setMobileMenuOpen(false);
          return;
        }
        Portfolio.projects?.closeModal?.();
        return;
      }

      if (event.key !== "Tab") return;

      if (mobileMenu && !mobileMenu.hidden && mobileMenuPanel) {
        trapFocus(event, mobileMenuPanel, "a[href], button:not([disabled])");
        return;
      }

      const modalEl = Portfolio.projects?.getOpenModalElement?.();
      if (modalEl) {
        trapFocus(
          event,
          modalEl,
          'button:not([disabled]), a[href]:not([aria-disabled="true"]), [tabindex]:not([tabindex="-1"])'
        );
      }
    });

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) setMobileMenuOpen(false, { restoreFocus: false });
      resetHorizontalScroll();
      updateScrollProgress();
    });
    window.addEventListener("load", resetHorizontalScroll);

    updateScrollProgress();
    initScrollReveals();
  }

  Portfolio.ui = {
    init,
    saveLastFocus,
    lockBackgroundScroll,
    unlockBackgroundScroll,
    restoreLastFocus,
    updateScrollProgress,
    setActiveMenuLink,
    syncCopyEmailTranslation,
  };
})();
;
/* src/scripts/projects.js */
(() => {
  const Portfolio = (window.Portfolio = window.Portfolio || {});

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileProjectsMedia = window.matchMedia("(max-width: 720px)");

  const projectCards = document.querySelectorAll("[data-project-id]");
  const projectFilterButtons = [...document.querySelectorAll("[data-project-filter]")];
  const projectResultsStatus = document.querySelector("#project-results-status");
  const projectShowMore = document.querySelector("#project-show-more");
  const projectHiddenCount = document.querySelector("#project-hidden-count");
  const projectEmptyState = document.querySelector("#project-empty-state");
  const projectResetFilter = document.querySelector("#project-reset-filter");
  const projectDetailsButtons = document.querySelectorAll("[data-project-details]");
  const relatedProjectButton = document.querySelector("[data-related-project]");

  const projectModal = document.querySelector("#project-modal");
  const projectModalClose = document.querySelector("#project-modal-close");
  const projectModalImage = document.querySelector("#project-modal-image");
  const projectModalCategory = document.querySelector("#project-modal-category");
  const projectModalTitle = document.querySelector("#project-modal-title");
  const projectModalDescription = document.querySelector("#project-modal-description");
  const projectModalTechnologies = document.querySelector("#project-modal-technologies");
  const projectModalFeatures = document.querySelector("#project-modal-features");
  const projectModalArchitecture = document.querySelector("#project-modal-architecture");
  const projectModalLayers = document.querySelector("#project-modal-layers");
  const projectModalGithub = document.querySelector("#project-modal-github");
  const projectModalYoutube = document.querySelector("#project-modal-youtube");
  const projectModalYoutubeLabel = projectModalYoutube?.querySelector("[data-modal-youtube-label]");

  let activeProjectId = null;
  let activeProjectCategory = "all";
  let projectsExpanded = false;
  let projectModalCloseTimeout = null;
  let projectModalOpenFrame = null;

  const getProjectList = () => Portfolio.projectsData || [];
  const t = (key) => Portfolio.i18n.translate(key);

  function getCategoryLabel(project) {
    const key = Portfolio.categoryLabelKeys?.[project?.categories?.[0]];
    return key ? t(key) : "";
  }

  function findProject(projectId) {
    return getProjectList().find((item) => item.id === projectId);
  }

  // ---------------------------------------------------------------------------
  // Card Metadata Enrichment & Filter Pill Counts
  // ---------------------------------------------------------------------------
  function enrichProjectCards() {
    projectCards.forEach((card) => {
      const project = findProject(card.dataset.projectId);
      if (!project) return;

      const heading = card.querySelector("h3");
      let metaRow = card.querySelector(".project-card-meta");
      if (!metaRow && heading) {
        metaRow = document.createElement("div");
        metaRow.className = "project-card-meta";
        heading.insertAdjacentElement("beforebegin", metaRow);
      }

      let badge = metaRow?.querySelector(".project-category-badge");
      if (!badge && metaRow) {
        badge = document.createElement("span");
        badge.className = "project-category-badge";
        metaRow.appendChild(badge);
      }
      if (badge) {
        badge.textContent = getCategoryLabel(project);
      }

      if (project.featured && metaRow) {
        let featuredBadge = metaRow.querySelector(".project-featured-badge");
        if (!featuredBadge) {
          featuredBadge = document.createElement("span");
          featuredBadge.className = "project-featured-badge";
          metaRow.appendChild(featuredBadge);
        }
        featuredBadge.textContent = t("projects.featured");
      }

      const actions = card.querySelector(".project-actions");
      let techList = card.querySelector(".project-card-tech");
      if (!techList && actions) {
        techList = document.createElement("ul");
        techList.className = "project-card-tech";
        techList.setAttribute("dir", "ltr");

        const maxVisible = 4;
        const visibleTechs = project.technologies.slice(0, maxVisible);
        const overflowCount = project.technologies.length - visibleTechs.length;

        visibleTechs.forEach((tech) => {
          const item = document.createElement("li");
          item.textContent = tech;
          techList.appendChild(item);
        });
        if (overflowCount > 0) {
          const more = document.createElement("li");
          more.className = "project-card-tech-more";
          more.textContent = `+${overflowCount}`;
          techList.appendChild(more);
        }

        actions.insertAdjacentElement("beforebegin", techList);
      }
      if (techList) {
        techList.setAttribute("aria-label", t("modal.technologies"));
      }
    });
  }

  function updateFilterCounts() {
    const visibleProjects = getProjectList().filter((project) => project.isVisible !== false);
    document.querySelectorAll("[data-filter-count]").forEach((badge) => {
      const category = badge.dataset.filterCount;
      const count =
        category === "all"
          ? visibleProjects.length
          : visibleProjects.filter((project) => project.categories?.includes(category)).length;
      badge.textContent = String(count);
    });
  }

  // ---------------------------------------------------------------------------
  // Filtering, FLIP Layout Transition & Mobile Pagination
  // ---------------------------------------------------------------------------
  function updateProjectResults({ animate = false } = {}) {
    const allProjects = getProjectList();
    const totalCount = allProjects.filter((project) => project.isVisible !== false).length;
    const shouldAnimate = animate && !prefersReducedMotion.matches;

    const firstRects = new Map();
    if (shouldAnimate) {
      projectCards.forEach((card) => {
        if (!card.hidden) {
          firstRects.set(card, card.getBoundingClientRect());
        }
      });
    }

    const matchingCards = [...projectCards].filter((card) => {
      const project = findProject(card.dataset.projectId);
      return (
        project &&
        project.isVisible !== false &&
        (activeProjectCategory === "all" || project.categories?.includes(activeProjectCategory))
      );
    });

    const isMobile = mobileProjectsMedia.matches;
    const hiddenCount = isMobile ? Math.max(0, matchingCards.length - 3) : 0;
    const showAll = !isMobile || projectsExpanded || hiddenCount === 0;
    const visibleCards = new Set(showAll ? matchingCards : matchingCards.slice(0, 3));

    const newlyVisible = [];
    const keptVisible = [];

    projectCards.forEach((card) => {
      const project = findProject(card.dataset.projectId);
      if (!project) return;

      const matches = visibleCards.has(card);
      const wasHidden = card.hidden;
      card.hidden = !matches;
      card.inert = !matches;

      if (matches) {
        card.removeAttribute("aria-hidden");
        if (shouldAnimate && wasHidden) {
          newlyVisible.push(card);
        } else if (shouldAnimate && !wasHidden && firstRects.has(card)) {
          keptVisible.push(card);
          card.classList.remove("is-filtering-in");
        } else {
          card.classList.remove("is-filtering-in");
        }
      } else {
        card.setAttribute("aria-hidden", "true");
        card.classList.remove("is-filtering-in");
        card.style.removeProperty("--filter-delay");
      }
    });

    if (shouldAnimate) {
      const flipTweens = [];
      keptVisible.forEach((card) => {
        const first = firstRects.get(card);
        const last = card.getBoundingClientRect();
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          card.style.transition = "none";
          card.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          flipTweens.push(card);
        }
      });

      if (flipTweens.length > 0) {
        document.body.offsetHeight;
        requestAnimationFrame(() => {
          flipTweens.forEach((card) => {
            card.style.transition = "transform 0.52s cubic-bezier(0.16, 1, 0.3, 1)";
            card.style.transform = "translate3d(0, 0, 0)";
            const cleanup = () => {
              card.style.removeProperty("transition");
              card.style.removeProperty("transform");
              card.removeEventListener("transitionend", cleanup);
            };
            card.addEventListener("transitionend", cleanup);
            window.setTimeout(cleanup, 600);
          });
        });
      }

      newlyVisible.forEach((card, index) => {
        card.style.setProperty("--filter-delay", `${Math.min(index, 5) * 55}ms`);
        card.classList.add("is-filtering-in");
      });

      if (newlyVisible.length > 0) {
        document.body.offsetHeight;
        requestAnimationFrame(() => {
          newlyVisible.forEach((card) => card.classList.remove("is-filtering-in"));
        });
      }
    }

    const visibleCount = visibleCards.size;
    if (projectResultsStatus) {
      projectResultsStatus.textContent = t("projects.results")
        .replace("{visibleCount}", String(visibleCount))
        .replace("{totalCount}", String(totalCount));
      projectResultsStatus.classList.toggle("is-empty", visibleCount === 0);
    }

    if (projectEmptyState) {
      projectEmptyState.hidden = visibleCount > 0;
    }

    const pagination = document.querySelector("#project-pagination");
    if (pagination && projectShowMore && projectHiddenCount) {
      pagination.hidden = !isMobile || hiddenCount === 0;
      projectShowMore.setAttribute("aria-expanded", String(isMobile && projectsExpanded));
      projectShowMore.querySelector("[data-i18n]").textContent = t(
        projectsExpanded ? "projects.showLess" : "projects.showMore"
      );
      projectShowMore.querySelector("svg").classList.toggle("is-expanded", projectsExpanded);
      const countKey = hiddenCount === 1 ? "projects.moreCount.one" : "projects.moreCount";
      projectHiddenCount.textContent = projectsExpanded ? "" : t(countKey).replace("{count}", String(hiddenCount));
    }

    window.dispatchEvent(new CustomEvent("portfolio:projects-updated"));
  }

  function selectProjectFilter(category) {
    activeProjectCategory = category;
    projectsExpanded = false;
    projectFilterButtons.forEach((filterButton) => {
      const isSelected = filterButton.dataset.projectFilter === category;
      filterButton.classList.toggle("is-selected", isSelected);
      filterButton.setAttribute("aria-pressed", String(isSelected));
    });
    updateProjectResults({ animate: true });
  }

  // ---------------------------------------------------------------------------
  // Project Details Modal
  // ---------------------------------------------------------------------------
  function getValidYoutubeUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;

    try {
      const url = new URL(value.trim());
      if (url.protocol !== "https:" || url.username || url.password || url.port) return null;

      const host = url.hostname.toLowerCase();
      let videoId = "";
      if (host === "youtube.com" || host === "www.youtube.com" || host === "m.youtube.com") {
        if (url.pathname === "/watch") videoId = url.searchParams.get("v") || "";
        else videoId = url.pathname.match(/^\/(?:shorts|embed)\/([\w-]{11})\/?$/)?.[1] || "";
      } else if (host === "youtu.be" || host === "www.youtu.be") {
        videoId = url.pathname.match(/^\/([\w-]{11})\/?$/)?.[1] || "";
      }

      return /^[\w-]{11}$/.test(videoId) ? url.href : null;
    } catch {
      return null;
    }
  }

  function renderProjectDetails(project) {
    const localized = Portfolio.i18n.getLocalizedProject(project.id);
    if (!localized) return;

    projectModalImage.src = project.detailImage || project.image;
    projectModalImage.width = project.detailImageWidth || project.imageWidth || 768;
    projectModalImage.height = project.detailImageHeight || project.imageHeight || 432;
    projectModalImage.loading = "eager";
    projectModalImage.alt = project.imageAltKey
      ? t(project.imageAltKey)
      : `${project.title} ${t("modal.projectPreview")}`;

    if (projectModalCategory) {
      const categoryLabel = getCategoryLabel(project);
      projectModalCategory.textContent = categoryLabel;
      projectModalCategory.hidden = !categoryLabel;
    }

    projectModalTitle.textContent = project.titleKey ? t(project.titleKey) : project.title;
    projectModalDescription.textContent = localized.description;
    projectModalGithub.href = project.githubUrl;
    projectModalGithub.setAttribute("aria-label", t("project.githubRepository"));
    projectModalGithub.title = t("project.githubRepositoryTitle");

    const youtubeUrl = getValidYoutubeUrl(project.youtubeUrl);
    if (youtubeUrl) {
      projectModalYoutube.hidden = false;
      projectModalYoutube.href = youtubeUrl;
      projectModalYoutube.target = "_blank";
      projectModalYoutube.rel = "noopener noreferrer";
      projectModalYoutube.removeAttribute("aria-disabled");
      projectModalYoutube.removeAttribute("tabindex");
      projectModalYoutube.classList.remove("project-button-unavailable");
      projectModalYoutube.title = t("projects.watchYoutube");
      if (projectModalYoutubeLabel) projectModalYoutubeLabel.textContent = t("projects.watchYoutube");
    } else {
      projectModalYoutube.hidden = true;
      projectModalYoutube.removeAttribute("href");
      projectModalYoutube.removeAttribute("target");
      projectModalYoutube.removeAttribute("rel");
      projectModalYoutube.removeAttribute("aria-disabled");
      projectModalYoutube.removeAttribute("tabindex");
      projectModalYoutube.classList.remove("project-button-unavailable");
    }

    projectModalTechnologies.replaceChildren(
      ...project.technologies.map((technology, index) => {
        const tag = document.createElement("span");
        tag.className = "modal-tag";
        tag.style.setProperty("--modal-item-i", String(index));
        tag.dir = "ltr";
        tag.textContent = technology;
        return tag;
      })
    );

    projectModalFeatures.replaceChildren(
      ...localized.features.map((feature, index) => {
        const item = document.createElement("li");
        item.className = "modal-feature";
        item.style.setProperty("--modal-item-i", String(index));
        item.textContent = feature;
        return item;
      })
    );

    const architecture = localized.architecture || [];
    projectModalArchitecture.hidden = architecture.length === 0;
    projectModalLayers.replaceChildren(
      ...architecture.map((layer, index) => {
        const item = document.createElement("li");
        item.className = "arch-layer";
        item.style.setProperty("--modal-item-i", String(index));

        const step = document.createElement("span");
        step.className = "arch-layer-index";
        step.setAttribute("aria-hidden", "true");
        step.textContent = String(index + 1).padStart(2, "0");

        const body = document.createElement("div");
        body.className = "arch-layer-body";

        const separatorMatch = layer.match(/^(.+?)\s*(?:—|:)\s+(.+)$/);
        if (separatorMatch) {
          const titleEl = document.createElement("strong");
          titleEl.className = "arch-layer-title";
          titleEl.textContent = separatorMatch[1].trim();
          const descEl = document.createElement("span");
          descEl.className = "arch-layer-desc";
          descEl.textContent = separatorMatch[2].trim();
          body.append(titleEl, descEl);
        } else {
          const descEl = document.createElement("span");
          descEl.className = "arch-layer-desc";
          descEl.textContent = layer;
          body.append(descEl);
        }

        item.append(step, body);
        return item;
      })
    );
  }

  function setModalOpen(isOpen) {
    if (!projectModal) return;

    window.clearTimeout(projectModalCloseTimeout);
    window.cancelAnimationFrame(projectModalOpenFrame);

    if (isOpen) {
      projectModal.hidden = false;
      projectModal.setAttribute("aria-hidden", "false");
      Portfolio.ui.lockBackgroundScroll();

      if (prefersReducedMotion.matches) {
        projectModal.classList.add("is-open");
      } else {
        projectModalOpenFrame = requestAnimationFrame(() => {
          projectModalOpenFrame = requestAnimationFrame(() => {
            projectModal.classList.add("is-open");
            projectModalOpenFrame = null;
          });
        });
      }
      return;
    }

    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");

    const finalizeClose = () => {
      projectModal.hidden = true;
      Portfolio.ui.unlockBackgroundScroll();
      Portfolio.ui.restoreLastFocus();
    };

    if (prefersReducedMotion.matches) {
      finalizeClose();
    } else {
      projectModalCloseTimeout = window.setTimeout(finalizeClose, 260);
    }
  }

  function openModal(projectId) {
    const project = findProject(projectId);
    if (!project || !projectModal) return;

    activeProjectId = projectId;
    Portfolio.ui.saveLastFocus();
    renderProjectDetails(project);
    setModalOpen(true);
    projectModalClose?.focus();
  }

  function closeModal() {
    if (!projectModal || projectModal.hidden) return;
    setModalOpen(false);
  }

  function getOpenModalElement() {
    return projectModal && !projectModal.hidden ? projectModal : null;
  }

  function onLanguageChanged() {
    enrichProjectCards();
    updateFilterCounts();
    updateProjectResults();

    if (activeProjectId && projectModal && !projectModal.hidden) {
      const activeProject = findProject(activeProjectId);
      if (activeProject) renderProjectDetails(activeProject);
    }
  }

  function init() {
    projectFilterButtons.forEach((button) => {
      button.addEventListener("click", () => selectProjectFilter(button.dataset.projectFilter));
    });

    projectResetFilter?.addEventListener("click", () => {
      selectProjectFilter("all");
      const allButton = projectFilterButtons.find((btn) => btn.dataset.projectFilter === "all");
      allButton?.focus();
    });

    projectShowMore?.addEventListener("click", () => {
      if (!mobileProjectsMedia.matches) return;
      projectsExpanded = !projectsExpanded;
      updateProjectResults({ animate: true });
    });

    mobileProjectsMedia.addEventListener("change", () => {
      projectsExpanded = false;
      updateProjectResults();
    });

    projectCards.forEach((card) => {
      card.addEventListener("click", (event) => {
        if (event.target.closest("a, button")) return;
        openModal(card.dataset.projectId);
      });
    });

    projectDetailsButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const projectCard = button.closest("[data-project-id]");
        openModal(projectCard?.dataset.projectId);
      });
    });

    relatedProjectButton?.addEventListener("click", () => {
      openModal(relatedProjectButton.dataset.relatedProject);
    });

    projectModal?.addEventListener("click", (event) => {
      if (event.target === projectModal || event.target.matches("[data-modal-overlay]")) {
        closeModal();
      }
    });

    projectModalClose?.addEventListener("click", closeModal);
  }

  Portfolio.projects = {
    init,
    openModal,
    closeModal,
    getOpenModalElement,
    onLanguageChanged,
  };
})();
;
/* src/scripts/motion.js */
(() => {
  const Portfolio = (window.Portfolio = window.Portfolio || {});

  function init() {
    const root = document.documentElement;
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const isReducedMotion = () => reducedMotionQuery.matches;
    const hasFinePointer = () => finePointerQuery.matches && !isReducedMotion();

    root.classList.add("motion-ready");

    // -------------------------------------------------------------------------
    // 1. Immediate Hero Launch Hand-Off (zero blocking curtain delay)
    // -------------------------------------------------------------------------
    function activateHero() {
      if (isReducedMotion()) {
        root.classList.add("hero-active");
        return;
      }
      requestAnimationFrame(() => {
        root.classList.add("hero-active");
      });
    }

    // -------------------------------------------------------------------------
    // 2. Stagger Indices & About Highlighter Pen Sequencing
    // -------------------------------------------------------------------------
    function applyStaggerIndices() {
      document.querySelectorAll(".about-intro strong").forEach((el, index) => {
        el.style.setProperty("--hl-index", String(index));
      });

      document.querySelectorAll(".experience-contributions li").forEach((el, index) => {
        el.style.setProperty("--stagger-i", String(index));
      });

      document.querySelectorAll(".experience-badges li").forEach((el, index) => {
        el.style.setProperty("--stagger-i", String(index));
      });

      document.querySelectorAll(".skill-card").forEach((card, index) => {
        card.style.setProperty("--stagger-i", String(index));
        card.querySelectorAll("li").forEach((item, itemIndex) => {
          item.style.setProperty("--item-i", String(itemIndex));
        });
      });

      document.querySelectorAll(".project-card").forEach((card, index) => {
        card.style.setProperty("--stagger-i", String(index));
      });

      document.querySelectorAll(".mobile-menu-links a").forEach((link, index) => {
        link.style.setProperty("--drawer-i", String(index));
      });
    }

    // -------------------------------------------------------------------------
    // 3. Sliding Desktop Navigation Indicator + Section Scroll-Spy
    // -------------------------------------------------------------------------
    const desktopLinksContainer = document.querySelector("#desktop-links");
    const navIndicator = document.querySelector("#nav-indicator");
    const desktopNavLinks = [...document.querySelectorAll("#desktop-links a[data-nav-section]")];
    const trackedSections = desktopNavLinks
      .map((link) => ({
        id: link.dataset.navSection,
        link,
        section: document.getElementById(link.dataset.navSection),
      }))
      .filter((entry) => entry.section);

    let activeSectionId = null;
    let hoveredNavLink = null;

    function moveNavIndicator(targetLink, { instant = false } = {}) {
      if (!desktopLinksContainer || !navIndicator) return;
      if (!targetLink || desktopLinksContainer.offsetParent === null) {
        navIndicator.classList.remove("is-visible");
        return;
      }

      const containerRect = desktopLinksContainer.getBoundingClientRect();
      const linkRect = targetLink.getBoundingClientRect();
      const padX = 6;
      const insetY = 3;
      const x = linkRect.left - containerRect.left - padX;
      const y = linkRect.top - containerRect.top + insetY;
      const width = linkRect.width + padX * 2;
      const height = Math.max(36, linkRect.height - insetY * 2);

      if (instant) navIndicator.classList.add("is-instant");
      navIndicator.style.width = `${width}px`;
      navIndicator.style.height = `${height}px`;
      navIndicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      navIndicator.classList.add("is-visible");

      if (instant) {
        navIndicator.offsetHeight;
        navIndicator.classList.remove("is-instant");
      }
    }

    function updateActiveNavSection() {
      if (trackedSections.length === 0) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      let currentId = null;

      if (scrollY + viewportHeight >= docHeight - 60) {
        currentId = trackedSections[trackedSections.length - 1].id;
      } else {
        const probeY = scrollY + Math.min(viewportHeight * 0.34, 280);
        for (const entry of trackedSections) {
          if (probeY >= entry.section.offsetTop - 40) {
            currentId = entry.id;
          }
        }
      }

      if (currentId !== activeSectionId) {
        activeSectionId = currentId;
        desktopNavLinks.forEach((link) => {
          const isCurrent = link.dataset.navSection === activeSectionId;
          link.classList.toggle("is-active", isCurrent);
          if (isCurrent) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
        Portfolio.ui?.setActiveMenuLink?.(activeSectionId ? `#${activeSectionId}` : "#home");
      }

      const activeLink = hoveredNavLink || desktopNavLinks.find((link) => link.dataset.navSection === activeSectionId);
      moveNavIndicator(activeLink);
    }

    desktopNavLinks.forEach((link) => {
      link.addEventListener("pointerenter", () => {
        hoveredNavLink = link;
        moveNavIndicator(link);
      });
      link.addEventListener("focus", () => {
        hoveredNavLink = link;
        moveNavIndicator(link);
      });
    });

    desktopLinksContainer?.addEventListener("pointerleave", () => {
      hoveredNavLink = null;
      const activeLink = desktopNavLinks.find((link) => link.dataset.navSection === activeSectionId);
      moveNavIndicator(activeLink);
    });

    desktopLinksContainer?.addEventListener("focusout", (event) => {
      if (!desktopLinksContainer.contains(event.relatedTarget)) {
        hoveredNavLink = null;
        const activeLink = desktopNavLinks.find((link) => link.dataset.navSection === activeSectionId);
        moveNavIndicator(activeLink);
      }
    });

    // -------------------------------------------------------------------------
    // 4. Sliding Project Filter Pill Indicator (LTR/RTL & Multi-Row Aware)
    // -------------------------------------------------------------------------
    const projectFiltersContainer = document.querySelector("#project-filters");
    const projectFilterIndicator = document.querySelector("#project-filter-indicator");

    function positionProjectFilterIndicator({ instant = false } = {}) {
      if (!projectFiltersContainer || !projectFilterIndicator) return;
      const selected = projectFiltersContainer.querySelector(".project-filter.is-selected");
      const isHidden = window.getComputedStyle(projectFilterIndicator).display === "none";
      if (!selected || projectFiltersContainer.offsetParent === null || isHidden) {
        projectFilterIndicator.classList.remove("is-ready");
        return;
      }

      const x = selected.offsetLeft;
      const y = selected.offsetTop;
      const width = selected.offsetWidth;
      const height = selected.offsetHeight;

      if (instant) projectFilterIndicator.classList.add("is-instant");
      projectFilterIndicator.style.width = `${width}px`;
      projectFilterIndicator.style.height = `${height}px`;
      projectFilterIndicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      projectFilterIndicator.classList.add("is-ready");

      if (instant) {
        projectFilterIndicator.offsetHeight;
        projectFilterIndicator.classList.remove("is-instant");
      }
    }

    // -------------------------------------------------------------------------
    // 5. Hero 2.5D Mouse Parallax Stage (Auto-Idling rAF Loop)
    // -------------------------------------------------------------------------
    const heroSection = document.querySelector(".hero");
    const heroStage = document.querySelector("[data-hero-stage]");
    const heroDepthLayers = heroStage ? [...heroStage.querySelectorAll("[data-depth]")] : [];

    let heroTargetX = 0;
    let heroTargetY = 0;
    let heroCurrX = 0;
    let heroCurrY = 0;
    let heroRafId = null;

    function renderHeroParallax() {
      heroCurrX += (heroTargetX - heroCurrX) * 0.09;
      heroCurrY += (heroTargetY - heroCurrY) * 0.09;

      heroDepthLayers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || "0");
        layer.style.setProperty("--hero-px", `${(heroCurrX * depth).toFixed(2)}px`);
        layer.style.setProperty("--hero-py", `${(heroCurrY * depth).toFixed(2)}px`);
      });

      if (Math.abs(heroTargetX - heroCurrX) > 0.002 || Math.abs(heroTargetY - heroCurrY) > 0.002) {
        heroRafId = requestAnimationFrame(renderHeroParallax);
      } else {
        heroRafId = null;
      }
    }

    function scheduleHeroParallax() {
      if (heroRafId === null && heroDepthLayers.length > 0) {
        heroRafId = requestAnimationFrame(renderHeroParallax);
      }
    }

    heroSection?.addEventListener("pointermove", (event) => {
      if (!hasFinePointer()) return;
      const rect = heroSection.getBoundingClientRect();
      heroTargetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      heroTargetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      scheduleHeroParallax();
    });

    heroSection?.addEventListener("pointerleave", () => {
      heroTargetX = 0;
      heroTargetY = 0;
      scheduleHeroParallax();
    });

    // -------------------------------------------------------------------------
    // 6. Scroll-Linked Parallax & Scroll-Spy Tick
    // -------------------------------------------------------------------------
    const parallaxElements = [...document.querySelectorAll("[data-parallax]")];
    let scrollTicking = false;

    function updateScrollDrivenMotion() {
      scrollTicking = false;
      updateActiveNavSection();

      if (isReducedMotion()) {
        parallaxElements.forEach((el) => el.style.setProperty("--parallax-y", "0px"));
        return;
      }

      const vh = window.innerHeight || 800;

      parallaxElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -160 || rect.top > vh + 160) return;

        const speed = parseFloat(el.dataset.parallax || "0");
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const clamped = Math.max(-46, Math.min(46, centerOffset * speed));
        el.style.setProperty("--parallax-y", `${clamped.toFixed(2)}px`);
      });
    }

    function onScrollMotion() {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollDrivenMotion);
      }
    }

    // -------------------------------------------------------------------------
    // 7. Magnetic Tactile Controls ([data-magnetic])
    // -------------------------------------------------------------------------
    document.querySelectorAll("[data-magnetic]").forEach((el) => {
      const strength = parseFloat(el.dataset.magnetic || "0.24");

      el.addEventListener("pointermove", (event) => {
        if (!hasFinePointer()) return;
        const rect = el.getBoundingClientRect();
        const relX = event.clientX - (rect.left + rect.width / 2);
        const relY = event.clientY - (rect.top + rect.height / 2);
        const maxPull = 14;
        const pullX = Math.max(-maxPull, Math.min(maxPull, relX * strength));
        const pullY = Math.max(-maxPull, Math.min(maxPull, relY * strength));

        el.classList.add("is-magnet-active");
        el.style.setProperty("--mag-x", `${pullX.toFixed(2)}px`);
        el.style.setProperty("--mag-y", `${pullY.toFixed(2)}px`);
      });

      el.addEventListener("pointerleave", () => {
        el.classList.remove("is-magnet-active");
        el.style.setProperty("--mag-x", "0px");
        el.style.setProperty("--mag-y", "0px");
      });
    });

    // -------------------------------------------------------------------------
    // 8. Surface Spotlight Glare ([data-spotlight])
    // -------------------------------------------------------------------------
    document.querySelectorAll("[data-spotlight]").forEach((surface) => {
      surface.addEventListener("pointermove", (event) => {
        if (!hasFinePointer()) return;
        const rect = surface.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        surface.style.setProperty("--mx", `${((x / rect.width) * 100).toFixed(1)}%`);
        surface.style.setProperty("--my", `${((y / rect.height) * 100).toFixed(1)}%`);
      });
    });

    // -------------------------------------------------------------------------
    // 9. Copy-Email Celebration Sparks
    // -------------------------------------------------------------------------
    function spawnCopySparks(originEl) {
      if (!originEl || isReducedMotion()) return;
      const rect = originEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const sparkCount = 8;
      const fragment = document.createDocumentFragment();
      const created = [];

      for (let i = 0; i < sparkCount; i += 1) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.25;
        const dist = 34 + Math.random() * 22;
        const spark = document.createElement("span");
        spark.className = i % 2 === 0 ? "copy-spark copy-spark-dot" : "copy-spark copy-spark-dash";
        spark.style.left = `${cx}px`;
        spark.style.top = `${cy}px`;
        spark.style.setProperty("--spark-x", `${(Math.cos(angle) * dist).toFixed(1)}px`);
        spark.style.setProperty("--spark-y", `${(Math.sin(angle) * dist).toFixed(1)}px`);
        spark.style.setProperty("--spark-rot", `${Math.round((angle * 180) / Math.PI)}deg`);
        fragment.appendChild(spark);
        created.push(spark);
      }

      document.body.appendChild(fragment);
      window.setTimeout(() => {
        created.forEach((node) => node.remove());
      }, 700);
    }

    window.addEventListener("portfolio:email-copied", (event) => {
      spawnCopySparks(event.detail?.button);
    });

    // -------------------------------------------------------------------------
    // 11. Sync Events, Resize & Lifecycle
    // -------------------------------------------------------------------------
    function syncDynamicIndicators({ instant = false } = {}) {
      applyStaggerIndices();
      positionProjectFilterIndicator({ instant });
      const activeLink = hoveredNavLink || desktopNavLinks.find((link) => link.dataset.navSection === activeSectionId);
      moveNavIndicator(activeLink, { instant });
      updateScrollDrivenMotion();
    }

    window.addEventListener("scroll", onScrollMotion, { passive: true });
    window.addEventListener("resize", () => syncDynamicIndicators({ instant: true }), { passive: true });
    window.addEventListener("portfolio:projects-updated", () => {
      requestAnimationFrame(() => positionProjectFilterIndicator());
    });
    window.addEventListener("portfolio:language-changed", () => {
      applyStaggerIndices();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => syncDynamicIndicators({ instant: true }));
      });
    });

    reducedMotionQuery.addEventListener("change", () => {
      if (isReducedMotion()) {
        root.classList.add("hero-active");
      }
      syncDynamicIndicators({ instant: true });
    });

    applyStaggerIndices();
    activateHero();
    syncDynamicIndicators({ instant: true });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => syncDynamicIndicators({ instant: true }));
    }
    window.addEventListener("load", () => syncDynamicIndicators({ instant: true }));
  }

  Portfolio.motion = { init };
})();
;
/* src/scripts/app.js */
(() => {
  const Portfolio = window.Portfolio;
  if (!Portfolio) return;

  Portfolio.ui?.init?.();
  Portfolio.projects?.init?.();
  Portfolio.i18n?.init?.();
  Portfolio.theme?.init?.();
  Portfolio.motion?.init?.();
})();
