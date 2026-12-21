import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Menu, Moon, Sun, X, MapPin,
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
  const reduceMotion = useReducedMotion();
  const revealRef = useRef(null);
  const inView = useInView(revealRef, {
    once: false,
    amount: 0.12,
    margin: "-8% 0px -8% 0px"
  });
  const visible = { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" };
  const hidden = reduceMotion
    ? { opacity: 1 }
    : { opacity: 0, y: 72, scale: 0.82, filter: "blur(10px)" };
  return <motion.div
    ref={revealRef}
    className={`bubble-reveal ${className}`}
    initial={hidden}
    animate={inView ? visible : hidden}
    transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>;
}

function Header({ theme, onThemeToggle }) {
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
      <span className="brand-word"><strong>ACRE</strong><span>SCOUT</span><small>LAND. THOUGHTFULLY DISCOVERED.</small></span>
    </a>
    <nav className="desktop-nav"> 
      {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
    </nav>
    <div className="header-actions">
      <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} aria-pressed={theme === "light"} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>
      <button className="nav-cta" onClick={() => go("contact")}>LET'S TALK <ArrowUpRight size={15} /></button>
      <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      {open && <nav id="mobile-nav" className="mobile-nav">
        {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={(event) => { event.preventDefault(); go(id); }}>{label}<ArrowUpRight size={16} /></a>)}
        <button onClick={() => go("contact")}>LET'S TALK <ArrowUpRight size={15} /></button>
      </nav>}
    </div>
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
            style={{
              backgroundImage: `url(${heroImages[active]})`,
              backgroundPosition: `${(i / 11) * 100}% center`,
              "--slice-origin": i < 6 ? "right center" : "left center",
              zIndex: 12 - Math.abs(i - 5.5)
            }}
            initial={{
              clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
              rotateY: i < 6 ? -62 : 62,
              x: i < 6 ? Math.abs(i - 5.5) * 3 : -Math.abs(i - 5.5) * 3,
              scaleX: 0.34,
              filter: "saturate(.35) brightness(.65)",
              opacity: 0.15
            }}
            animate={{
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              rotateY: 0,
              x: 0,
              scaleX: 1,
              filter: "saturate(.7) brightness(1)",
              opacity: 1
            }}
            exit={{
              clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
              rotateY: i < 6 ? 62 : -62,
              x: i < 6 ? -Math.abs(i - 5.5) * 3 : Math.abs(i - 5.5) * 3,
              scaleX: 0.34,
              filter: "saturate(.35) brightness(.65)",
              opacity: 0.15
            }}
            transition={{
              duration: 1.05,
              delay: Math.abs(i - 5.5) * 0.055,
              ease: [0.16, 1, 0.3, 1]
            }}
          />)}
        </div>
      </AnimatePresence>
      <div className="slat-overlay">{Array.from({ length: 12 }).map((_, i) => <span key={i} style={{ transitionDelay: `${i * 18}ms` }} />)}</div>
      <div className="hero-shade"></div>
    </div>
    <div className="hero-content">
      <motion.div className="eyebrow" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .3 }}><i></i> INSTITUTIONAL LAND DEVELOPERS & MASTER PLANNERS · NASHIK</motion.div>
      <h2><span className="hero-white">Acquiring Prime Tarrains,</span><br /><span className="hero-muted">Engineering Generational Wealth.</span> <span className="hero-orange">{typed}<b className="cursor">|</b></span></h2>
      <p className="hero-copy">ACREScout commands premier land holdings, collector-sanctioned corridors, and bespoke private esates engineered for enduring capital appreciation and generational stewardship.</p>
      <div className="hero-actions" style={{ marginBottom: "25px" }}>
        <a href="#projects" className="button button-orange">EXPLORE PROJECTS <ArrowUpRight size={16} /></a>
        <a href="#about" className="button button-ghost">DISCOVER ACRE SCOUT <ArrowDownRight size={16} /></a>
      </div>
    </div>
    <div className="hero-bottom" ><span>Elevate Your Land Investment</span><div className="hero-progress">{heroImages.map((_, i) => <button key={i} className={active === i ? "active" : ""} onClick={() => setActive(i)} aria-label={`Show hero image ${i + 1}`} />)}</div><span>SCROLL TO EXPLORE <ArrowDownRight size={14} /></span></div>
    <div className="hero-vertical">ACREScout / Nashik, Maharashtra, INDIA</div>
  </section>;
}

