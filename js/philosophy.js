gsap.registerPlugin(ScrollTrigger);

const philosophy = document.querySelector(".philosophy");
const philosophyHeading = philosophy?.querySelector(".philosophy__heading");
const philosophyImageFrame = philosophy?.querySelector(
  ".philosophy__image-frame",
);
const philosophyLines = philosophyHeading
  ? Array.from(philosophyHeading.children)
  : [];
const philosophyReduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (philosophy && philosophyLines.length === 4 && !philosophyReduceMotion) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: philosophy,
      start: "top top",
      end: () => `+=${window.innerHeight * 1.5}`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  if (philosophyImageFrame) {
    const getSquareClip = () => {
      const { width, height } = philosophyImageFrame.getBoundingClientRect();
      const squareSize = Math.min(
        Math.max(120, window.innerWidth * 0.16),
        width,
        height,
      );
      const verticalInset = (height - squareSize) / 2;
      const horizontalInset = (width - squareSize) / 2;

      return `inset(${verticalInset}px ${horizontalInset}px)`;
    };

    timeline.fromTo(
      philosophyImageFrame,
      { clipPath: getSquareClip, scale: 0.94 },
      {
        clipPath: "inset(0px 0px)",
        scale: 1,
        ease: "none",
        duration: 1,
      },
      0,
    );
  }

  philosophyLines.forEach((line, index) => {
    const direction = index % 2 === 0 ? -1 : 1;
    const getEdgeTranslation = () => {
      const lineLeft = philosophy.getBoundingClientRect().left + line.offsetLeft;
      const lineWidth = line.getBoundingClientRect().width;
      const sidePadding = Number.parseFloat(
        getComputedStyle(philosophyHeading).paddingLeft,
      );
      const screenWidth = document.documentElement.clientWidth;

      return direction < 0
        ? sidePadding - lineLeft
        : screenWidth - sidePadding - lineLeft - lineWidth;
    };

    timeline.to(
      line,
      {
        x: getEdgeTranslation,
        ease: "none",
        duration: 1,
      },
      0,
    );
  });

  const refreshTimeline = () => {
    timeline.invalidate();
    ScrollTrigger.refresh();
  };

  document.fonts?.ready.then(() => {
    window.requestAnimationFrame(refreshTimeline);
  });

  document.addEventListener("kama-language-change", () => {
    const scrollTrigger = timeline.scrollTrigger;
    const wasActive = scrollTrigger.isActive;
    const progress = scrollTrigger.progress;

    window.requestAnimationFrame(() => {
      refreshTimeline();

      if (wasActive) {
        const smoother = ScrollSmoother.get();
        const scrollToProgress = () => {
          const refreshedTrigger = timeline.scrollTrigger;
          const targetScroll =
            refreshedTrigger.start +
            progress * (refreshedTrigger.end - refreshedTrigger.start);

          if (smoother) {
            smoother.scrollTo(targetScroll, true);
          } else {
            window.scrollTo(0, targetScroll);
          }
        };

        scrollToProgress();
        window.setTimeout(() => {
          ScrollTrigger.refresh();
          scrollToProgress();
        }, 100);
      }
    });
  });
}