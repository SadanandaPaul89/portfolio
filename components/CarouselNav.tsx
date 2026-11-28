"use client";

import { useEffect, useState } from "react";

/**
 * Prev/next arrows + "2 / 6" counter for a horizontal scroll-snap carousel.
 * The carousel itself is pure CSS (phones only); this finds it by selector,
 * steps one card per click and tracks position from its scroll events.
 * Hidden above 640px via CSS, where the containers are grids again.
 */
export default function CarouselNav({ target, label }: { target: string; label: string }) {
  const [state, setState] = useState({ index: 0, count: 0 });

  const el = () => document.querySelector<HTMLElement>(target);
  const step = (track: HTMLElement) => {
    const first = track.children[0] as HTMLElement | undefined;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first ? first.offsetWidth + gap : track.clientWidth;
  };

  useEffect(() => {
    const track = el();
    if (!track) return;
    const update = () => {
      const s = step(track);
      setState({
        index: Math.min(track.children.length - 1, Math.max(0, Math.round(track.scrollLeft / s))),
        count: track.children.length,
      });
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // project tabs swap the cards in place
    const mo = new MutationObserver(update);
    mo.observe(track, { childList: true });
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mo.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  const go = (dir: 1 | -1) => {
    const track = el();
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: dir * step(track), behavior: reduced ? "auto" : "smooth" });
  };

  const { index, count } = state;
  if (count < 2) return null;

  return (
    <div className="carousel-nav" role="group" aria-label={`${label} carousel controls`}>
      <button type="button" className="carousel-btn" onClick={() => go(-1)} disabled={index === 0} aria-label={`Previous ${label}`}>
        <span aria-hidden="true">&#8592;</span>
      </button>
      <span className="carousel-count" aria-live="polite">
        {index + 1} / {count}
      </span>
      <button type="button" className="carousel-btn" onClick={() => go(1)} disabled={index >= count - 1} aria-label={`Next ${label}`}>
        <span aria-hidden="true">&#8594;</span>
      </button>
    </div>
  );
}