function Services() {
  const icons = [Map, Home, Building2, Warehouse, Compass, Trees];
  return <section className="section services-section" id="services">
    <div className="section-kicker"><span>01 / WHAT WE DO</span><i /></div>
    <div className="section-heading-row"><Reveal><p className="eyebrow orange-text">LAND. PROPERTY. POSSIBILITY.</p><h2>Find your place<br /><em>in what’s next.</em></h2></Reveal><Reveal delay={.1}><p className="section-intro">From a first plot to a larger development opportunity, explore the land categories and property services we help you navigate.</p></Reveal></div>
    <div className="service-grid">{services.map((service, i) => { const Icon = icons[i]; return <Reveal key={service.title} delay={(i % 3) * .07}><article className="service-card"><div className="service-photo"><img src={service.image} alt={service.title} /><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={20} /></span></div><div className="service-info"><h3>{service.title}</h3><p>{service.desc}</p><a href="#contact" aria-label={`Enquire about ${service.title}`}><span>ENQUIRE</span><ArrowUpRight size={17} /></a></div></article></Reveal>; })}</div>
  </section>;
}

function ProjectDetailsModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(null);
  const gallery = project.gallery?.length ? project.gallery : [project.image];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (activeImage !== null) setActiveImage(null);
        else onClose();
      }
      if (activeImage !== null && event.key === "ArrowRight") {
        setActiveImage((activeImage + 1) % gallery.length);
      }
      if (activeImage !== null && event.key === "ArrowLeft") {
        setActiveImage((activeImage - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImage, gallery.length, onClose]);

  return <div className="project-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby={`project-dialog-title-${project.id}`}>
      <div className="project-dialog-heading">
        <div><p className="eyebrow orange-text">{project.category} <span>/</span> {project.location}</p><h2 id={`project-dialog-title-${project.id}`}>{project.title}</h2></div>
        <button className="project-modal-close" onClick={onClose} aria-label="Close project details"><X size={21} /></button>
      </div>
      <div className="project-dialog-content">
        <div className="project-dialog-gallery">
          <button className="project-gallery-feature" onClick={() => setActiveImage(0)} aria-label={`View image 1 of ${project.title} full screen`}>
            <img src={gallery[0]} alt={`${project.title} - image 1`} />
            <span><Maximize2 size={16} /> VIEW FULL SCREEN</span>
          </button>
          <div className="project-gallery-thumbnails">{gallery.map((image, index) => <button key={image} onClick={() => setActiveImage(index)} aria-label={`View image ${index + 1} of ${project.title} full screen`}><img src={image} alt={`${project.title} - image ${index + 1}`} loading="lazy" /></button>)}</div>
        </div>
        <div className="project-dialog-details">
          <span className="project-status-detail">{project.status}</span>
          <h3>Project overview</h3>
          <p>{project.description}</p>
          <dl className="project-specifications">
            <div><dt>Plot / parcel size</dt><dd>{project.plotSize}</dd></div>
            <div><dt>Costing</dt><dd>{project.pricing}</dd></div>
            <div><dt>Project type</dt><dd>{project.category}</dd></div>
            <div><dt>Location</dt><dd>{project.location}</dd></div>
          </dl>
          <p className="project-detail-note">Project information and imagery are illustrative. Confirm current plot dimensions, approvals, availability and pricing with our team.</p>
          <a className="button button-orange project-enquire" href="#contact" onClick={onClose}>ENQUIRE ABOUT THIS PROJECT <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
    {activeImage !== null && <div className="image-lightbox" style={{ "--lightbox-image": `url("${gallery[activeImage]}")` }} role="dialog" aria-modal="true" aria-label={`${project.title} image gallery`} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveImage(null); }}>
      <button className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Close full-screen image"><X size={24} /></button>
      {gallery.length > 1 && <button className="lightbox-arrow lightbox-previous" onClick={() => setActiveImage((activeImage - 1 + gallery.length) % gallery.length)} aria-label="Previous image"><ChevronLeft size={30} /></button>}
      <img className="lightbox-image" src={gallery[activeImage]} alt={`${project.title} - image ${activeImage + 1} of ${gallery.length}`} />
      <span className="lightbox-count">{activeImage + 1} / {gallery.length}</span>
      {gallery.length > 1 && <button className="lightbox-arrow lightbox-next" onClick={() => setActiveImage((activeImage + 1) % gallery.length)} aria-label="Next image"><ChevronRight size={30} /></button>}
    </div>}
  </div>;
}

