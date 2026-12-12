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
    // 1. Editorial Intro Curtain & Hero Launch Hand-Off
    // -------------------------------------------------------------------------
    const introCurtain = document.querySelector("#intro-curtain");

    function finishIntroImmediately() {
      root.classList.add("hero-active");
      if (introCurtain) {
        introCurtain.classList.add("is-done");
        introCurtain.hidden = true;
      }
    }

    function runIntroChoreography() {
      if (!introCurtain || isReducedMotion()) {
        finishIntroImmediately();
        return;
      }

      if (window.location.hash && window.location.hash !== "#home") {
        finishIntroImmediately();
        return;
      }

      requestAnimationFrame(() => {
        introCurtain.classList.add("is-animating");
      });

      window.setTimeout(() => {
        introCurtain.classList.add("is-leaving");
        root.classList.add("hero-active");
      }, 520);

      window.setTimeout(() => {
        introCurtain.classList.add("is-done");
        introCurtain.hidden = true;
      }, 1150);
    }

    // -------------------------------------------------------------------------
    // 2. Stagger Indices & About Highlighter Pen Sequencing
    // -------------------------------------------------------------------------
    function applyStaggerIndices() {
      document.querySelectorAll(".about-body strong").forEach((el, index) => {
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
      if (!selected || projectFiltersContainer.offsetParent === null) {
        projectFilterIndicator.classList.remove("is-ready");
        return;
      }

      const containerRect = projectFiltersContainer.getBoundingClientRect();
      const btnRect = selected.getBoundingClientRect();
      const x = btnRect.left - containerRect.left;
      const y = btnRect.top - containerRect.top;

      if (instant) projectFilterIndicator.classList.add("is-instant");
      projectFilterIndicator.style.width = `${btnRect.width}px`;
      projectFilterIndicator.style.height = `${btnRect.height}px`;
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
    // 8. 3D Bento Tilt & Paper Spotlight Glare ([data-tilt], [data-spotlight])
    // -------------------------------------------------------------------------
    document.querySelectorAll("[data-tilt], [data-spotlight]").forEach((surface) => {
      const hasTilt = surface.hasAttribute("data-tilt");
      const maxTilt = surface.dataset.tilt === "subtle" ? 3.4 : 5.2;

      surface.addEventListener("pointermove", (event) => {
        if (!hasFinePointer()) return;
        const rect = surface.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        surface.style.setProperty("--mx", `${((x / rect.width) * 100).toFixed(1)}%`);
        surface.style.setProperty("--my", `${((y / rect.height) * 100).toFixed(1)}%`);

        if (hasTilt) {
          const rx = ((0.5 - y / rect.height) * maxTilt * 2).toFixed(2);
          const ry = ((x / rect.width - 0.5) * maxTilt * 2).toFixed(2);
          surface.style.setProperty("--rx", `${rx}deg`);
          surface.style.setProperty("--ry", `${ry}deg`);
          surface.classList.add("is-tilting");
        }
      });

      surface.addEventListener("pointerleave", () => {
        if (hasTilt) {
          surface.classList.remove("is-tilting");
          surface.style.setProperty("--rx", "0deg");
          surface.style.setProperty("--ry", "0deg");
        }
      });
    });

    // -------------------------------------------------------------------------
    // 9. Bespoke Kinetic Cursor Follower + Ambient Paper Spotlight
    // -------------------------------------------------------------------------
    const cursorEl = document.querySelector("#kinetic-cursor");
    const cursorLabelEl = cursorEl?.querySelector(".kinetic-cursor-label");
    const ambientSpotlight = document.querySelector(".ambient-spotlight");

    let cursorTargetX = -100;
    let cursorTargetY = -100;
    let cursorCurrX = -100;
    let cursorCurrY = -100;
    let cursorVisible = false;
    let cursorRafId = null;

    function getLocalizedViewDetailsLabel() {
      return Portfolio.i18n?.translate?.("projects.viewDetails") || "View Details";
    }

    function renderCursorFrame() {
      cursorCurrX += (cursorTargetX - cursorCurrX) * 0.18;
      cursorCurrY += (cursorTargetY - cursorCurrY) * 0.18;

      if (cursorEl) {
        cursorEl.style.transform = `translate3d(${cursorCurrX.toFixed(2)}px, ${cursorCurrY.toFixed(2)}px, 0)`;
      }

      if (Math.abs(cursorTargetX - cursorCurrX) > 0.25 || Math.abs(cursorTargetY - cursorCurrY) > 0.25) {
        cursorRafId = requestAnimationFrame(renderCursorFrame);
      } else {
        cursorRafId = null;
      }
    }

    function updateCursorState(target) {
      if (!cursorEl || !(target instanceof Element)) return;

      const projectCard = target.closest(".project-card");
      const insideCardAction = target.closest(".project-card a, .project-card button");
      const interactiveEl = target.closest("a, button, [role='button']");

      if (projectCard && !insideCardAction) {
        if (cursorLabelEl) cursorLabelEl.textContent = getLocalizedViewDetailsLabel();
        cursorEl.classList.add("is-badge");
        cursorEl.classList.remove("is-interactive");
      } else if (interactiveEl) {
        cursorEl.classList.remove("is-badge");
        cursorEl.classList.add("is-interactive");
      } else {
        cursorEl.classList.remove("is-badge", "is-interactive");
      }
    }

    window.addEventListener(
      "pointermove",
      (event) => {
        if (!hasFinePointer()) return;

        cursorTargetX = event.clientX;
        cursorTargetY = event.clientY;

        if (ambientSpotlight) {
          ambientSpotlight.style.setProperty("--spot-x", `${event.clientX}px`);
          ambientSpotlight.style.setProperty("--spot-y", `${event.clientY}px`);
          ambientSpotlight.classList.add("is-active");
        }

        if (!cursorVisible && cursorEl) {
          cursorCurrX = cursorTargetX;
          cursorCurrY = cursorTargetY;
          cursorVisible = true;
          cursorEl.classList.add("is-visible");
        }

        updateCursorState(event.target);

        if (cursorRafId === null && cursorEl) {
          cursorRafId = requestAnimationFrame(renderCursorFrame);
        }
      },
      { passive: true }
    );

    window.addEventListener("pointerdown", () => {
      if (cursorEl && hasFinePointer()) cursorEl.classList.add("is-pressed");
    });

    window.addEventListener("pointerup", () => {
      cursorEl?.classList.remove("is-pressed");
    });

    document.addEventListener("pointerleave", () => {
      cursorVisible = false;
      cursorEl?.classList.remove("is-visible", "is-badge", "is-interactive", "is-pressed");
      ambientSpotlight?.classList.remove("is-active");
    });

    // -------------------------------------------------------------------------
    // 10. Copy-Email Celebration Sparks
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
        finishIntroImmediately();
        cursorEl?.classList.remove("is-visible", "is-badge", "is-interactive");
        ambientSpotlight?.classList.remove("is-active");
      }
      syncDynamicIndicators({ instant: true });
    });

    applyStaggerIndices();
    runIntroChoreography();
    syncDynamicIndicators({ instant: true });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => syncDynamicIndicators({ instant: true }));
    }
    window.addEventListener("load", () => syncDynamicIndicators({ instant: true }));
  }

  Portfolio.motion = { init };
})();
