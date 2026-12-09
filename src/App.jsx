import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X, MapPin,
  Phone, Mail, Instagram, Linkedin, Facebook, CheckCircle2,
  Building2, Compass, ShieldCheck, Trees, Warehouse, Home,
  Map, Sparkles
} from "lucide-react";
import { projects, services, leaders } from "./data";

const heroImages = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=90",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2200&q=90",
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=90"
];

const navItems = [
  ["Services", "services"], ["Projects", "projects"], ["About", "about"], ["Contact", "contact"]
];

function Reveal({ children, className = "", delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    window.history.pushState(null, "", `#${id}`);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };
  return <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
    <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); go("home"); }}>
      <span className="brand-mark"><span></span><span></span><span></span></span>
      <span className="brand-word">ACRE<span>SCOUT</span><small>LAND. THOUGHTFULLY DISCOVERED.</small></span>
    </a>
    <nav className="desktop-nav">
      {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
    </nav>
    <button className="nav-cta" onClick={() => go("contact")}>LET'S TALK <ArrowUpRight size={15}/></button>
    <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    {open && <nav id="mobile-nav" className="mobile-nav">
      {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={(event) => { event.preventDefault(); go(id); }}>{label}<ArrowUpRight size={16}/></a>)}
      <button onClick={() => go("contact")}>LET'S TALK <ArrowUpRight size={15}/></button>
    </nav>}
  </header>;
}

function Hero() {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState("");
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const headline = "LAND FOUND.";
  useEffect(() => {
    const timer = setInterval(() => setActive(v => (v + 1) % heroImages.length), 5200);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i += 1; setTyped(headline.slice(0, i));
      if (i >= headline.length) clearInterval(timer);
    }, 105);
    return () => clearInterval(timer);
  }, []);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPointer({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  return <section className="hero" id="home" onMouseMove={onMove}>
    <div className="hero-images" style={{ "--mx": `${pointer.x}%`, "--my": `${pointer.y}%` }}>
      <AnimatePresence mode="sync">
        <div className="hero-slices" key={active}>
          {Array.from({ length: 12 }).map((_, i) => <motion.div
            key={`${active}-${i}`}
            className="hero-slice"
            style={{ backgroundImage: `url(${heroImages[active]})`, backgroundPosition: `${(i / 11) * 100}% center` }}
            initial={{ scaleY: 0, opacity: .4 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0, opacity: .3 }}
            transition={{ duration: .8, delay: i * .045, ease: [0.76, 0, 0.24, 1] }}
          />)}
        </div>
      </AnimatePresence>
      <div className="slat-overlay">{Array.from({ length: 12 }).map((_, i) => <span key={i} style={{ transitionDelay: `${i * 18}ms` }} />)}</div>
      <div className="hero-shade"></div>
    </div>
    <div className="hero-content">
      <motion.div className="eyebrow" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .3 }}><i></i> INSTITUTIONAL LAND DEVELOPERS & MASTER PLANNERS · NASHIK</motion.div>
      <h2><span className="hero-white">Acquiring Prime Tarrains,</span><br/><span className="hero-muted">Engineering Generational Wealth.</span> <span className="hero-orange">{typed}<b className="cursor">|</b></span></h2>
      <p className="hero-copy">ACREScout commands premier land holdings, collector-sanctioned corridors, and bespoke private esates engineered for enduring capital appreciation and generational stewardship.</p>
      <div className="hero-actions">
        <a href="#projects" className="button button-orange">EXPLORE PROJECTS <ArrowUpRight size={16}/></a>
        <a href="#about" className="button button-ghost">DISCOVER ACRE SCOUT <ArrowDownRight size={16}/></a>
      </div>
    </div>
    <div className="hero-bottom"><span>01 — 04</span><div className="hero-progress">{heroImages.map((_, i) => <button key={i} className={active === i ? "active" : ""} onClick={() => setActive(i)} aria-label={`Show hero image ${i + 1}`}/>)}</div><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span></div>
    <div className="hero-vertical">ACREScout / Nashik, Maharashtra, INDIA</div>
  </section>;
}

