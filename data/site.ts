/**
 * Single source of truth for Sadananda Paul's portfolio.
 * Every fact here is drawn from his resume (Oct/Nov 2026), his public
 * GitHub / LinkedIn, his published patent, and Mashup Verge's public
 * releases on YouTube / JioSaavn / Gaana. Edit this file — not the
 * components — to update the site.
 */

export const site = {
  name: "Sadananda Paul",
  firstName: "Sadananda",
  knownAs: "Max",
  role: "Backend Developer & Product Builder",
  roles: [
    "Backend Developer",
    "Cybersecurity Researcher",
    "Product Builder",
    "President — Algorand Blockchain Club, SRM",
    "Creator — Mashup Verge",
  ],
  location: "Chennai, India",
  email: "connect@sadananda.dev",
  emailOfficial: "sadanandapaulofficial@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sadananda.dev",
  description:
    "Sadananda Paul is a third-year B.Tech CSE (Cybersecurity) student at SRM Ramapuram (CGPA 9.49), backend developer and product builder. Senior Developer Intern at Looklist (UK), President of the Algorand Blockchain Club at SRM, first-named inventor on Indian patent IN202641112818 A, and the creator behind Mashup Verge.",
  github: "https://github.com/SadanandaPaul89",
  linkedin: "https://www.linkedin.com/in/sadananda-paul-50352a329",
  instagram: "https://www.instagram.com/_sadananda_paul_",
};

export const stats = [
  { value: "9.49", label: "CGPA — B.Tech CSE (Cybersecurity)" },
  { value: "18+", label: "Public repositories on GitHub" },
  { value: "1st", label: "Prize — Numero Hack, Texus '25" },
  { value: "1", label: "Indian patent — first-named inventor" },
];

export const expertise = [
  {
    title: "Backend Engineering",
    desc: "Go & Node.js APIs built for concurrency, deployed on Linux and AWS, tested end-to-end.",
    tags: ["Go", "Node.js", "REST APIs", "MongoDB", "Supabase"],
    gradient: "grad-blue",
  },
  {
    title: "Cybersecurity & Research",
    desc: "Security-first engineering — vulnerability research, assessment workflows and OSINT, backed by Cisco CyberOps.",
    tags: ["Burp Suite", "OWASP ZAP", "Wireshark", "Pentesting", "OSINT"],
    gradient: "grad-green",
  },
  {
    title: "Web3 & Product Building",
    desc: "Decentralised products from idea to mainnet thinking — Sonic Wave, AlgoKit dApps and a patented audio-IP method.",
    tags: ["TypeScript", "Algorand", "Avalanche", "Blockchain", "Web3"],
    gradient: "grad-pink",
  },
  {
    title: "Leadership & Community",
    desc: "President of SRM's Algorand Blockchain Club and Operations Manager at 99th Floor — workshops, events and teams that ship.",
    tags: ["ABC SRM", "99th Floor", "HighOnAI", "Workshops", "Events"],
    gradient: "grad-orange",
  },
];

