(() => {
  const Portfolio = (window.Portfolio = window.Portfolio || {});
  const STORAGE_KEY = "portfolio-language";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pageDescription = document.querySelector('meta[name="description"]');
  const languageToggle = document.querySelector("#language-toggle");
  const languageToggleLabel = document.querySelector("#language-toggle-label");
  const mobileLanguageToggle = document.querySelector("#mobile-language-toggle");
  const mobileLanguageLabel = document.querySelector("#mobile-language-label");
  const menuToggle = document.querySelector("#menu-toggle");
  const mainContent = document.querySelector("main");

  let langSwitchTimeout = null;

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
    return getCatalog()?.[currentLanguage]?.strings?.[key] || key;
  }

  function getLocalizedProject(projectId) {
    return getCatalog()?.[currentLanguage]?.projects?.[projectId];
  }

  function applyLanguage(language, persist = true) {
    const catalog = getCatalog();
    if (!catalog) return;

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
