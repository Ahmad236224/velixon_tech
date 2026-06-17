import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Code2, Bot, Cloud, Database, Palette, Rocket,
  ArrowRight, ArrowUpRight, Check, Plus, Minus, Menu, X,
  Star, Zap, Terminal, Mail, Github, Linkedin, Twitter,
} from "lucide-react";

/* ────────────────────────────────────────────────────────────
   EDIT EVERYTHING HERE  →  brand, contact, services, stats, FAQ.
──────────────────────────────────────────────────────────── */
const CONFIG = {
  brand: "Velixon",
  suffix: "Technologies",
  fullName: "Velixon Technologies",
  email: "hello@velixontech.com",
  phone: "+92 300 000 0000",
  upworkRating: "5.0",
  location: "Lahore, PK · Remote worldwide",
};

const SERVICES = [
  { icon: Code2, title: "Custom Software Development", desc: "Web & mobile products built to spec — clean architecture, tested, and made to last beyond launch." },
  { icon: Bot, title: "AI & Automation", desc: "LLM integrations, AI agents, and workflow automation that quietly remove hours of manual work every week." },
  { icon: Cloud, title: "Cloud & DevOps", desc: "Scalable AWS infrastructure, CI/CD pipelines, and monitoring so your systems stay fast and never go dark." },
  { icon: Database, title: "Data Engineering", desc: "Pipelines, warehouses, and dashboards that turn scattered data into decisions you can actually trust." },
  { icon: Palette, title: "Product & UI/UX Design", desc: "From Figma to production — interfaces that feel effortless and convert visitors into paying users." },
  { icon: Rocket, title: "MVP & SaaS Launch", desc: "Idea to revenue in weeks. Full platforms with auth, billing, and analytics wired in from day one." },
];

const STEPS = [
  { n: "01", title: "Discover & Strategize", desc: "A focused working session to map your goals, constraints, and success metrics. You leave with a clear roadmap — scope, timeline, and price. No surprises.", points: ["Goal alignment", "Solution architecture", "Defined success metrics", "Transparent scope"] },
  { n: "02", title: "Design & Build", desc: "We blueprint before we build, then ship in weekly increments. You see real progress every sprint — never a black box for three months.", points: ["UX & visual design", "Weekly shipping cadence", "Quality assurance built-in", "Readable, documented code"] },
  { n: "03", title: "Launch & Scale", desc: "We go live, watch the numbers, and tune for performance and cost. Optional retainers keep your product evolving as you grow.", points: ["Production deployment", "Performance monitoring", "Cost optimization", "Ongoing support"] },
];

const STATS = [
  { value: 120, suffix: "+", label: "Projects shipped" },
  { value: 60, suffix: "+", label: "Clients served" },
  { value: 8, suffix: " yrs", label: "Building software" },
  { value: 99.9, suffix: "%", label: "Uptime delivered" },
];

const TECH = ["React", "Next.js", "Node.js", "TypeScript", "Python", "AWS", "PostgreSQL", "Docker", "n8n", "OpenAI", "Supabase", "Figma"];

const TESTIMONIALS = [
  { quote: "They shipped our MVP in five weeks and it just worked. Felt like an internal team, not a vendor we had to manage.", name: "Sarah K.", role: "Founder · SaaS Startup" },
  { quote: "Rebuilt our data pipeline and found cloud spend we didn't know we were burning. Reports now run in seconds, not hours.", name: "Marcus D.", role: "Head of Product · Fintech" },
  { quote: "Senior engineers who actually understood the problem. They delivered the automation we'd been stuck on for months.", name: "James R.", role: "CTO · Logistics" },
];

