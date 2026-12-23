import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  gsap.from(".flame path", {
    strokeDashoffset: 1,
    stagger: 0.13,
    duration: 1.55,
    ease: "power2.inOut",
    scrollTrigger: { trigger: "#jadwal", start: "top 96%", once: true },
  });
  gsap.to(".flame", {
    yPercent: -18,
    rotation: 6,
    ease: "none",
    scrollTrigger: {
      trigger: "#jadwal",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.55,
    },
  });

  for (const heading of document.querySelectorAll("h2")) {
    gsap.from(heading, {
      y: 38,
      rotation: 2,
      clipPath: "inset(-10% 0 110% 0)",
      duration: 0.9,
      ease: "power3.out",
      clearProps: "transform,clipPath",
      scrollTrigger: {
        trigger: heading.parentElement,
        start: "top 96%",
        once: true,
      },
    });
  }

  // Move the rows without concealing any service times.
  const rows = document.querySelectorAll("article, .group");
  for (const row of rows) {
    const line = document.createElement("i");
    line.className = "sweep";
    line.setAttribute("aria-hidden", "true");
    row.append(line);
  }
  ScrollTrigger.batch(rows, {
    start: "top 98%",
    once: true,
    interval: 0.08,
    onEnter(batch) {
      batch.forEach((row, i) => {
        gsap
          .timeline({ delay: i * 0.075 })
          .from(row, {
            y: 18,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
          })
          .fromTo(
            row.querySelector(".sweep"),
            { scaleX: 0, opacity: 1 },
            { scaleX: 1, duration: 0.72, ease: "power3.inOut" },
            0,
          )
          .to(row.querySelector(".sweep"), { opacity: 0, duration: 0.45 });
      });
    },
  });
  for (const button of document.querySelectorAll("#lokasi .button, #kontak .button")) {
    gsap.from(button, {
      y: 20,
      scale: 0.92,
      duration: 0.75,
      ease: "back.out(2)",
      scrollTrigger: { trigger: button, start: "top 96%", once: true },
    });
  }
  return () =>
    document.querySelectorAll(".sweep").forEach((line) => line.remove());
});
