if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.case-study-main article > section[id]').forEach((section) => {
    const link = document.querySelector(
      '.case-study-chapter-nav a[data-spy-link="' + section.id + '"]'
    );
    if (!link) return;

    ScrollTrigger.create({
      trigger: section,
      start: 'top center',
      end: 'bottom center',
      onToggle: (self) => {
        link.classList.toggle('is-active', self.isActive);
      },
    });
  });
}
