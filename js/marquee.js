gsap.registerPlugin(ScrollTrigger);

const marquee = document.querySelector(".values-marquee");
const marqueeTracks = marquee?.querySelectorAll(".values-marquee__track");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (marquee && marqueeTracks && !reduceMotion) {
  marqueeTracks.forEach((track) => {
    const movesRight = track.dataset.direction === "right";

    gsap.fromTo(
      track,
      { xPercent: movesRight ? -50 : 0 },
      {
        xPercent: movesRight ? 0 : -50,
        ease: "none",
        scrollTrigger: {
          trigger: marquee,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      },
    );
  });
}
