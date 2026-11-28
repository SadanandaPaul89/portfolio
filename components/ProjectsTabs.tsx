"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { projects } from "@/data/site";
import CarouselNav from "./CarouselNav";

const TABS = [
  { id: "all", label: "All Work" },
  { id: "backend", label: "Backend & Security" },
  { id: "product", label: "Products & AI" },
  { id: "web3", label: "Web3 & Research" },
] as const;

export default function ProjectsTabs() {
  const [active, setActive] = useState<string>("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const visible = projects.filter((p) => active === "all" || p.category === active);

  function switchTab(id: string) {
    setActive(id);
    requestAnimationFrame(() => {
      if (gridRef.current) {
        gridRef.current.scrollLeft = 0; // phone carousel: start at the first card of the new tab
        gsap.fromTo(
          gridRef.current.children,
          { y: 42, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: "power3.out", overwrite: true }
        );
      }
    });
  }

  return (
    <>
      <div className="tab-bar" role="tablist" aria-label="Filter projects">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            className={`tab${active === t.id ? " active" : ""}`}
            onClick={() => switchTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="proj-grid" ref={gridRef}>
        {visible.map((p) => (
          <a
            key={p.id}
            className={`proj-card ${p.accent}`}
            href={p.href}
            {...(p.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          >
            <span className="pc-top">
              <span className="pc-kicker">{p.categoryLabel}</span>
              <span className="pc-date">{p.date}</span>
            </span>
            <span className="pc-name">{p.name}</span>
            <span className="pc-sub">{p.desc}</span>
            <span className="pc-stack">
              {p.stack.map((s) => (
                <span key={s} className="pc-chip">{s}</span>
              ))}
            </span>
          </a>
        ))}
      </div>
      <CarouselNav target=".proj-grid" label="project" />
    </>
  );
}
