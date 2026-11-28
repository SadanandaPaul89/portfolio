import Image from "next/image";
import Motion from "@/components/Motion";
import ProjectsTabs from "@/components/ProjectsTabs";
import CarouselNav from "@/components/CarouselNav";
import {
  site, stats, expertise, experience, leadership, toolkit,
  highlights, achievements, cves, cvesIntro, mashupVerge, education,
} from "@/data/site";

function RollLink({ href, label, short, className = "" }: { href: string; label: string; short?: string; className?: string }) {
  const text = short ? (
    <><span className="lbl-full">{label}</span><span className="lbl-short">{short}</span></>
  ) : label;
  return (
    <a className={`nav-link roll ${className}`} href={href} aria-label={short ? label : undefined}>
      <span className="roll-inner"><span>{text}</span><span aria-hidden="true">{text}</span></span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <Motion />
      <div id="mouseCursor" aria-hidden="true" />
      <div id="cursorFollower" aria-hidden="true" />

      <div id="page" className="site">
        {/* ================= HEADER ================= */}
        <header className="site-header">
          <nav className="nav-pill" aria-label="Primary">
            <RollLink href="#top" label="Home" className="nav-home" />
            <RollLink href="#work" label="Work" />
            <RollLink href="#about" label="About Me" short="About" />
            <RollLink href="#mashup-verge" label="Mashup Verge" short="Mashup" />
            <a className="connect-pill" href={`mailto:${site.email}`}>
              <span className="lbl-full">Let&apos;s</span>Connect <span className="arr">&#8599;</span>
            </a>
          </nav>
        </header>

        {/* ================= HERO ================= */}
        <section className="hero anim-bg" id="top" data-bg="#F2E7DA">
          <h1 className="hero-giant" aria-hidden="true">Sadananda</h1>

          <div className="hero-grid">
            <div className="hero-left">
              <h2 className="hero-hello reveal-line"><span>Hello, I&apos;m</span></h2>
              <h2 className="hero-name reveal-line"><span>Sadananda Paul</span></h2>
              <p className="hero-tag reveal-line">
                <span>
                  I build backends that scale —<br />
                  and secure them like an<br />attacker would.
                </span>
              </p>
              <div className="hero-roles" aria-label="Roles">
                {site.roles.map((r) => (
                  <span key={r} className="role-chip">{r}</span>
                ))}
              </div>
            </div>

            <div className="hero-center">
              <div className="hero-visual">
                <div className="vinyl-wrap">
                  <div className="vinyl" role="img" aria-label="Vinyl record — a nod to Mashup Verge, Sadananda's music label">
                    <div className="vinyl-label">
                      <strong>Mashup<br />Verge</strong>
                      <span>Est. by Max</span>
                    </div>
                  </div>
                </div>
                <div className="hero-card" aria-hidden="true">
                  <div className="hc-label">Currently</div>
                  <code>{`// SRM Ramapuram '28
CGPA 9.49 · CSE (Cyber)
$ go build ./...
✓ shipped`}</code>
                </div>
              </div>
            </div>
            <div className="hero-right" />
          </div>

          {[
            { cls: "f1", size: 300, speed: "1.25", priority: true },
            { cls: "f2", size: 190, speed: "0.8", priority: false },
            { cls: "f3", size: 150, speed: "1.1", priority: false },
            { cls: "f4", size: 170, speed: "0.9", priority: false },
          ].map((f) => (
            /* outer = scroll parallax (y), inner = idle float + mouse (y/x/rotation) */
            <span key={f.cls} className={`flower ${f.cls}`} data-speed={f.speed} aria-hidden="true">
              <Image
                className="flower-img"
                src="/assets/sunflower.png"
                alt=""
                width={f.size}
                height={f.size}
                priority={f.priority}
              />
            </span>
          ))}
          <div className="hero-fade" />

          <div className="hero-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= INTRO / ABOUT ================= */}
        <section className="intro anim-bg" id="about" data-bg="#FFFFFF">
          <p className="intro-text" data-split-words>
            I&apos;m a third-year cybersecurity engineer who ships product — Go APIs on Linux,
            full-stack apps on AWS, decentralised platforms on-chain — and leads the rooms
            where builders gather, from SRM&apos;s Algorand Club to Bengaluru&apos;s AI meetups.
          </p>
          <p className="intro-edu" data-fade-up>
            <strong>{education.school}</strong> — {education.degree}, {education.period}.<br />
            {education.detail}. Coursework: {education.coursework}.
          </p>
          <a className="btn-brown" href="#work">
            <span>See My Work</span> <span className="arr">&#8599;</span><i className="btn-fill" />
          </a>
        </section>

        {/* ================= EXPERTISE ================= */}
        <section className="services anim-bg" data-bg="#F2E7DA" aria-label="Expertise">
          <h2 className="services-title split-lines">
            <span className="line">What I can</span>
            <span className="line">Help you with?</span>
          </h2>
          <div className="service-cards">
            {expertise.map((e, i) => (
              <article
                key={e.title}
                className={`service-card ${i % 2 === 1 ? "tall" : ""}`}
                data-tilt={[-5, 4, -3, 5][i]}
              >
                <div className="sc-visual">
                  <div>
                    <div className={`shape ${["shape-circle", "shape-square", "shape-triangle", "shape-diamond"][i]} ${e.gradient}`}>
                      <i />
                    </div>
                    <p>{e.desc}</p>
                  </div>
                </div>
                <div className="sc-tags">
                  {e.tags.map((t) => (<span key={t}>{t}</span>))}
                </div>
                <div className={`sc-label ${e.gradient}-bg`}>
                  <h3>{e.title}</h3>
                </div>
              </article>
            ))}
          </div>
          <CarouselNav target=".service-cards" label="service" />
        </section>

        {/* ================= HIGHLIGHTS ARCHIVE ================= */}
        <section className="archive anim-bg" data-bg="#FFFFFF" aria-label="Highlights">
          <div className="archive-sticky">
            <h2 className="archive-title" data-split-chars>Selected<br />Signals</h2>
          </div>
          <div className="archive-field">
            {highlights.map((h, i) => (
              <figure key={h.title} className={`poster p${i + 1}`} data-speed={[1.3, 0.75, 1.5, 0.85, 1.2, 1.4, 0.9, 1.25][i]}>
                <div className={`poster-art ${h.cls}`}>
                  <span className="pa-brand">{h.kicker}</span>
                  <span className="pa-big">{h.title}</span>
                  <span className="pa-sub">{h.sub}</span>
                </div>
              </figure>
            ))}
          </div>
          <CarouselNav target=".archive-field" label="highlight" />
        </section>

        {/* ================= TOOLKIT ================= */}
        <section className="toolkit anim-bg" data-bg="#000000" aria-label="Toolkit">
          <h2 className="toolkit-title split-lines">
            <span className="line">My Engineering</span>
            <span className="line">Toolkit</span>
          </h2>
          <p className="toolkit-sub">Languages, platforms and security tools I reach for daily.</p>
          <div className="toolkit-field">
            {toolkit.map((t, i) => (
              <div
                key={t.label}
                className="polaroid"
                style={{ "--r": `${[-14, 9, -6, 16, -18, 7, -10, 13, -8, 18, -15, 6][i]}deg` } as React.CSSProperties}
                data-speed={[1.15, 0.8, 1.3, 0.9, 1.2, 0.75, 1.35, 0.85, 1.1, 0.95, 1.25, 0.8][i]}
              >
                <div className={`tool-logo ${t.cls}`}>{t.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <section className="projects anim-bg" id="work" data-bg="#000000">
          <h2 className="projects-title" data-split-chars>Beyond the Code</h2>
          <ProjectsTabs />
          <div className="projects-cta">
            <a className="btn-orange" href={site.github} target="_blank" rel="noopener noreferrer">
              All Repositories on GitHub <span className="arr">&#8599;</span>
            </a>
          </div>
        </section>

        {/* ================= EXPERIENCE ================= */}
        <section className="experience anim-bg" data-bg="#FFFFFF" aria-label="Experience and leadership">
          <h2 className="section-title split-lines">
            <span className="line">Experience &amp;</span>
            <span className="line">Leadership</span>
          </h2>
          <div className="exp-wrap">
            <h3 className="exp-group-title">Experience</h3>
            {experience.map((x) => (
              <article key={x.org} className="exp-row" data-fade-up>
                <div>
                  <div className="exp-org">{x.org}</div>
                  <div className="exp-role">{x.role}</div>
                </div>
                <div className="exp-period">{x.period}</div>
                <p className="exp-points">{x.points.join(" ")}</p>
              </article>
            ))}
            <h3 className="exp-group-title">Leadership</h3>
            {leadership.map((x) => (
              <article key={x.org} className="exp-row" data-fade-up>
                <div>
                  <div className="exp-org">{x.org}</div>
                  <div className="exp-role">{x.role}</div>
                </div>
                <div className="exp-period">{x.period}</div>
                <p className="exp-points">{x.points.join(" ")}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ================= ACHIEVEMENTS ================= */}
        <section className="achievements anim-bg" data-bg="#F2E7DA" aria-label="Achievements">
          <h2 className="section-title split-lines">
            <span className="line">Recognition</span>
          </h2>
          <div className="ach-list">
            {achievements.map((a) => (
              <div key={a} className="ach-item" data-fade-up>{a}</div>
            ))}
          </div>
        </section>

        {/* ================= PUBLISHED CVEs ================= */}
        <section className="cves anim-bg" id="cves" data-bg="#FFFFFF" aria-label="Published CVEs">
          <h2 className="section-title split-lines">
            <span className="line">Security Research —</span>
            <span className="line">Published CVEs</span>
          </h2>
          <p className="cve-intro" data-fade-up>{cvesIntro}</p>
          <div className="cve-grid">
            {cves.map((c) => (
              <article key={c.id} className="cve-card" data-fade-up>
                <div className="cve-top">
                  <span className={`cve-sev sev-${c.severity.toLowerCase()}`}>
                    {c.severity} · CVSS {c.cvss}
                  </span>
                  <span className="cve-date">Published {c.published}</span>
                </div>
                <h3 className="cve-id">{c.id}</h3>
                <div className="cve-product">{c.product}</div>
                <p className="cve-flaw">{c.flaw}</p>
                <dl className="cve-meta">
                  <div><dt>Affected</dt><dd>{c.affected}</dd></div>
                  <div><dt>CVSS v3.1</dt><dd>{c.cvss} — {c.severity}</dd></div>
                  <div><dt>CVSS v4.0</dt><dd>{c.cvss4}</dd></div>
                </dl>
                <div className="cve-links">
                  <a href={c.links.cve} target="_blank" rel="noopener noreferrer">CVE.org &#8599;</a>
                  <a href={c.links.nvd} target="_blank" rel="noopener noreferrer">NVD &#8599;</a>
                  <a href={c.links.ghsa} target="_blank" rel="noopener noreferrer">GitHub Advisory &#8599;</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================= MASHUP VERGE ================= */}
        <section className="mashup anim-bg" id="mashup-verge" data-bg="#0A0806" aria-label="Mashup Verge">
          <div className="mashup-head">
            <div className="vinyl" role="img" aria-label="Mashup Verge vinyl record">
              <div className="vinyl-label">
                <strong>Mashup<br />Verge</strong>
                <span>Side B</span>
              </div>
            </div>
            <div>
              <div className="mashup-kicker">The Creative Side · {mashupVerge.handle}</div>
              <h2 className="mashup-title" data-split-chars>Mashup Verge</h2>
              <p className="mashup-about">{mashupVerge.about}</p>
            </div>
          </div>

          <blockquote className="mashup-quote" data-fade-up>
            “{mashupVerge.tagline}”
          </blockquote>

          <div className="track-list">
            {mashupVerge.tracks.map((t, i) => (
              <a key={t.title} className="track-row" href={t.href} target="_blank" rel="noopener noreferrer">
                <span className="track-num">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="track-name">{t.title}</span>
                  <span className="track-note" style={{ display: "block" }}>{t.note}</span>
                </span>
                <span className="track-link">Listen &#8599;</span>
              </a>
            ))}
          </div>

          <div className="mashup-links">
            <a className="btn-orange" href={mashupVerge.youtubeVideo} target="_blank" rel="noopener noreferrer">
              Watch on YouTube <span className="arr">&#8599;</span>
            </a>
            <a className="btn-white" href={mashupVerge.instagram} target="_blank" rel="noopener noreferrer">
              {mashupVerge.handle} on Instagram <span className="arr">&#8599;</span>
            </a>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="cta anim-bg" data-bg="#F2E7DA">
          <div className="cta-wash" />
          <h2 className="cta-title split-lines">
            <span className="line">Great Things</span>
            <span className="line">Begin Together.</span>
          </h2>
          <p className="cta-sub">
            An internship, a backend that needs building, a system that needs
            securing — or a track that needs blending. My inbox is open.
          </p>
          <div className="cta-actions">
            <a className="btn-white" href={`mailto:${site.email}`}>
              {site.email} <span className="arr">&#8599;</span>
            </a>
            <a className="btn-white" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn <span className="arr">&#8599;</span>
            </a>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="footer anim-bg" data-bg="#F3E7CF">
          <div className="footer-cols">
            <div className="footer-brand">
              <p>Secure Backends.<br />Shipped Products.<br />Songs That Blend Worlds.</p>
              <small>
                Sadananda Paul (Max) — B.Tech CSE (Cybersecurity), SRM IST Ramapuram,
                Chennai. Backend developer, security researcher, community lead,
                and the mix &amp; master behind Mashup Verge.
              </small>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <a href="#top">Home</a>
              <a href="#work">Work</a>
              <a href="#about">About Me</a>
              <a href="#mashup-verge">Mashup Verge</a>
            </div>
            <div className="footer-col">
              <h4>Connect Me On</h4>
              <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href={mashupVerge.instagram} target="_blank" rel="noopener noreferrer">Mashup Verge</a>
            </div>
          </div>
          <div className="footer-giant" aria-hidden="true">Sadananda</div>
          <div className="footer-bottom">
            <span>Proudly Crafted in India</span>
            <span>&copy; {new Date().getFullYear()} Sadananda Paul</span>
            <span>All Rights Reserved</span>
          </div>
        </footer>
      </div>
    </>
  );
}