function Services() {
  const icons = [Map, Home, Building2, Warehouse, Compass, Trees];
  return <section className="section services-section" id="services">
    <div className="section-kicker"><span>01 / WHAT WE DO</span><i/></div>
    <div className="section-heading-row"><Reveal><p className="eyebrow orange-text">LAND. PROPERTY. POSSIBILITY.</p><h2>Find your place<br/><em>in what’s next.</em></h2></Reveal><Reveal delay={.1}><p className="section-intro">From a first plot to a larger development opportunity, explore the land categories and property services we help you navigate.</p></Reveal></div>
    <div className="service-grid">{services.map((service, i) => { const Icon = icons[i]; return <Reveal key={service.title} delay={(i % 3) * .07}><article className="service-card"><div className="service-photo"><img src={service.image} alt={service.title}/><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={20}/></span></div><div className="service-info"><h3>{service.title}</h3><p>{service.desc}</p><a href="#contact" aria-label={`Enquire about ${service.title}`}><span>ENQUIRE</span><ArrowUpRight size={17}/></a></div></article></Reveal>; })}</div>
  </section>;
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Residential Plots", "Commercial", "Industrial", "Agricultural"];
  const shown = useMemo(() => filter === "All" ? projects : projects.filter(p => p.category === filter), [filter]);
  return <section className="section projects-section" id="projects">
    <div className="section-kicker"><span>02 / SELECTED OPPORTUNITIES</span><i/></div>
    <div className="section-heading-row"><Reveal><p className="eyebrow orange-text">A CLOSER LOOK AT THE LAND</p><h2>Possibility takes<br/><em>many forms.</em></h2></Reveal><Reveal delay={.1}><p className="section-intro">A preview of the kinds of opportunities AcreScout is built to help you discover. Project information shown here is illustrative until verified details are added.</p></Reveal></div>
    <div className="project-filters">{filters.map(f => <button key={f} onClick={() => setFilter(f)} className={filter === f ? "selected" : ""}>{f}</button>)}</div>
    <motion.div layout className="project-grid">{shown.map((project, i) => <motion.article layout key={project.id} className={`project-card ${i === 0 && filter === "All" ? "project-featured" : ""}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .4 }}>
      <div className="project-image"><img src={project.image} alt={project.title}/><span className="project-status">{project.status}</span><a href="#contact" className="project-open" aria-label={`Enquire about ${project.title}`}><ArrowUpRight/></a></div>
      <div className="project-meta"><span>{project.category}</span><span>{project.location}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-bottom"><span>{project.size}</span><a href="#contact">ENQUIRE <ArrowUpRight size={14}/></a></div>
    </motion.article>)}</motion.div>
    <p className="disclaimer">Project names, images, availability and descriptions are illustrative placeholders and must be replaced with verified company listings before publication.</p>
  </section>;
}

function WhyUs() {
  const points = [
    ["01", "Local understanding", "A Nashik-rooted perspective on locations, access and the surrounding landscape."],
    ["02", "Clarity at every step", "Straightforward conversations and clear project information, without unnecessary complexity."],
    ["03", "A considered approach", "Opportunities explored with practical needs, intended use and long-term potential in mind."]
  ];
  return <section className="why-section">
    <div className="why-image"><img src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1800&q=85" alt="Architectural concrete building detail"/><div className="why-image-label">THOUGHTFUL BY DESIGN / 2026</div></div>
    <div className="why-content"><p className="eyebrow orange-text">03 / THE ACRE SCOUT DIFFERENCE</p><h2>Good decisions<br/>begin with <em>clarity.</em></h2><div className="why-points">{points.map(([n, title, desc]) => <div className="why-point" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={17}/></div>)}</div></div>
  </section>;
}

function About() {
  return <section className="section about-section" id="about">
    <div className="section-kicker"><span>04 / ABOUT ACRE SCOUT</span><i/></div>
    <div className="about-grid">
      <Reveal className="about-heading"><p className="eyebrow orange-text">A MORE CONSIDERED WAY TO FIND LAND</p><h2>Every great<br/>future starts<br/><em>somewhere.</em></h2></Reveal>
      <Reveal className="about-copy" delay={.12}><p className="lead">At AcreScout, we believe land is more than a parcel on a map. It is potential, opportunity and the beginning of something meaningful.</p><p>Based in Nashik, Maharashtra, we bring together local understanding and a thoughtful approach to land and property discovery. From residential plots to commercial, industrial and agricultural opportunities, our focus is to make the journey clearer at every step.</p><a className="text-link" href="#contact">START A CONVERSATION <ArrowUpRight size={16}/></a></Reveal>
    </div>
    <div className="about-image-wrap">
      <img src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=85" alt="Contemporary architecture surrounded by landscape"/>
      <div className="image-caption"><span>01</span><span>SPACE TO IMAGINE. LAND TO REALISE.</span><span>NASHIK, MH</span></div>
      <div className="image-stamp"><Compass size={23}/><span>ROOTED IN<br/>LOCAL KNOWLEDGE</span></div>
    </div>
    <div className="leadership">
      <div className="leadership-intro"><span className="eyebrow orange-text">THE PEOPLE BEHIND THE VISION</span><h3>Leadership with<br/><em>local perspective.</em></h3><p>Meet the people shaping the AcreScout journey. Founder profiles and designations can be updated as the company structure is finalised.</p></div>
      <div className="leader-cards">{leaders.map((leader, i) => <Reveal key={leader.name} delay={i * .08}><div className="leader-card"><div className="leader-avatar"><img src={leader.image} alt={`Representative portrait placeholder for ${leader.name}`} loading="lazy" decoding="async"/></div><div className="leader-info"><h4>{leader.name}</h4><p>{leader.role}</p><div className="leader-details"><p><strong>Education:</strong> {leader.education}</p></div></div><span className="leader-index">0{i + 1}</span></div></Reveal>)}</div>
    </div>
  </section>;
}

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", type: "Residential Plots", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSubmitted(true); };
  return <section className="section contact-section" id="contact">
    <div className="section-kicker"><span>05 / LET'S CONNECT</span><i/></div>
    <div className="contact-grid">
      <div className="contact-copy"><p className="eyebrow orange-text">YOUR NEXT CHAPTER STARTS HERE</p><h2>Have land<br/>on your <em>mind?</em></h2><p className="contact-lead">Tell us what you’re looking for. We’ll help you take the next step with a clear conversation.</p>
        <div className="contact-details"><div><MapPin/><span><b>VISIT US</b>Nashik, Maharashtra, India</span></div><div><Phone/><span><b>CALL US</b>+91 XXXXX XXXXX <small>Placeholder — update before launch</small></span></div><div><Mail/><span><b>EMAIL</b>hello@acrescout.in <small>Placeholder — update before launch</small></span></div></div>
      </div>
      <div className="contact-form-wrap">{submitted ? <div className="success-state"><CheckCircle2 size={42}/><h3>Thanks for reaching out.</h3><p>Your enquiry has been captured in this demo interface. Connect a backend or form service to receive submissions.</p><button className="button button-orange" onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", type: "Residential Plots", message: "" }); }}>SEND ANOTHER ENQUIRY</button></div> : <form onSubmit={submit} className="contact-form"><div className="form-heading"><span>ENQUIRY FORM</span><Sparkles size={17}/></div><label>Your name<input required name="name" value={form.name} onChange={update} placeholder="Enter your full name"/></label><div className="form-two"><label>Phone number<input required name="phone" value={form.phone} onChange={update} placeholder="+91"/></label><label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label></div><label>I'm interested in<select name="type" value={form.type} onChange={update}><option>Residential Plots</option><option>NA Plots</option><option>Commercial</option><option>Industrial</option><option>Agricultural Land</option><option>Land Development</option><option>Other</option></select></label><label>Tell us a little more<textarea name="message" value={form.message} onChange={update} rows="3" placeholder="Share your requirements..."/></label><button className="button button-orange form-submit" type="submit">SUBMIT ENQUIRY <ArrowUpRight size={16}/></button><p className="form-note">Demo form only. Connect an email, CRM or backend service to process enquiries.</p></form>}</div>
    </div>
  </section>;
}

function Footer() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span></span><span></span><span></span></span><span className="brand-word">ACRE<span>SCOUT</span><small>LAND. THOUGHTFULLY DISCOVERED.</small></span></a><p>Discover land with a clearer point of view.<br/>Rooted in Nashik. Open to possibility.</p><a className="footer-back" href="#home" onClick={(e) => { e.preventDefault(); go("home"); }}>BACK TO TOP <ArrowUpRight size={16}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ACRE SCOUT. ALL RIGHTS RESERVED.</span><span>NASHIK, MAHARASHTRA, INDIA</span><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="LinkedIn"><Linkedin/></a><a href="#contact" aria-label="Facebook"><Facebook/></a></div></div></footer>;
}

export default function App() {
  return <><Header/><main><Hero/><Services/><Projects/><WhyUs/><About/><Contact/></main><Footer/></>;
}