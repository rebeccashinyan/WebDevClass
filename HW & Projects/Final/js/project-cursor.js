const cursorPage = document.body;
const projectCursor = document.querySelector(".project-cursor");
const customCursorMedia = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);

function hideProjectCursor() {
  cursorPage.classList.remove("has-project-cursor");
  projectCursor.classList.remove("is-interactive");
}

cursorPage.addEventListener("pointermove", (event) => {
  if (
    !customCursorMedia.matches ||
    event.pointerType !== "mouse" ||
    event.target.closest("input, textarea")
  ) {
    hideProjectCursor();
    return;
  }

  projectCursor.style.transform =
    `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;

  const interactiveElement = event.target.closest("a[href], button:enabled");
  projectCursor.classList.toggle("is-interactive", Boolean(interactiveElement));
  cursorPage.classList.add("has-project-cursor");
});

document.documentElement.addEventListener("pointerleave", hideProjectCursor);
window.addEventListener("blur", hideProjectCursor);
customCursorMedia.addEventListener("change", hideProjectCursor);
