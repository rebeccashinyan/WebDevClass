const reduceRevealMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (window.gsap && window.ScrollTrigger && !reduceRevealMotion) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".reveal").forEach((element) => {
    gsap.from(element, {
      opacity: 0,
      y: 24,
      duration: 0.65,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  });
}