export const projects = [
  {
    id: "gourlsh",
    category: "backend",
    categoryLabel: "Backend · Go",
    name: "gourlsh — URL Shortener",
    desc: "A URL shortener API service written in Go and deployed on a Linux server. Go's concurrency model keeps request handling lightweight and fast; every endpoint tested with Postman.",
    stack: ["Go", "REST API", "Linux", "Postman"],
    href: "https://github.com/SadanandaPaul89/gourlsh",
    accent: "pc-go",
    date: "Jul 2025",
  },
  {
    id: "carrody",
    category: "product",
    categoryLabel: "Full-Stack · AI",
    name: "Carrody",
    desc: "AI-powered food delivery application with an AI nutritionist that recommends meals from daily nutrient requirements — recommendation logic inside a full-stack web app.",
    stack: ["Python", "React", "Node.js", "AI"],
    href: "https://github.com/SadanandaPaul89/carrody",
    accent: "pc-carrody",
    date: "Oct 2025",
  },
  {
    id: "sonic-wave",
    category: "web3",
    categoryLabel: "Web3 · TypeScript",
    name: "Sonic Wave",
    desc: "Decentralised music streaming platform that protects artists' digital rights, with on-chain streaming and multi-ecosystem support including Avalanche and Yellow Network.",
    stack: ["TypeScript", "Blockchain", "Web3"],
    href: "https://github.com/SadanandaPaul89/sonic-wave-player-api",
    accent: "pc-sonic",
    date: "Jun 2025",
  },
  {
    id: "eco-planner",
    category: "product",
    categoryLabel: "AI · Satellite Data",
    name: "ECO-Planner",
    desc: "AI-based surveying platform combining satellite data with historical survey data to map geography and estimate construction limits and pollution levels for urban planning.",
    stack: ["AI", "Satellite Data", "Urban Planning"],
    href: "https://github.com/SadanandaPaul89/Eco-Planner",
    accent: "pc-eco",
    date: "Feb 2025",
  },
  {
    id: "patent",
    category: "web3",
    categoryLabel: "Patent · Audio IP",
    name: "IN202641112818 A",
    desc: "First-named inventor: “Decentralized method for securing intellectual property for audio assets.” Filed 21 Sep 2026, published in Patent Office Journal 39/2026 — the research line behind Sonic Wave, taken formal.",
    stack: ["Blockchain", "Audio IP", "SRM IST"],
    href: "https://github.com/SadanandaPaul89",
    accent: "pc-patent",
    date: "Sep 2026",
  },
  {
    id: "security-research",
    category: "backend",
    categoryLabel: "Security Research",
    name: "Vulnerability Research",
    desc: "Structured audits of shipped open-source products in a private lab — fence tables, prior-disclosure checks, proof-of-concept verification and responsible private filing. The discipline: prove it on your own install, file it privately, claim only what's novel.",
    stack: ["Code Audit", "Lab Proofs", "Responsible Disclosure"],
    href: "#cves",
    accent: "pc-sec",
    date: "2026",
  },
];

export const experience = [
  {
    org: "Looklist — United Kingdom",
    role: "Senior Developer Intern",
    period: "Remote",
    points: [
      "Full-stack web application with AI integration — owned backend management and DevOps operations.",
    ],
  },
  {
    org: "LinksUs — Chennai",
    role: "Founder's Office Intern",
    period: "Feb 2025 — Dec 2025",
    points: [
      "Live website and web-app deployment on AWS + MongoDB, backend management and third-party API integrations, under industry mentorship.",
    ],
  },
  {
    org: "USDT Marketplace — Chennai",
    role: "Lead Marketing Intern",
    period: "Aug 2025 — Nov 2025",
    points: [
      "Crypto on-ramp / off-ramp workflows, RBI financial guidelines and compliance for digital-asset transactions in India.",
    ],
  },
  {
    org: "Red Users",
    role: "Cybersecurity Intern",
    period: "Oct 2024 — Nov 2024",
    points: ["Security fundamentals and practical assessment workflows."],
  },
];

export const leadership = [
  {
    org: "Algorand Blockchain Club — SRM IST Ramapuram",
    role: "President (ABC Lead)",
    period: "Present",
    points: [
      "Lead the institute's official Algorand club: technical workshops (including “Build Your First dApp with AlgoKit”), developer sessions, core-team management and recruitment.",
    ],
  },
  {
    org: "99th Floor Community — Chennai",
    role: "Operations Manager",
    period: "May 2025 — Present",
    points: [
      "Operations for a Web3 / AI builders' community — including the HighOnAI “Agents in Production” meetup in Bengaluru (sold out, 188 attendees).",
    ],
  },
  {
    org: "Campus Ambassador",
    role: "Viral Fission · Paytm · Arbitrum · Stellar · Perplexity · E-Cell IIT Guwahati",
    period: "2025 — Present",
    points: ["Representing builder and fintech ecosystems on campus."],
  },
];

