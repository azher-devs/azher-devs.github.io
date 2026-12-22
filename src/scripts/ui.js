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
