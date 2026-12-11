const header = document.querySelector(".header");
const burger = document.querySelector(".header__menu-toggle");
const menu = document.querySelector(".header__menu");
const cursor = document.querySelector(".pointer-cursor");
const getMenuLabels = () =>
  document.documentElement.lang === "nl-NL"
    ? { open: "Menu openen", close: "Menu sluiten" }
    : document.documentElement.lang === "uk"
      ? { open: "Відкрити меню", close: "Закрити меню" }
    : { open: "Open menu", close: "Close menu" };
let menuLabels = getMenuLabels();
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (
  cursor &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !prefersReducedMotion
) {
  gsap.set(cursor, {
    x: -100,
    y: -100,
    xPercent: -50,
    yPercent: -50,
  });

  const moveCursorX = gsap.quickTo(cursor, "x", {
    duration: 0.18,
    ease: "power3.out",
  });
  const moveCursorY = gsap.quickTo(cursor, "y", {
    duration: 0.18,
    ease: "power3.out",
  });

  document.addEventListener("pointermove", (event) => {
    moveCursorX(event.clientX);
    moveCursorY(event.clientY);
    cursor.classList.add("pointer-cursor--visible");
  });

  document.addEventListener("pointerover", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const isExploreTarget = Boolean(target?.closest(".training__card"));

    cursor.classList.toggle(
      "pointer-cursor--hover",
      !isExploreTarget &&
        Boolean(
          target?.closest(
            "a, button, input, textarea, .hero__background, .club__image",
          ),
        ),
    );
    cursor.classList.toggle("pointer-cursor--explore", isExploreTarget);
    cursor.classList.toggle(
      "pointer-cursor--image",
      Boolean(target?.closest(".hero__background, .club__image")),
    );
  });

  document.documentElement.addEventListener("pointerleave", () => {
    cursor.classList.remove("pointer-cursor--visible");
  });
}

burger.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("header__menu--open");

  if (isOpen) {
    header.classList.remove("header--hidden");
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }

  burger.setAttribute("aria-expanded", isOpen);
  burger.setAttribute(
    "aria-label",
    isOpen ? menuLabels.close : menuLabels.open,
  );
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("header__menu--open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", menuLabels.open);
    document.body.style.overflow = "";
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("header__menu--open")) {
    menu.classList.remove("header__menu--open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", menuLabels.open);
    document.body.style.overflow = "";
  }
});

document.addEventListener("kama-language-change", () => {
  menuLabels = getMenuLabels();
  const isOpen = menu.classList.contains("header__menu--open");
  burger.setAttribute(
    "aria-label",
    isOpen ? menuLabels.close : menuLabels.open,
  );
});

// smooth scroll

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const smoother = ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",

  smooth: prefersReducedMotion ? 0 : 1.1,
  effects: true,

  smoothTouch: prefersReducedMotion ? 0 : 0.1,
});

const scrollToAnchor = (hash) => {
  ScrollTrigger.refresh();
  smoother.scrollTo(
    hash,
    !prefersReducedMotion,
    `top ${header.offsetHeight + 16}px`,
  );
};

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.getElementById(link.hash.slice(1));

    if (!target) {
      return;
    }

    event.preventDefault();

    if (window.location.hash !== link.hash) {
      window.history.pushState(null, "", link.hash);
    }

    scrollToAnchor(link.hash);
  });
});

window.addEventListener("popstate", () => {
  const hash = document.getElementById(window.location.hash.slice(1))
    ? window.location.hash
    : "#home";
  scrollToAnchor(hash);
});

window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });

ScrollTrigger.create({
  start: 0,
  end: () => ScrollTrigger.maxScroll(window),
  onUpdate(self) {
    if (menu.classList.contains("header__menu--open")) {
      return;
    }

    const shouldHide =
      self.direction > 0 && self.scroll() > header.offsetHeight;
    header.classList.toggle("header--hidden", shouldHide);
  },
});

ScrollTrigger.refresh();

const magneticButtons = document.querySelectorAll(".header__cta");
const magneticRadius = 180;
const magneticStrength = 0.22;

const heroImage = document.querySelector(".hero__background");
const canParallax = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
).matches;

if (heroImage && canParallax) {
  gsap.set(heroImage, { x: 0, scale: 1.06 });

  const moveHeroImage = gsap.quickTo(heroImage, "x", {
    duration: 1,
    ease: "power2.out",
  });

  document.addEventListener("pointermove", (event) => {
    const horizontalOffset = 1 - event.clientX / window.innerWidth;
    moveHeroImage(horizontalOffset * 20);
  });

  document.documentElement.addEventListener("pointerleave", () => {
    moveHeroImage(0);
  });
}

if (
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !prefersReducedMotion
) {
  magneticButtons.forEach((button) => {
    const moveX = gsap.quickTo(button, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    const moveY = gsap.quickTo(button, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    document.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance < magneticRadius) {
        const pull = 1 - distance / magneticRadius;
        moveX(dx * magneticStrength * pull);
        moveY(dy * magneticStrength * pull);
      } else {
        moveX(0);
        moveY(0);
      }
    });

    button.addEventListener("pointerleave", () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.35)",
      });
    });
  });
}
