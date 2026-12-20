if (window.gsap && window.ScrollToPlugin) {
  gsap.registerPlugin(ScrollToPlugin);

  const scrollLinks = document.querySelectorAll('nav a[href^="#"]');
  const chapterNav = document.querySelector(".case-study-chapter-nav");
  const reduceScrollMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  scrollLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = link.getAttribute("href");
      const section = document.querySelector(target);
      if (!section) return;

      event.preventDefault();

      let offset = 0;

      if (chapterNav && window.innerWidth < 1200) {
        offset = chapterNav.offsetHeight + 10;
      }

      gsap.to(window, {
        duration: reduceScrollMotion.matches ? 0 : 0.6,
        scrollTo: {
          y: target,
          offsetY: offset,
          autoKill: true,
        },
        ease: "power2.inOut",
        overwrite: true,
        onComplete: () => {
          section.setAttribute("tabindex", "-1");
          section.focus({ preventScroll: true });
        },
      });

      if (window.location.hash !== target) {
        history.pushState(null, "", target);
      }
    });
  });
}
