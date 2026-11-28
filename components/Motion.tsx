"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Motion engine — ported from the original vanilla build, rebuilt for React.
 *
 * Impeccable / human-feeling motion principles applied:
 *  - Animate transform + opacity only (GPU-composited, no layout thrash)
 *  - One easing family: power3/power4.out for entrances, sine for idle life
 *  - Scroll scrubbing at 1–1.2s lag so motion trails the hand, never snaps
 *  - Lenis lerp 0.09 synced to GSAP's ticker (single clock, no jitter)
 *  - quickTo() for cursor / magnetic elements (interpolated, not set per-frame)
 *  - prefers-reduced-motion: no Lenis, no scrub, content simply visible
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document.querySelectorAll<HTMLElement>(".reveal-line > span").forEach((s) => {
        s.style.transform = "none";
      });
      document.querySelectorAll<HTMLElement>("[data-split-words]").forEach((el) => {
        el.style.opacity = "1";
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    const cleanup: Array<() => void> = [];
    const ctx = gsap.context(() => {
      /* ----- Lenis smooth scroll, driven by GSAP's ticker ----- */
      /* ignoreMobileResize stops the mobile URL-bar show/hide from firing a
         ScrollTrigger.refresh() mid-scroll — that was the visible "jump". */
      ScrollTrigger.config({ ignoreMobileResize: true });
      ScrollTrigger.normalizeScroll(false);

      lenis = new Lenis({
        duration: 1.15,
        lerp: 0.09,
        smoothWheel: true,
        syncTouch: false, // native momentum on touch = zero input lag on phones
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        const onClick = (e: Event) => {
          const id = a.getAttribute("href");
          if (!id || id === "#") return;
          const target = document.querySelector(id);
          if (target && lenis) {
            e.preventDefault();
            lenis.scrollTo(target as HTMLElement, { offset: 0, duration: 1.4 });
          }
        };
        a.addEventListener("click", onClick);
        cleanup.push(() => a.removeEventListener("click", onClick));
      });

      /* ----- Custom cursor: dot + soft follower (quickTo = butter) ----- */
      const dot = document.getElementById("mouseCursor");
      const follower = document.getElementById("cursorFollower");
      if (dot && follower && window.matchMedia("(hover: hover)").matches) {
        const fx = gsap.quickTo(follower, "x", { duration: 0.45, ease: "power3" });
        const fy = gsap.quickTo(follower, "y", { duration: 0.45, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          gsap.set(dot, { x: e.clientX, y: e.clientY });
          fx(e.clientX);
          fy(e.clientY);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        cleanup.push(() => window.removeEventListener("pointermove", onMove));

        /* One delegated listener instead of N — also covers elements that
           mount later (tab switches, the chat app). */
        const HOVER = "a, button, .service-card, .poster, .polaroid, .tab, .track-row";
        const onOver = (e: Event) => {
          const t = e.target as Element | null;
          follower.classList.toggle("is-hover", !!t?.closest?.(HOVER));
        };
        document.addEventListener("pointerover", onOver, { passive: true });
        cleanup.push(() => document.removeEventListener("pointerover", onOver));
      }

      /* ----- Split helpers ----- */
      document.querySelectorAll<HTMLElement>("[data-split-words]").forEach((el) => {
        if (el.dataset.splitDone) return;
        el.dataset.splitDone = "1";
        el.innerHTML = el.textContent
          .trim()
          .split(/\s+/)
          .map((w) => `<span class="w">${w}</span>`)
          .join(" ");
      });
      document.querySelectorAll<HTMLElement>("[data-split-chars]").forEach((el) => {
        /* Idempotent: Strict Mode re-runs this effect on already-split DOM. */
        if (el.dataset.splitDone) return;
        el.dataset.splitDone = "1";
        /* Chars are grouped per word in a nowrap span so narrow screens wrap
           between words ("Beyond the / Code"), never mid-word ("Cod / e"). */
        const walk = (node: ChildNode): string => {
          if (node.nodeType === 3)
            return (node.textContent || "")
              .split(/(\s+)/)
              .map((w) =>
                !w ? "" : /^\s+$/.test(w)
                  ? " "
                  : `<span class="word">${w.split("").map((c) => `<span class="ch">${c}</span>`).join("")}</span>`
              )
              .join("");
          if (node.nodeName === "BR") return "<br>";
          return Array.from(node.childNodes).map(walk).join("");
        };
        el.innerHTML = Array.from(el.childNodes).map(walk).join("");
      });
      document.querySelectorAll<HTMLElement>(".split-lines .line").forEach((line) => {
        if (line.dataset.splitDone) return;
        line.dataset.splitDone = "1";
        const s = document.createElement("span");
        s.textContent = line.textContent;
        line.textContent = "";
        line.appendChild(s);
      });

      /* ----- Hero entrance ----- */
      /* ≤1100px the hero stacks (vinyl above text), so vertical motion must
         never move the vinyl down toward the text or the text up into it. */
      const stacked = window.matchMedia("(max-width: 1100px)");
      const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
      heroTl
        .from(".hero-giant", { yPercent: 24, opacity: 0, duration: 1.3 })
        .from(".hero-visual", { y: stacked.matches ? -40 : 90, opacity: 0, scale: 0.96, duration: 1.25 }, "-=0.9")
        .from(".flower", { scale: 0, opacity: 0, duration: 0.9, ease: "back.out(1.6)", stagger: 0.1 }, "-=0.8")
        /* fromTo with y:0 — the CSS pre-hide is translateY(120%), which GSAP
           would otherwise parse into a px `y` that never gets cleared. */
        .fromTo(".reveal-line > span", { y: 0, yPercent: 120 }, { yPercent: 0, duration: 1.05, stagger: 0.1 }, "-=0.7")
        .from(".site-header", { y: -46, opacity: 0, duration: 0.8 }, "-=0.7")
        .from(".hero-stats > *", { y: 28, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.5");

      /* Hero scroll parallax */
      gsap.to(".hero-giant", {
        xPercent: -38,
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to(".hero-visual", {
        y: -60,
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to(".hero-left", {
        // stacked: text rises slower than the vinyl above it, so they separate
        y: () => (stacked.matches ? -25 : -110),
        invalidateOnRefresh: true,
        opacity: 0.25,
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });

      /* Sunflower idle life */
      document.querySelectorAll<HTMLElement>(".flower").forEach((f, i) => {
        gsap.to(f, { rotation: i % 2 ? -360 : 360, duration: 60 + i * 14, repeat: -1, ease: "none" });
        gsap.to(f, { y: i % 2 ? 16 : -16, duration: 2.6 + i * 0.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
      });

      /* Hero mouse parallax */
      const hero = document.querySelector(".hero");
      hero?.addEventListener("mousemove", (e) => {
        const ev = e as MouseEvent;
        const dx = ev.clientX / window.innerWidth - 0.5;
        gsap.to(".vinyl", { x: dx * 22, rotation: `+=0`, duration: 0.7, ease: "power2.out", overwrite: "auto" });
        gsap.to(".f1", { x: dx * -30, duration: 0.9, overwrite: "auto" });
        gsap.to(".f2", { x: dx * 34, duration: 0.9, overwrite: "auto" });
      });

      /* ----- Intro: word-by-word scrub reveal ----- */
      gsap.to(".intro-text .w", {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: { trigger: ".intro", start: "top 72%", end: "top 8%", scrub: 0.6 },
      });
      gsap.from(".intro .btn-brown", {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".intro .btn-brown", start: "top 92%" },
      });

      /* ----- Line-mask reveals ----- */
      document.querySelectorAll<HTMLElement>(".split-lines").forEach((title) => {
        gsap.fromTo(
          title.querySelectorAll(".line > span"),
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.13,
            scrollTrigger: { trigger: title, start: "top 84%" },
          }
        );
      });

      /* ----- Char reveals ----- */
      document.querySelectorAll<HTMLElement>("[data-split-chars]").forEach((title) => {
        gsap.from(title.querySelectorAll(".ch"), {
          yPercent: 118,
          rotate: 5,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.022,
          scrollTrigger: { trigger: title, start: "top 86%" },
        });
      });

      /* ----- Generic fade-up ----- */
      document.querySelectorAll<HTMLElement>("[data-fade-up]").forEach((el) => {
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      /* ----- Services fan-in + hover straighten ----- */
      gsap.from(".service-card", {
        y: 130,
        opacity: 0,
        duration: 1.05,
        ease: "power3.out",
        stagger: 0.13,
        scrollTrigger: { trigger: ".service-cards", start: "top 82%" },
      });
      /* Phones show these as a swipe carousel — keep cards straight there. */
      const phone = window.matchMedia("(max-width: 640px)").matches;
      document.querySelectorAll<HTMLElement>(".service-card").forEach((card) => {
        const tilt = phone ? 0 : parseFloat(card.dataset.tilt || "0");
        gsap.set(card, { rotation: tilt });
        card.addEventListener("mouseenter", () =>
          gsap.to(card, { rotation: 0, y: -16, scale: 1.035, duration: 0.55, ease: "power3.out" })
        );
        card.addEventListener("mouseleave", () =>
          gsap.to(card, { rotation: tilt, y: 0, scale: 1, duration: 0.65, ease: "power3.out" })
        );
      });

      /* ----- Parallax collage (posters + polaroids) ----- */
      /* On phones the collage becomes a tight grid, so big offsets would make
         neighbours collide — keep only a hint of depth there. */
      const narrow = window.matchMedia("(max-width: 640px)");
      document.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
        // posters sit in a horizontal carousel on phones — no vertical drift
        if (phone && el.classList.contains("poster")) return;
        const speed = parseFloat(el.dataset.speed || "1");
        gsap.to(el, {
          y: () => (1 - speed) * (narrow.matches ? 60 : 340),
          invalidateOnRefresh: true,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("section") || el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        });
      });
      gsap.from(".polaroid", {
        y: 90,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: { trigger: ".toolkit-field", start: "top 85%" },
      });

      /* ----- Mashup Verge: vinyl keeps spinning, rows stagger in ----- */
      gsap.from(".track-row", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: ".track-list", start: "top 84%" },
      });

      /* ----- CTA wash ----- */
      gsap.to(".cta-wash", {
        opacity: 0.32,
        ease: "none",
        scrollTrigger: { trigger: ".cta", start: "top bottom", end: "top 30%", scrub: 1 },
      });
      gsap.to(".cta-wash", {
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: ".cta", start: "top 30%", end: "bottom bottom", scrub: 1 },
      });
      gsap.from(".cta-sub, .cta .btn-white", {
        y: 40,
        opacity: 0,
        duration: 0.95,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cta", start: "top 62%" },
      });

      /* ----- Section background colour journey (original anim-bg idea) ----- */
      document.querySelectorAll<HTMLElement>(".anim-bg").forEach((sec) => {
        const bg = sec.dataset.bg;
        if (!bg) return;
        ScrollTrigger.create({
          trigger: sec,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => gsap.to("body", { backgroundColor: bg, duration: 0.6, overwrite: "auto" }),
          onEnterBack: () => gsap.to("body", { backgroundColor: bg, duration: 0.6, overwrite: "auto" }),
        });
      });

      /* ----- Footer ----- */
      gsap.from(".footer-cols > *", {
        y: 46,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".footer", start: "top 78%" },
      });
      gsap.from(".footer-giant", {
        yPercent: 46,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ".footer", start: "top 85%" },
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
      lenis?.destroy();
    };
  }, []);

  return null;
}