const FAQS = [
  { q: "What kind of projects do you take on?", a: "Custom web and mobile apps, AI & automation systems, data platforms, and SaaS MVPs. If it ships software that earns its keep, it's in scope. We turn down work we can't make succeed." },
  { q: "How long does a typical project take?", a: "Discovery to measurable impact is usually 2–6 weeks for focused builds. Larger platforms scope in phases with a weekly shipping cadence so you always see progress." },
  { q: "Do you work on existing codebases?", a: "Often. We audit, stabilise, then extend. Expect an architecture overview and a prioritised plan within the first week — not just vibes." },
  { q: "How do you price projects?", a: "Fixed-scope quotes for defined builds, or monthly retainers for ongoing work. You get the number up front in writing before anything starts." },
  { q: "Do you provide ongoing support?", a: "Yes. Retainers cover maintenance, monitoring, new features, and a regular architecture review so your product keeps getting better." },
  { q: "Where is your team based?", a: `We're based in ${CONFIG.location.split("·")[0].trim()} and work remotely with clients worldwide across overlapping hours.` },
];

const TERMINAL_LINES = [
  { text: `$ ${CONFIG.brand.toLowerCase()} deploy --env production`, tone: "prompt", pause: 420 },
  { text: "→ provisioning infrastructure ......... ok", tone: "muted" },
  { text: "→ test suite: 482 passing / 0 failing", tone: "muted" },
  { text: "→ bundle optimised   −64% size", tone: "accent" },
  { text: "→ deploying to edge network .......... ok", tone: "muted" },
  { text: "✓ live at app.yourbrand.com", tone: "success", pause: 600 },
];

/* ── Scroll reveal wrapper ─────────────────────────────────── */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { setVis(true); io.unobserve(el); } }),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${vis ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ── Count-up number ───────────────────────────────────────── */
function Counter({ value, suffix = "", duration = 1700 }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(value * eased);
            if (p < 1) requestAnimationFrame(tick);
            else setN(value);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);
  const display = Number.isInteger(value) ? Math.round(n) : n.toFixed(1);
  return <span ref={ref}>{display}{suffix}</span>;
}

