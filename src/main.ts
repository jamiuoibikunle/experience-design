import { gsap } from "gsap";

const DELAY = 0.5;
const DURATION = 2;

const handleTabIndicator = (tab: number) => {
  const tabs = document.querySelectorAll(".tab");

  tabs[tab].classList.add("active");

  tabs.forEach((t, i) => i !== tab && t.classList.remove("active"));
};

const tl = gsap.timeline({ delay: DELAY });

tl.to(".onboarding", {
  clipPath: "inset(0% 0 0 0)",
  duration: DURATION,
  ease: "sine.out",
});

tl.to(".experience", {
  translateY: "0%",
  duration: DURATION,
  ease: "sine.out",
}).to(
  ".experience > h1",
  {
    clipPath: "inset(0 0 0% 0)",
    translateY: "0%",
    ease: "none",
  },
  "<1.5",
);

tl.to(
  ".experience > h1",
  {
    clipPath: "inset(0 100% 0 0)",
    translateX: "100%",
    duration: DURATION,
    ease: "power2.inOut",
  },
  "+=1",
)
  .to(
    ".experience > img:nth-child(2)",
    {
      clipPath: "inset(0 100% 0 0)",
      translateX: "100%",
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<",
  )
  .to(
    ".experience > img:nth-child(3)",
    {
      clipPath: "inset(0 0 0 0%)",
      translateX: "100%",
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<",
  )
  .to(
    ".circlepath",
    {
      translateX: "-50%",
      duration: DURATION,
      ease: "power2.inOut",
      clipPath: "inset(0 0% 0 0)",
    },
    "<",
  )
  .to(
    ".circlepath > svg",
    {
      rotate: -90,
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<",
  )
  .to(
    ".top-nav > *",
    {
      y: 0,
      duration: DURATION,
      ease: "power2.inOut",
      stagger: 0.0025,
    },
    "<",
  )
  .to(
    ".side-nav > *",
    {
      x: 0,
      duration: DURATION,
      ease: "power2.inOut",
      stagger: 1,
    },
    "<",
  )
  .to(
    ".hero > *",
    {
      x: 0,
      clipPath: "inset(0 0% 0 0)",
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<1",
  )
  .to(
    ".subhero > p > span:nth-child(1)",
    {
      y: 0,
      clipPath: "inset(0% 0 0 0)",
      autoAlpha: 0.75,
      duration: DURATION,
      ease: "power2.inOut",
      stagger: -0.5,
    },
    "<",
  )
  .to(
    ".clock > *",
    {
      y: 0,
      autoAlpha: 1,
      scaleX: 1,
      transformOrigin: "left center",
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<",
  )
  .to(".clock > div > p > span:nth-child(1)", {
    y: "-3rem",
    duration: DURATION,
    ease: "power2.inOut",
  })
  .to(
    ".clock > div > p > span:nth-child(2)",
    {
      y: 0,
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<",
  )
  .to(
    ".circlepath > svg",
    {
      rotate: -180,
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<",
  )
  .to(
    ".subhero > p > span:nth-child(1)",
    {
      clipPath: "inset(0 0 100% 0)",
      duration: DURATION,
      ease: "power2.inOut",
      stagger: -0.5,
    },
    "<",
  )
  .to(
    ".subhero > p > span:nth-child(2)",
    {
      y: 0,
      autoAlpha: 0.75,
      clipPath: "inset(0% 0 0 0)",
      duration: DURATION,
      ease: "power2.inOut",
      stagger: -0.5,
    },
    "<",
  )
  .to(
    ".tab",
    {
      onStart: () => handleTabIndicator(1),
    },
    "<",
  )
  .to(
    ".hero > p > span:nth-child(1)",
    {
      clipPath: "inset(0 0 100% 0)",
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<",
  )
  .to(
    ".hero > p > span:nth-child(2)",
    {
      clipPath: "inset(0% 0 0 0)",
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<0.1",
  )
  .to(".circlepath > svg", {
    rotate: -270,
    duration: DURATION,
    ease: "power2.inOut",
  })
  .to(
    ".subhero > p > span:nth-child(2)",
    {
      clipPath: "inset(0 0 100% 0)",
      duration: DURATION,
      ease: "power2.inOut",
      stagger: -0.5,
    },
    "<",
  )
  .to(
    ".subhero > p > span:nth-child(3)",
    {
      y: 0,
      autoAlpha: 0.75,
      clipPath: "inset(0% 0 0 0)",
      duration: DURATION,
      ease: "power2.inOut",
      stagger: -0.5,
    },
    "<",
  )
  .to(
    ".tab",
    {
      onStart: () => handleTabIndicator(2),
    },
    "<",
  )
  .to(
    ".hero > p > span:nth-child(2)",
    {
      clipPath: "inset(0 0 100% 0)",
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<",
  )
  .to(
    ".hero > p > span:nth-child(3)",
    {
      clipPath: "inset(0% 0 0 0)",
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<0.1",
  )
  .to(
    ".clock > div > p > span:nth-child(2)",
    {
      y: "-3rem",
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<",
  )
  .to(
    ".clock > div > p > span:nth-child(3)",
    {
      y: 0,
      duration: DURATION,
      ease: "power2.inOut",
    },
    "<",
  );