function ProjectCard({ project, featured, index, reduceMotion, onOpen }) {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, {
    once: false,
    amount: 0.12,
    margin: "-8% 0px -8% 0px"
  });
  const visible = { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" };
  const hidden = reduceMotion
    ? visible
    : { opacity: 0, y: 75, scale: 0.78, filter: "blur(9px)" };

  return <motion.article
    ref={cardRef}
    layout
    className={`project-card bubble-card ${featured ? "project-featured" : ""}`}
    initial={hidden}
    animate={inView ? visible : hidden}
    transition={{ duration: reduceMotion ? 0 : 0.85, delay: reduceMotion ? 0 : (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
  >
    <div className="project-image"><img src={project.image} alt={project.title} /><span className="project-status">{project.status}</span><button type="button" className="project-open" onClick={() => onOpen(project)} aria-label={`View details for ${project.title}`}><ArrowUpRight /></button></div>
    <div className="project-meta"><span>{project.category}</span><span>{project.location}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-bottom"><span>{project.size}</span><button type="button" onClick={() => onOpen(project)}>VIEW DETAILS <ArrowUpRight size={14} /></button></div>
  </motion.article>;
}

function Projects() {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const filters = ["All", "Residential Plots", "Commercial", "Industrial", "Agricultural"];
  const shown = useMemo(() => filter === "All" ? projects : projects.filter(p => p.category === filter), [filter]);
  return <section className="section projects-section" id="projects">
    <div className="section-kicker"><span>02 / SELECTED OPPORTUNITIES</span><i /></div>
    <div className="section-heading-row"><Reveal><p className="eyebrow orange-text">A CLOSER LOOK AT THE LAND</p><h2>Possibility takes<br /><em>many forms.</em></h2></Reveal><Reveal delay={.1}><p className="section-intro">A preview of the kinds of opportunities AcreScout is built to help you discover. Project information shown here is illustrative until verified details are added.</p></Reveal></div>
    <div className="project-filters">{filters.map(f => <button key={f} onClick={() => setFilter(f)} className={filter === f ? "selected" : ""}>{f}</button>)}</div>
    <motion.div layout className="project-grid">{shown.map((project, i) => <ProjectCard key={project.id} project={project} featured={i === 0 && filter === "All"} index={i} reduceMotion={reduceMotion} onOpen={setSelectedProject} />)}</motion.div>
    <p className="disclaimer">Project names, images, availability and descriptions are illustrative placeholders and must be replaced with verified company listings before publication.</p>
    {selectedProject && <ProjectDetailsModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
  </section>;
}

function WhyUs() {
  const points = [
    ["01", "Local understanding", "A Nashik-rooted perspective on locations, access and the surrounding landscape."],
    ["02", "Clarity at every step", "Straightforward conversations and clear project information, without unnecessary complexity."],
    ["03", "A considered approach", "Opportunities explored with practical needs, intended use and long-term potential in mind."]
  ];
  return <section className="why-section">
    <Reveal className="why-image"><img src="https://images.stockcake.com/public/1/3/6/136d4b1d-eb65-444f-94da-b9261f9e3d02_large/sunset-city-sanctuary-stockcake.jpg" alt="Architectural concrete building detail" /><div className="why-image-label">THOUGHTFUL BY DESIGN / 2026</div></Reveal>
    <div className="why-content"><Reveal><p className="eyebrow orange-text">03 / THE ACRE SCOUT DIFFERENCE</p><h2>Good decisions<br />begin with <em>clarity.</em></h2></Reveal><div className="why-points">{points.map(([n, title, desc], i) => <Reveal key={n} delay={i * 0.09}><div className="why-point"><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={17} /></div></Reveal>)}</div></div>
  </section>;
}

function About() {
  const approach = [
    ["01", "Understand your brief", "Share your intended use, preferred location, budget and timeline."],
    ["02", "Explore opportunities", "Look at relevant residential, commercial, industrial or agricultural options."],
    ["03", "Review the details", "Ask about plot dimensions, costing, availability, access and project documents."],
    ["04", "Plan your next step", "Discuss your questions with our team before deciding how to proceed."]
  ];

  return <section className="section about-section" id="about">
    <div className="section-kicker"><span>04 / ABOUT ACRE SCOUT</span><i /></div>
    <div className="about-grid">
      <Reveal className="about-heading"><p className="eyebrow orange-text">NASHIK ROOTED. FUTURE FOCUSED.</p><h2>Land is the beginning<br />of something<br /><em>lasting.</em></h2></Reveal>
      <Reveal className="about-copy" delay={.12}>
        <p className="lead">We believe a good land decision starts with clear information, a thoughtful search and a real understanding of what matters to you.</p>
        <p>Based in Nashik, AcreScout helps people explore residential, commercial, industrial and agricultural opportunities. We bring local perspective to the search and make space for the right questions at every step.</p>
        <div className="vision-statement"><span>OUR VISION</span><p>Make discovering land feel more considered, more transparent and better connected to the future people want to build.</p></div>
        <a className="text-link" href="#contact">START A CONVERSATION <ArrowUpRight size={16} /></a>
      </Reveal>
    </div>
    <Reveal className="about-image-wrap about-landscape">
      <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=85" alt="Aerial view of green land and fields" />
      <div className="about-image-secondary"><img src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=85" alt="Contemporary property design" /></div>
      <div className="image-caption"><span>01</span><span>LAND. SPACE. POSSIBILITY.</span><span>ACRESCOUT / NASHIK</span></div>
      <div className="image-stamp"><Compass size={23} /><span style={{ color: "white" }}>ROOTED IN<br />LOCAL KNOWLEDGE</span></div>
    </Reveal>
    <Reveal className="about-approach" delay={0.08}>
      <div className="about-approach-heading"><span className="eyebrow orange-text">A CLEARER WAY FORWARD</span><h3>From first conversation<br />to a considered <em>next step.</em></h3><p>Every search is different. Our approach helps you organise the questions and details that shape a property decision.</p></div>
      <ol className="approach-steps">{approach.map(([number, title, description]) => <li className="approach-step" key={number}><span className="approach-number">{number}</span><span className="approach-marker"></span><h4>{title}</h4><p>{description}</p></li>)}</ol>
      <p className="approach-note">Project information, documents, approvals, availability and pricing vary by opportunity. Confirm the details for each property before making a decision.</p>
    </Reveal>
    <div className="leadership">
      <div className="leadership-intro"><div><span className="eyebrow orange-text">THE PEOPLE BEHIND THE VISION</span><h3>Leadership with<br /><em>local perspective.</em></h3></div><p>A close-knit team bringing together financial leadership and technology, with a shared focus on making land discovery clearer for customers.</p></div>
      <div className="company-structure">
        <div className="structure-heading"><span>OUR TEAM STRUCTURE</span><p>Leadership and technology, working together around a more considered property search.</p></div>
        <div className="structure-roles">
          <div className="structure-role"><span>01</span><div><small>FOUNDERS & LEADERSHIP</small><strong>Arvind Aher · Vishwas Khairnar</strong><p>Strategic direction and financial leadership</p></div></div>
          <div className="structure-role"><span>02</span><div><small>TECHNOLOGY</small><strong>Mayur Urkude</strong><p>Technology and digital experience</p></div></div>
        </div>
      </div>
      <div className="leader-cards">{leaders.map((leader, i) => <Reveal key={leader.name} delay={i * .08}><article className="leader-card"><div className="leader-photo"><img src={leader.image} alt={leader.name} loading="lazy" decoding="async" /><span className="leader-index">0{i + 1}</span><span className="leader-role">{leader.role}</span></div><div className="leader-info"><h4>{leader.name}</h4><p>{leader.education.split(".")[0]}.</p><span className="leader-signature">ACRESCOUT <i /></span></div></article></Reveal>)}</div>
    </div>
  </section>;
}

function Contact() {
  const reduceMotion = useReducedMotion();
  const contactRef = useRef(null);
  const formRef = useRef(null);
  const contactInView = useInView(contactRef, { once: false, amount: 0.14, margin: "-8% 0px -8% 0px" });
  const formInView = useInView(formRef, { once: false, amount: 0.14, margin: "-8% 0px -8% 0px" });
  const [form, setForm] = useState({ name: "", phone: "", email: "", type: "Residential Plots", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "e93004da-8782-4fc4-a53e-6778196c089b",
          subject: `New AcreScout enquiry from ${form.name}`,
          from_name: "AcreScout Website",
          name: form.name,
          phone: form.phone,
          email: form.email,
          interested_in: form.type,
          message: form.message
        })
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || "Unable to submit your enquiry");
      }

      setSubmitted(true);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to submit your enquiry");
    } finally {
      setSubmitting(false);
    }
  };
  return <section className="section contact-section" id="contact">
    <div className="section-kicker"><span>05 / LET'S CONNECT</span><i /></div>
    <div className="contact-grid">
      <motion.div ref={contactRef} className="bubble-reveal contact-copy" initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 72, scale: 0.82, filter: "blur(10px)" }} animate={contactInView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : (reduceMotion ? { opacity: 1 } : { opacity: 0, y: 72, scale: 0.82, filter: "blur(10px)" })} transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}><p className="eyebrow orange-text">YOUR NEXT CHAPTER STARTS HERE</p><h2>Have land<br />on your <em>mind?</em></h2><p className="contact-lead">Tell us what you’re looking for. We’ll help you take the next step with a clear conversation.</p>
        <div className="contact-details"><div><MapPin /><span><b>VISIT US</b>Nashik, Maharashtra, India</span></div><div><Phone /><span><b>CALL US</b>+91 93217 62582 <small>Contact details are subject to confirmation before launch.</small></span></div><div><Mail /><span><b>EMAIL</b>billionaireindia2025@gmail.com <small>Contact details are subject to confirmation before launch.</small></span></div></div>
      </motion.div>
      <motion.div ref={formRef} className="bubble-reveal contact-form-wrap" initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 72, scale: 0.82, filter: "blur(10px)" }} animate={formInView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : (reduceMotion ? { opacity: 1 } : { opacity: 0, y: 72, scale: 0.82, filter: "blur(10px)" })} transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}>{submitted ? <div className="success-state"><CheckCircle2 size={42} /><h3>Thanks for reaching out.</h3><p>Your enquiry has been submitted successfully. Our team will contact you soon.</p><button className="button button-orange" onClick={() => { setSubmitted(false); setError(""); setForm({ name: "", phone: "", email: "", type: "Residential Plots", message: "" }); }}>SEND ANOTHER ENQUIRY</button></div> : <form onSubmit={submit} className="contact-form"><div className="form-heading"><span>ENQUIRY FORM</span><Sparkles size={17} /></div><label>Your name<input required minLength="2" maxLength="100" name="name" value={form.name} onChange={update} placeholder="Enter your full name" /></label><div className="form-two"><label>Phone number<input required minLength="7" maxLength="20" name="phone" value={form.phone} onChange={update} placeholder="+91" /></label><label>Email address<input required type="email" maxLength="254" name="email" value={form.email} onChange={update} placeholder="you@example.com" /></label></div><label>I'm interested in<select name="type" value={form.type} onChange={update}><option>Residential Plots</option><option>NA Plots</option><option>Commercial</option><option>Industrial</option><option>Agricultural Land</option><option>Land Development</option><option>Other</option></select></label><label>Tell us a little more<textarea name="message" maxLength="1000" value={form.message} onChange={update} rows="3" placeholder="Share your requirements..." /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-orange form-submit" type="submit" disabled={submitting}>{submitting ? "SUBMITTING..." : <>SUBMIT ENQUIRY <ArrowUpRight size={16} /></>}</button><p className="form-note">Your details are used only to respond to this enquiry.</p></form>}</motion.div>
    </div>
  </section>;
}

function Footer() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span></span><span></span><span></span></span><span className="brand-word">ACRE<span>SCOUT</span><small>LAND. THOUGHTFULLY DISCOVERED.</small></span></a><p>Discover land with a clearer point of view.<br />Rooted in Nashik. Open to possibility.</p><a className="footer-back" href="#home" onClick={(e) => { e.preventDefault(); go("home"); }}>BACK TO TOP <ArrowUpRight size={16} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ACRE SCOUT. ALL RIGHTS RESERVED.</span><span>NASHIK, MAHARASHTRA, INDIA</span><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram /></a><a href="#contact" aria-label="LinkedIn"><Linkedin /></a><a href="#contact" aria-label="Facebook"><Facebook /></a></div></div></footer>;
}

export default function App() {
  const [theme, setTheme] = useState(() => window.localStorage.getItem("acrescout-theme") === "light" ? "light" : "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem("acrescout-theme", theme);
  }, [theme]);

  return <><Header theme={theme} onThemeToggle={() => setTheme(current => current === "dark" ? "light" : "dark")} /><main><Hero /><Services /><Projects /><WhyUs /><About /><Contact /></main><Footer /></>;
}