/* ── Live typing terminal ──────────────────────────────────── */
function TerminalBox() {
  const lines = useMemo(() => TERMINAL_LINES, []);
  const [done, setDone] = useState([]);
  const [current, setCurrent] = useState("");
  const [li, setLi] = useState(0);
  const [ci, setCi] = useState(0);

  useEffect(() => {
    if (li >= lines.length) return;
    const full = lines[li].text;
    if (ci <= full.length) {
      const t = setTimeout(() => { setCurrent(full.slice(0, ci)); setCi(ci + 1); }, 16 + Math.random() * 26);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setDone((d) => [...d, lines[li]]);
      setCurrent("");
      setCi(0);
      setLi((i) => i + 1);
    }, lines[li].pause || 280);
    return () => clearTimeout(t);
  }, [ci, li, lines]);

  return (
    <div className="term">
      <div className="term-bar">
        <span className="dot" /><span className="dot" /><span className="dot" />
        <span className="term-title">{CONFIG.brand.toLowerCase()} · production.log</span>
      </div>
      <div className="term-body">
        {done.map((l, i) => (
          <div key={i} className={`term-line t-${l.tone}`}>{l.text}</div>
        ))}
        {li < lines.length && (
          <div className={`term-line t-${lines[li].tone}`}>{current}<span className="caret" /></div>
        )}
        {li >= lines.length && <div className="term-line t-prompt">$ <span className="caret" /></div>}
      </div>
    </div>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [["Services", "#services"], ["Process", "#process"], ["Work", "#work"], ["FAQ", "#faq"]];

  return (
    <div className="root">
      <style>{CSS}</style>
      <div className="bg-grid" /><div className="bg-glow" /><div className="grain" />

      {/* NAV */}
      <header className={`nav ${scrolled ? "nav-solid" : ""}`}>
        <div className="wrap nav-inner">
          <a href="#top" className="logo">
            <span className="logo-mark"><Terminal size={16} /></span>
            <span className="logo-text">{CONFIG.brand}<span className="logo-dot">.</span></span>
          </a>
          <nav className="nav-links">
            {nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          </nav>
          <a href="#contact" className="btn btn-sm btn-accent nav-cta">Book a call <ArrowRight size={15} /></a>
          <button className="nav-burger" onClick={() => setNavOpen((v) => !v)} aria-label="Menu">
            {navOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {navOpen && (
          <div className="nav-mobile">
            {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setNavOpen(false)}>{label}</a>)}
            <a href="#contact" className="btn btn-accent" onClick={() => setNavOpen(false)}>Book a call <ArrowRight size={15} /></a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="hero wrap">
        <div className="hero-left">
          <Reveal><span className="eyebrow"><span className="pulse" /> Software studio · results that ship</span></Reveal>
          <Reveal delay={80}>
            <h1 className="h1">Software that <span className="accent-grad">pays for itself.</span></h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="lede">We turn business goals into reliable digital products — cutting manual work and adding revenue from the very first release.</p>
          </Reveal>
          <Reveal delay={240}>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-accent btn-lg">Book a discovery call <ArrowRight size={18} /></a>
              <a href="#work" className="btn btn-ghost btn-lg">See our work</a>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <div className="proof">
              <span className="stars">{[0,1,2,3,4].map(i => <Star key={i} size={14} fill="currentColor" />)}</span>
              <span><strong>{CONFIG.upworkRating}</strong> on Upwork</span>
              <span className="sep" />
              <span><strong>20,000+</strong> users shipped</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={200} className="hero-right">
          <TerminalBox />
          <div className="float-card fc-1"><Zap size={15} /><div><b>142ms</b><span>response</span></div></div>
          <div className="float-card fc-2"><Check size={15} /><div><b>99.9%</b><span>uptime</span></div></div>
          <div className="float-card fc-3"><Database size={15} /><div><b>−60%</b><span>cost</span></div></div>
        </Reveal>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {[...Array(2)].map((_, k) => (
            <span key={k} className="marquee-group">
              {["Custom Software","AI & Automation","Cloud & DevOps","Data Engineering","Product Design","SaaS MVPs","Quality Assurance","Performance"].map((t) => (
                <span key={t} className="marquee-item">{t}<span className="diamond">◆</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section id="services" className="wrap section">
        <Reveal><span className="kicker">What we build</span></Reveal>
        <Reveal delay={60}><h2 className="h2">Six capabilities. One promise: software that grows with your business.</h2></Reveal>
        <div className="grid-3 services">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <div className="card service-card">
                <div className="svc-icon"><s.icon size={20} /></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <a href="#contact" className="card-link">Learn more <ArrowUpRight size={15} /></a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="wrap">
        <div className="stats-band">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="stat">
              <div className="stat-num"><Counter value={s.value} suffix={s.suffix} /></div>
              <div className="stat-label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="wrap section">
        <Reveal><span className="kicker">The process</span></Reveal>
        <Reveal delay={60}><h2 className="h2">From vision to value. Transparent at every step.</h2></Reveal>
        <div className="grid-3 steps">
          {STEPS.map((st, i) => (
            <Reveal key={st.n} delay={i * 90}>
              <div className="card step-card">
                <span className="step-n">{st.n}</span>
                <h3>{st.title}</h3>
                <p>{st.desc}</p>
                <ul>{st.points.map((p) => <li key={p}><Check size={15} /> {p}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WORK / CASE STUDY */}
      <section id="work" className="wrap section">
        <Reveal><span className="kicker">Featured result</span></Reveal>
        <Reveal delay={60}><h2 className="h2">How we cut a client's reporting time by 92% in one sprint.</h2></Reveal>
        <Reveal delay={120}>
          <div className="case">
            <div className="case-metrics">
              {[["92%","faster reporting"],["−60%","cloud spend"],["2 wk","to launch"],["0","new hires needed"]].map(([n,l]) => (
                <div key={l} className="case-metric"><b>{n}</b><span>{l}</span></div>
              ))}
            </div>
            <p className="case-quote">
              “They rebuilt our analytics stack in two sprints, automated the entire pipeline, and found cloud spend we didn't know we were burning. Reports that took hours now run in seconds.”
            </p>
            <div className="case-by">
              <div className="avatar">SK</div>
              <div><b>Sarah K.</b><span>Head of Product · Fintech</span></div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* TECH */}
      <section className="wrap section-tight">
        <Reveal><p className="tech-lead">The tools we ship with</p></Reveal>
        <div className="tech-grid">
          {TECH.map((t, i) => (
            <Reveal key={t} delay={i * 35}><span className="tech-chip">{t}</span></Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="wrap section">
        <Reveal><span className="kicker">Client stories</span></Reveal>
        <Reveal delay={60}><h2 className="h2">The best reviews come with a deploy URL.</h2></Reveal>
        <div className="grid-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <div className="card quote-card">
                <span className="stars sm">{[0,1,2,3,4].map(j => <Star key={j} size={13} fill="currentColor" />)}</span>
                <p>"{t.quote}"</p>
                <div className="case-by">
                  <div className="avatar">{t.name.split(" ").map(w=>w[0]).join("")}</div>
                  <div><b>{t.name}</b><span>{t.role}</span></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="wrap section">
        <Reveal><span className="kicker">FAQ</span></Reveal>
        <Reveal delay={60}><h2 className="h2">Good questions. Straight answers.</h2></Reveal>
        <div className="faq">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 50}>
              <div className={`faq-item ${openFaq === i ? "open" : ""}`}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{f.q}</span>{openFaq === i ? <Minus size={18} /> : <Plus size={18} />}
                </button>
                <div className="faq-a"><p>{f.a}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="wrap section">
        <Reveal>
          <div className="cta">
            <div className="cta-glow" />
            <h2 className="h2">Ready to build something that actually works?</h2>
            <p>Book a free 30-minute call. We'll look at your use case, tell you what's possible, and give you a straight answer — whether that means working with us or not.</p>
            <div className="hero-cta center">
              <a href={`mailto:${CONFIG.email}`} className="btn btn-accent btn-lg">Book a discovery call <ArrowRight size={18} /></a>
              <a href={`mailto:${CONFIG.email}`} className="btn btn-ghost btn-lg">{CONFIG.email}</a>
            </div>
            <p className="cta-fine">No sales pitch. No commitment. Just honest engineering advice.</p>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <a href="#top" className="logo">
              <span className="logo-mark"><Terminal size={16} /></span>
              <span className="logo-text">{CONFIG.brand}<span className="logo-dot">.</span></span>
            </a>
            <p>{CONFIG.fullName} — reliable software that delivers measurable results. Built for growth. Designed for impact.</p>
            <div className="socials">
              <a href="#" aria-label="GitHub"><Github size={17} /></a>
              <a href="#" aria-label="LinkedIn"><Linkedin size={17} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={17} /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            {SERVICES.map((s) => <a key={s.title} href="#services">{s.title}</a>)}
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#services">Services</a><a href="#process">Process</a>
            <a href="#work">Work</a><a href="#faq">FAQ</a>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`mailto:${CONFIG.email}`}><Mail size={14} /> {CONFIG.email}</a>
            <a href={`tel:${CONFIG.phone}`}>{CONFIG.phone}</a>
            <span className="footer-loc">{CONFIG.location}</span>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} {CONFIG.fullName}. All rights reserved.</span>
          <span className="footer-links"><a href="#">Privacy</a> · <a href="#">Terms</a></span>
        </div>
      </footer>
    </div>
  );
}

const CSS = `
/* ── TEXAR brand font · drop your licensed files into /fonts and it takes over automatically ── */
@font-face{font-family:'Texar';src:url('/fonts/TEXAR.otf') format('opentype');font-weight:400;font-style:normal;font-display:swap}
/* Fallbacks for the preview (Sora ≈ Texar's geometric tech feel) */
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

.root{
  /* COLOR SYSTEM — change these to reskin the whole site */
  --bg:#E5E4E2;          /* platinum (primary background) */
  --bg2:#EDEDEB;         /* lighter platinum band */
  --surface:#FBFBFA;     /* card */
  --surface2:#FFFFFF;    /* elevated / hover */
  --ink:#15191F;         /* headings */
  --text:#3f4855;        /* body */
  --muted:#64748B;       /* secondary (your slate) */
  --muted2:#94A3B8;
  --line:rgba(21,25,31,.10); --line2:rgba(21,25,31,.055);
  --accent:#FF6B00;      /* brand / accent */
  --accent2:#E85F00;     /* accent hover */
  --accent-dim:rgba(255,107,0,.10);
  --max:1200px;
  /* TYPOGRAPHY — Texar is primary across the board; switch --font-body to var(--font-sans) if Texar feels heavy as body text */
  --font-sans:'Sora',-apple-system,sans-serif;
  --font-display:'Texar',var(--font-sans);
  --font-body:'Texar','Hanken Grotesk',var(--font-sans);
  --font-mono:'JetBrains Mono',monospace;

  position:relative; min-height:100vh; background:var(--bg); color:var(--text);
  font-family:var(--font-body); line-height:1.55; overflow-x:hidden; -webkit-font-smoothing:antialiased;
}
.root *{box-sizing:border-box}
.root a{color:inherit;text-decoration:none}
.root ::selection{background:var(--accent);color:#fff}

/* atmosphere */
.bg-grid{position:fixed;inset:0;z-index:0;pointer-events:none;
  background-image:linear-gradient(var(--line2) 1px,transparent 1px),linear-gradient(90deg,var(--line2) 1px,transparent 1px);
  background-size:64px 64px;mask-image:radial-gradient(ellipse 90% 70% at 50% 0%,#000 30%,transparent 75%);opacity:.7}
.bg-glow{position:fixed;top:-28%;left:50%;transform:translateX(-50%);width:1100px;height:720px;z-index:0;pointer-events:none;
  background:radial-gradient(circle,rgba(255,107,0,.14),transparent 62%);filter:blur(20px);animation:glow 9s ease-in-out infinite alternate}
@keyframes glow{from{opacity:.55;transform:translateX(-52%) scale(.95)}to{opacity:.9;transform:translateX(-48%) scale(1.05)}}
.grain{position:fixed;inset:0;z-index:1;pointer-events:none;opacity:.025;mix-blend-mode:multiply;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}

.wrap{position:relative;z-index:2;max-width:var(--max);margin:0 auto;padding:0 24px;width:100%}
.section{padding:110px 24px}
.section-tight{padding:48px 24px}

.reveal{opacity:0;transform:translateY(26px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1)}
.reveal.in{opacity:1;transform:none}

/* typography */
.h1{font-family:var(--font-display);font-weight:700;font-size:clamp(2.6rem,6vw,4.6rem);line-height:1.03;letter-spacing:-.02em;color:var(--ink);margin:18px 0 0}
.h2{font-family:var(--font-display);font-weight:600;font-size:clamp(1.7rem,3.4vw,2.7rem);line-height:1.1;letter-spacing:-.01em;color:var(--ink);max-width:760px;margin:14px 0 48px}
.accent-grad{background:linear-gradient(100deg,var(--accent),#ff9a4d);-webkit-background-clip:text;background-clip:text;color:transparent}
.kicker{font-family:var(--font-mono);font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;color:var(--accent);font-weight:500}
.eyebrow{display:inline-flex;align-items:center;gap:9px;font-family:var(--font-mono);font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);padding:7px 13px;border:1px solid var(--line);border-radius:100px;background:var(--surface);box-shadow:0 1px 2px rgba(21,25,31,.04)}
.pulse{width:7px;height:7px;border-radius:50%;background:var(--accent);animation:pulse 2s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(255,107,0,.5)}70%{box-shadow:0 0 0 7px transparent}100%{box-shadow:0 0 0 0 transparent}}
.lede{font-size:clamp(1.05rem,1.6vw,1.22rem);color:var(--muted);max-width:520px;margin:24px 0 0}

/* nav */
.nav{position:fixed;top:0;left:0;right:0;z-index:50;transition:.3s;border-bottom:1px solid transparent}
.nav-solid{background:rgba(229,228,226,.82);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.nav-inner{display:flex;align-items:center;justify-content:space-between;height:68px}
.logo{display:flex;align-items:center;gap:10px}
.logo-mark{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:var(--accent);color:#fff;box-shadow:0 4px 12px -3px rgba(255,107,0,.5)}
.logo-text{font-family:var(--font-display);font-weight:700;font-size:1.18rem;letter-spacing:-.01em;color:var(--ink)}
.logo-dot{color:var(--accent)}
.nav-links{display:flex;gap:30px;font-size:.93rem;color:var(--muted)}
.nav-links a{transition:.2s}.nav-links a:hover{color:var(--ink)}
.nav-cta{margin-left:8px}
.nav-burger{display:none;background:none;border:none;color:var(--ink);cursor:pointer}
.nav-mobile{position:relative;z-index:2;background:var(--surface2);border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:4px;padding:16px 24px 22px}
.nav-mobile a{padding:11px 0;color:var(--muted);font-size:1rem}
.nav-mobile .btn{margin-top:10px;justify-content:center}

/* buttons */
.btn{display:inline-flex;align-items:center;gap:8px;font-family:var(--font-display);font-weight:600;font-size:.95rem;padding:12px 20px;border-radius:11px;cursor:pointer;border:1px solid transparent;transition:.22s;white-space:nowrap}
.btn-sm{padding:9px 15px;font-size:.88rem}
.btn-lg{padding:15px 26px;font-size:1rem}
.btn-accent{background:var(--accent);color:#fff;box-shadow:0 6px 18px -6px rgba(255,107,0,.55)}
.btn-accent:hover{background:var(--accent2);transform:translateY(-2px);box-shadow:0 14px 32px -10px rgba(255,107,0,.6)}
.btn-ghost{background:var(--surface2);color:var(--ink);border-color:var(--line)}
.btn-ghost:hover{background:#fff;border-color:rgba(21,25,31,.2);transform:translateY(-2px);box-shadow:0 8px 20px -10px rgba(21,25,31,.25)}

/* hero */
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:64px;align-items:center;padding-top:160px;padding-bottom:90px}
.hero-cta{display:flex;gap:14px;margin-top:34px;flex-wrap:wrap}
.hero-cta.center{justify-content:center}
.proof{display:flex;align-items:center;gap:14px;margin-top:30px;font-size:.9rem;color:var(--muted);flex-wrap:wrap}
.proof strong{color:var(--ink)}
.stars{display:inline-flex;gap:2px;color:var(--accent)}
.stars.sm{margin-bottom:6px}
.sep{width:1px;height:16px;background:var(--line)}
.hero-right{position:relative}

/* terminal (kept dark for contrast against platinum) */
.term{background:linear-gradient(180deg,#1b1f26,#13161b);border:1px solid rgba(21,25,31,.18);border-radius:16px;overflow:hidden;box-shadow:0 30px 70px -28px rgba(21,25,31,.45),inset 0 1px 0 rgba(255,255,255,.06)}
.term-bar{display:flex;align-items:center;gap:7px;padding:13px 16px;border-bottom:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03)}
.dot{width:11px;height:11px;border-radius:50%}
.dot:first-child{background:#ff5f57}.dot:nth-child(2){background:#febc2e}.dot:nth-child(3){background:#28c840}
.term-title{margin-left:8px;font-family:var(--font-mono);font-size:.74rem;color:#7a828e}
.term-body{padding:20px 18px;font-family:var(--font-mono);font-size:.84rem;line-height:1.95;min-height:236px}
.term-line{white-space:pre-wrap;word-break:break-word}
.t-prompt{color:#eef0f3}.t-muted{color:#9aa2ae}.t-accent{color:#ff9a4d}.t-success{color:#5fe08a}
.caret{display:inline-block;width:8px;height:15px;background:var(--accent);margin-left:3px;vertical-align:-2px;animation:blink 1s steps(2) infinite}
@keyframes blink{50%{opacity:0}}

.float-card{position:absolute;display:flex;align-items:center;gap:9px;background:var(--surface2);border:1px solid var(--line);border-radius:12px;padding:10px 13px;box-shadow:0 14px 30px -12px rgba(21,25,31,.28);color:var(--accent);animation:float 5s ease-in-out infinite}
.float-card div{display:flex;flex-direction:column;line-height:1.1}
.float-card b{color:var(--ink);font-size:.92rem;font-family:var(--font-mono)}
.float-card span{color:var(--muted);font-size:.68rem;text-transform:uppercase;letter-spacing:.08em}
.fc-1{top:-22px;right:-14px;animation-delay:0s}
.fc-2{bottom:54px;left:-30px;animation-delay:1.4s}
.fc-3{bottom:-20px;right:30px;animation-delay:2.6s}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}

/* marquee */
.marquee{position:relative;z-index:2;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:20px 0;overflow:hidden;background:var(--bg2)}
.marquee-track{display:flex;width:max-content;animation:scroll 32s linear infinite}
.marquee-group{display:flex}
.marquee-item{display:flex;align-items:center;gap:30px;padding:0 30px;font-family:var(--font-display);font-size:1.15rem;font-weight:500;color:var(--ink);white-space:nowrap}
.diamond{color:var(--accent);font-size:.7rem}
@keyframes scroll{to{transform:translateX(-50%)}}

/* grids & cards */
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:30px;transition:.28s}
.card:hover{border-color:rgba(255,107,0,.5);background:var(--surface2);transform:translateY(-4px);box-shadow:0 22px 44px -22px rgba(21,25,31,.22)}
.service-card h3{font-family:var(--font-display);font-size:1.22rem;font-weight:600;color:var(--ink);margin:18px 0 10px;letter-spacing:-.01em}
.service-card p{color:var(--muted);font-size:.95rem;margin:0 0 18px}
.svc-icon{display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:var(--accent-dim);color:var(--accent);border:1px solid rgba(255,107,0,.22)}
.card-link{display:inline-flex;align-items:center;gap:5px;color:var(--accent);font-weight:600;font-size:.9rem;transition:.2s}
.card-link:hover{gap:9px}

/* stats */
.stats-band{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;border:1px solid var(--line);border-radius:20px;padding:44px 30px;background:linear-gradient(180deg,var(--surface2),var(--bg2));box-shadow:0 20px 50px -30px rgba(21,25,31,.2)}
.stat{text-align:center}
.stat-num{font-family:var(--font-display);font-size:clamp(2.1rem,4vw,3rem);font-weight:700;letter-spacing:-.02em;color:var(--accent)}
.stat-label{color:var(--muted);font-size:.9rem;margin-top:6px}

/* steps */
.step-card{position:relative;overflow:hidden}
.step-n{font-family:var(--font-mono);font-size:2.4rem;font-weight:600;color:rgba(255,107,0,.28)}
.step-card h3{font-family:var(--font-display);font-size:1.3rem;font-weight:600;color:var(--ink);margin:6px 0 12px}
.step-card p{color:var(--muted);font-size:.94rem;margin:0 0 18px}
.step-card ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:9px}
.step-card li{display:flex;align-items:center;gap:9px;font-size:.9rem;color:var(--ink)}
.step-card li svg{color:var(--accent);flex-shrink:0}

/* case */
.case{position:relative;border:1px solid var(--line);border-radius:22px;padding:48px;background:linear-gradient(150deg,var(--surface2),var(--bg2));overflow:hidden;box-shadow:0 24px 56px -30px rgba(21,25,31,.24)}
.case-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-bottom:34px}
.case-metric{display:flex;flex-direction:column}
.case-metric b{font-family:var(--font-display);font-size:2rem;font-weight:700;color:var(--accent);letter-spacing:-.02em}
.case-metric span{color:var(--muted);font-size:.85rem;margin-top:2px}
.case-quote{font-family:var(--font-display);font-size:clamp(1.15rem,2vw,1.5rem);font-weight:500;line-height:1.45;letter-spacing:-.01em;color:var(--ink);max-width:780px;margin:0 0 28px}
.case-by{display:flex;align-items:center;gap:13px}
.avatar{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--accent-dim);border:1px solid rgba(255,107,0,.3);color:var(--accent);font-family:var(--font-mono);font-size:.85rem;font-weight:600}
.case-by b{display:block;font-size:.95rem;color:var(--ink)}
.case-by span{color:var(--muted);font-size:.85rem}

/* tech */
.tech-lead{text-align:center;font-family:var(--font-mono);font-size:.74rem;letter-spacing:.2em;text-transform:uppercase;color:var(--muted2);margin:0 0 26px}
.tech-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.tech-chip{display:inline-block;padding:9px 18px;border:1px solid var(--line);border-radius:100px;font-family:var(--font-mono);font-size:.82rem;color:var(--muted);background:var(--surface);transition:.2s}
.tech-chip:hover{color:var(--accent);border-color:rgba(255,107,0,.45);background:var(--surface2)}

/* quote card */
.quote-card p{font-size:.98rem;line-height:1.6;color:var(--text);margin:8px 0 22px}

/* faq */
.faq{max-width:820px}
.faq-item{border:1px solid var(--line);border-radius:14px;margin-bottom:12px;background:var(--surface);overflow:hidden;transition:.25s}
.faq-item.open{border-color:rgba(255,107,0,.45);background:var(--surface2);box-shadow:0 10px 28px -16px rgba(21,25,31,.2)}
.faq-q{width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 24px;background:none;border:none;color:var(--ink);font-family:var(--font-display);font-size:1.04rem;font-weight:600;text-align:left;cursor:pointer}
.faq-q svg{color:var(--accent);flex-shrink:0}
.faq-a{max-height:0;overflow:hidden;transition:max-height .35s ease}
.faq-item.open .faq-a{max-height:240px}
.faq-a p{margin:0;padding:0 24px 22px;color:var(--muted);font-size:.96rem;max-width:640px}

/* cta */
.cta{position:relative;text-align:center;border:1px solid var(--line);border-radius:26px;padding:72px 40px;background:linear-gradient(180deg,var(--surface2),var(--bg2));overflow:hidden;box-shadow:0 26px 60px -34px rgba(21,25,31,.25)}
.cta-glow{position:absolute;top:-50%;left:50%;transform:translateX(-50%);width:600px;height:400px;background:radial-gradient(circle,rgba(255,107,0,.16),transparent 65%);filter:blur(10px)}
.cta .h2{margin:0 auto 16px;text-align:center}
.cta>p{position:relative;color:var(--muted);max-width:560px;margin:0 auto;font-size:1.05rem}
.cta-fine{margin-top:24px!important;font-size:.85rem!important;color:var(--muted2)!important}

/* footer (dark slate for grounding) */
.footer{position:relative;z-index:2;background:#14181d;color:#aeb6c2;padding:64px 0 0}
.footer .logo-text{color:#fff}
.footer-inner{display:grid;grid-template-columns:2fr 1.3fr 1fr 1.3fr;gap:40px;padding-bottom:48px}
.footer-brand p{color:#9aa3b0;font-size:.92rem;max-width:300px;margin:18px 0}
.socials{display:flex;gap:10px}
.socials a{display:grid;place-items:center;width:36px;height:36px;border-radius:9px;border:1px solid rgba(255,255,255,.14);color:#aeb6c2;transition:.2s}
.socials a:hover{color:var(--accent);border-color:rgba(255,107,0,.5)}
.footer-col h4{font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;color:#7c8693;margin:0 0 16px;font-weight:600}
.footer-col a,.footer-loc{display:flex;align-items:center;gap:7px;color:#aeb6c2;font-size:.9rem;margin-bottom:11px;transition:.2s}
.footer-col a:hover{color:var(--accent)}
.footer-bottom{display:flex;justify-content:space-between;align-items:center;padding:22px 24px;border-top:1px solid rgba(255,255,255,.08);color:#7c8693;font-size:.85rem;flex-wrap:wrap;gap:10px}
.footer-links a:hover{color:var(--accent)}

/* responsive */
@media(max-width:980px){
  .hero{grid-template-columns:1fr;gap:48px;padding-top:140px}
  .hero-right{max-width:520px}
  .grid-3{grid-template-columns:1fr 1fr}
  .footer-inner{grid-template-columns:1fr 1fr}
}
@media(max-width:760px){
  .nav-links,.nav-cta{display:none}
  .nav-burger{display:block}
  .grid-3,.stats-band,.case-metrics{grid-template-columns:1fr 1fr}
  .section{padding:78px 22px}
  .case{padding:32px 24px}
  .cta{padding:54px 24px}
  .footer-inner{grid-template-columns:1fr;gap:32px}
  .fc-1,.fc-2,.fc-3{display:none}
}
@media(max-width:440px){
  .grid-3,.case-metrics{grid-template-columns:1fr}
  .proof{font-size:.84rem}
}
`;