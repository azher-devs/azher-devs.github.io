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