export const toolkit = [
  { label: "Go", cls: "tl-go" },
  { label: "TS", cls: "tl-ts" },
  { label: "Py", cls: "tl-py" },
  { label: "Node", cls: "tl-node" },
  { label: "Next.js", cls: "tl-next" },
  { label: "React", cls: "tl-react" },
  { label: "Docker", cls: "tl-docker" },
  { label: "AWS", cls: "tl-aws" },
  { label: "Mongo", cls: "tl-mongo" },
  { label: "Linux", cls: "tl-linux" },
  { label: "Burp", cls: "tl-burp" },
  { label: "Git", cls: "tl-git" },
];

export const highlights = [
  {
    kicker: "Patent · Sep 2026",
    title: "Audio-IP, on-chain",
    sub: "IN202641112818 A — first-named inventor",
    cls: "art-patent",
  },
  {
    kicker: "Hackathon · Texus '25",
    title: "Numero Hack — 1st Prize",
    sub: "SRM Institute of Science & Technology",
    cls: "art-hack",
  },
  {
    kicker: "Workshop · Oct 2026",
    title: "Build Your First dApp",
    sub: "AlgoKit session — ABC SRM, Dept. of CSE (Cybersecurity)",
    cls: "art-dapp",
  },
  {
    kicker: "Hackathon · Chennai",
    title: "Avalanche Team1",
    sub: "Special Mention · $300 prize",
    cls: "art-avax",
  },
  {
    kicker: "Community · Bengaluru",
    title: "Agents in Production",
    sub: "HighOnAI × 99th Floor — sold out, 188 attendees",
    cls: "art-ai",
  },
  {
    kicker: "Symposium · 2026",
    title: "CyberCarnival",
    sub: "Core Contributor — national-level cybersecurity symposium",
    cls: "art-cyber",
  },
  {
    kicker: "National",
    title: "Build with India",
    sub: "Top 5000 team",
    cls: "art-india",
  },
  {
    kicker: "Certification · 2024",
    title: "Cisco CyberOps Associate",
    sub: "Cisco — with Cybersecurity Essentials",
    cls: "art-cisco",
  },
];

export const achievements = [
  "3 Published CVEs — VulnCheck CNA, Nov 2026 (CVE-2026-130587 · CVE-2026-130588 · CVE-2026-130589)",
  "First Prize — Numero Hack Hackathon, Texus 2025, SRM IST",
  "Special Mention + $300 — Avalanche Team1 Hackathon, Chennai",
  "Top 5000 Team — Build with India Hackathon",
  "First-named inventor — Indian Patent IN202641112818 A (audio-asset IP on-chain)",
  "Cisco CyberOps Associate (2024) · Cisco Cybersecurity Essentials (2024)",
  "Python Essentials — edX / IBM (2025) · Certified Cybersecurity Educator Professional (2025)",
  "Core Contributor — CyberCarnival 2026, SRM Ramapuram",
];

/**
 * Published CVEs — discovered by Sadananda Paul, responsibly disclosed and
 * published via VulnCheck (CNA) on 17 Nov 2026.
 */
export const cvesIntro =
  "Discovered by Sadananda Paul through structured code audits of shipped open-source products, runtime-verified in a private lab before private filing — responsibly disclosed and published via VulnCheck (CNA).";

