(() => {
  const Portfolio = window.Portfolio;
  if (!Portfolio) return;

  Portfolio.ui?.init?.();
  Portfolio.projects?.init?.();
  Portfolio.i18n?.init?.();
  Portfolio.theme?.init?.();
  Portfolio.motion?.init?.();
})();
