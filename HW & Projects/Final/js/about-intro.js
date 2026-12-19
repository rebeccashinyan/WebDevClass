const intro = document.querySelector(".about-intro");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (intro && window.gsap && !reduceMotion.matches) {
  const lines = intro.querySelectorAll(".about-type-line");
  let cursor = lines[0].querySelector(".about-type-output");
  const timeline = gsap.timeline();

  intro.classList.add("is-typing");
  cursor.classList.add("has-cursor");

  lines.forEach((line, index) => {
    const text = line.querySelector(".about-type-text").textContent;
    const output = line.querySelector(".about-type-output");
    const delay = Number(line.dataset.typeDelay);
    const firstDelay = Number(line.dataset.firstDelay || delay);
    const pause = (firstDelay - delay) / 1000;
    const letters = { count: 0 };

    timeline.to(
      letters,
      {
        count: text.length,
        duration: text.length * delay / 1000,
        ease: "none",
        onStart: () => {
          cursor.classList.remove("has-cursor");
          output.classList.add("has-cursor");
          cursor = output;
        },
        onUpdate: () => {
          output.textContent = text.slice(0, Math.floor(letters.count));
        },
        onComplete: () => {
          output.textContent = text;

          if (index === lines.length - 1) {
            intro.classList.remove("is-typing");
            cursor.classList.remove("has-cursor");
          }
        },
      },
      "+=" + pause
    );
  });

  timeline.fromTo(
    ".about-bio p",
    { opacity: 0, y: 6 },
    {
      opacity: 1,
      y: 0,
      duration: 0.35,
      ease: "power2.out",
      stagger: { each: 0.12 },
    }
  );

  timeline.fromTo(
    ".about-portrait img",
    { opacity: 0 },
    { opacity: 1, duration: 0.4, ease: "power2.out" }
  );
}
