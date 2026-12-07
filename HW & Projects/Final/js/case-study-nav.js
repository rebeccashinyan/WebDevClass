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

  const readingProgress = document.querySelector('.case-study-reading-progress');

  if (readingProgress) {
    const track = readingProgress.querySelector('.case-study-reading-track');
    const fill = readingProgress.querySelector('.case-study-reading-fill');
    const label = readingProgress.querySelector('.case-study-reading-percent');

    function updateReadingProgress(self) {
      const percent = Math.round(self.progress * 100);

      fill.style.transform = 'scaleX(' + self.progress + ')';
      label.textContent = percent + '%';
      track.setAttribute('aria-valuenow', percent);
    }

    const pageProgress = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: updateReadingProgress,
    });

    updateReadingProgress(pageProgress);
    readingProgress.classList.add('is-ready');
  }
}