export const cves = [
  {
    id: "CVE-2026-130587",
    product: "OpenFunction",
    flaw: "Privilege escalation via PodSpec",
    affected: "OpenFunction ≤ 1.2.0",
    cvss: "9.9",
    cvss4: "9.4",
    severity: "Critical",
    published: "17 Nov 2026",
    links: {
      cve: "https://www.cve.org/CVERecord?id=CVE-2026-130587",
      nvd: "https://nvd.nist.gov/vuln/detail/CVE-2026-130587",
      ghsa: "https://github.com/advisories/GHSA-cf4j-fpjj-66h6",
    },
  },
  {
    id: "CVE-2026-130588",
    product: "OpenFunction",
    flaw: "NULL-pointer dereference denial of service",
    affected: "OpenFunction ≤ 1.2.0",
    cvss: "6.5",
    cvss4: "7.1",
    severity: "Medium",
    published: "17 Nov 2026",
    links: {
      cve: "https://www.cve.org/CVERecord?id=CVE-2026-130588",
      nvd: "https://nvd.nist.gov/vuln/detail/CVE-2026-130588",
      ghsa: "https://github.com/advisories/GHSA-vj36-qjq6-9c4h",
    },
  },
  {
    id: "CVE-2026-130589",
    product: "Emitter",
    flaw: "Master key forgery",
    affected: "Emitter ≤ 3.1",
    cvss: "8.1",
    cvss4: "8.6",
    severity: "High",
    published: "17 Nov 2026",
    links: {
      cve: "https://www.cve.org/CVERecord?id=CVE-2026-130589",
      nvd: "https://nvd.nist.gov/vuln/detail/CVE-2026-130589",
      ghsa: "https://github.com/advisories/GHSA-f5vm-843q-8fq7",
    },
  },
];

/**
 * Mashup Verge — Sadananda's music label / creative alias.
 * Public footprint verified Nov 2026:
 *  - YouTube credits read “Mix and master: Sadananda Paul (Max)”
 *  - JioSaavn / Gaana list Sadananda Paul as composer & lyricist,
 *    Mashup Verge as singer / label on 2025 releases.
 */
export const mashupVerge = {
  handle: "@mashup_verge",
  instagram: "https://www.instagram.com/mashup_verge",
  youtubeVideo: "https://www.youtube.com/watch?v=czfKqQRVt4E",
  tagline:
    "Some love isn't about finding someone new in every lifetime. It's about recognising the same soul — in a different language, a different time, a different story.",
  about:
    "Mashup Verge is where the engineer becomes a listener. Cross-language blends — Hindi × English, Assamese arrangements, slowed-and-reverbed cuts — mixed and mastered by Sadananda Paul (Max), released on YouTube, Instagram and streaming platforms under his own name as composer and lyricist.",
  tracks: [
    {
      title: "People × Nainowale Ne",
      note: "The most-demanded mashup — full version on YouTube. Mix & master: Sadananda Paul (Max).",
      href: "https://www.youtube.com/watch?v=czfKqQRVt4E",
    },
    {
      title: "I Loved, I Lost — Will Linley",
      note: "English × Hindi blend, built on Will Linley's original.",
      href: "https://www.youtube.com/watch?v=czfKqQRVt4E",
    },
    {
      title: "Aradhya × Kaahe Mose × Tu Hai Toh × Dil Se Dil Tak × Maruthaani",
      note: "Five-song, cross-language feature mashup — released as a Reel with @mashup_verge as co-author.",
      href: "https://www.instagram.com/mashup_verge",
    },
    {
      title: "Chasing Shadows",
      note: "2025 single — Composer & lyricist: Sadananda Paul · Singer: Mashup Verge (Gaana / JioSaavn).",
      href: "https://gaana.com/song/chasing-shadows-477",
    },
    {
      title: "Le Chal Mujhe",
      note: "2025 single on the Mashup Verge label — composer Sadananda Paul.",
      href: "https://gaana.com/song/le-chal-mujhe-17",
    },
    {
      title: "Chasing the Sky · Dil Ka Safar · Tu Hai Wajaah",
      note: "Streaming catalogue on JioSaavn — credited to Mashup Verge & Sadananda Paul.",
      href: "https://www.jiosaavn.com/song/chasing-the-sky/ISU4SCRaWHk",
    },
  ],
};

export const education = {
  school: "SRM Institute of Science and Technology, Ramapuram, Chennai",
  degree: "B.Tech — Computer Science & Engineering (Cybersecurity)",
  period: "Aug 2024 — May 2028",
  detail: "CGPA 9.49 / 10 · Third Year, Fifth Semester (CSE-CS 'A')",
  coursework:
    "Operating Systems · Computer Organization · Advanced Programming Practice · Numerical Methods · Discrete Mathematics",
};
