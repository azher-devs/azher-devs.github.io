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
