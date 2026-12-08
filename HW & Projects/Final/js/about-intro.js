const intro = document.querySelector(".about-intro");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (intro && !reduceMotion.matches) {
  const lines = intro.querySelectorAll(".about-type-line");
  let cursor = lines[0].querySelector(".about-type-output");
  let elapsed = 0;

  intro.classList.add("is-typing");
  cursor.classList.add("has-cursor");

  lines.forEach((line) => {
    const text = line.querySelector(".about-type-text").textContent;
    const output = line.querySelector(".about-type-output");
    const delay = Number(line.dataset.typeDelay);
    const firstDelay = Number(line.dataset.firstDelay || delay);

    for (let index = 0; index < text.length; index += 1) {
      elapsed += index === 0 ? firstDelay : delay;

      setTimeout(() => {
        if (cursor !== output) {
          cursor.classList.remove("has-cursor");
          output.classList.add("has-cursor");
          cursor = output;
        }

        output.textContent = text.slice(0, index + 1);
      }, elapsed);
    }
  });

  setTimeout(() => {
    intro.classList.remove("is-typing");
    intro.classList.add("is-revealed");
  }, elapsed);
}
