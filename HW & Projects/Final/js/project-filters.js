const projectFilters = document.querySelector(".project-filters");
const filterButtons = projectFilters.querySelectorAll("[data-project-filter]");
const projectGroups = document.querySelectorAll("#projects [data-project-category]");

function filterProjects(event) {
  const button = event.currentTarget;
  const category = button.dataset.projectFilter;

  for (let i = 0; i < projectGroups.length; i++) {
    const group = projectGroups[i];
    const shouldHide = category !== "all" && group.dataset.projectCategory !== category;
    group.classList.toggle("is-hidden", shouldHide);
  }

  for (let i = 0; i < filterButtons.length; i++) {
    const isSelected = filterButtons[i] === button;
    filterButtons[i].setAttribute("aria-pressed", isSelected);
  }

  if (window.ScrollTrigger) {
    ScrollTrigger.refresh();
  }
}

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", filterProjects);
}

projectFilters.classList.remove("is-hidden");
