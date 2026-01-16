// src/templates/TemplateThree.jsx
import { useEffect, useMemo, useState } from "react";

const WORK_STEPS = [
  { id: 1, title: "Discover", description: "Clarify business goals, understand users, and audit the current experience." },
  { id: 2, title: "Define", description: "Translate insights into clear requirements, flows, and measurable success criteria." },
  { id: 3, title: "Design & Validate", description: "Design high-fidelity interfaces, prototype, and validate with real users or stakeholders." },
  { id: 4, title: "Launch & Optimize", description: "Ship, monitor results, and iterate to continuously improve key metrics." },
];

const THEMES = {
  violet: {
    key: "violet",
    label: "Violet",
    primaryBg: "bg-violet-600",
    primaryHoverBg: "hover:bg-violet-700",
    primaryText: "text-violet-600",
    accentText: "text-violet-500",
    softBg: "bg-violet-50",
    borderSoft: "border-violet-100",
    gradFrom: "from-violet-500",
    gradTo: "to-fuchsia-500",
    buttonShadow: "shadow-violet-500/25",
  },
  blue: {
    key: "blue",
    label: "Blue",
    primaryBg: "bg-blue-600",
    primaryHoverBg: "hover:bg-blue-700",
    primaryText: "text-blue-600",
    accentText: "text-blue-500",
    softBg: "bg-blue-50",
    borderSoft: "border-blue-100",
    gradFrom: "from-blue-500",
    gradTo: "to-cyan-500",
    buttonShadow: "shadow-blue-500/25",
  },
  emerald: {
    key: "emerald",
    label: "Emerald",
    primaryBg: "bg-emerald-600",
    primaryHoverBg: "hover:bg-emerald-700",
    primaryText: "text-emerald-600",
    accentText: "text-emerald-500",
    softBg: "bg-emerald-50",
    borderSoft: "border-emerald-100",
    gradFrom: "from-emerald-500",
    gradTo: "to-lime-500",
    buttonShadow: "shadow-emerald-500/25",
  },
  rose: {
    key: "rose",
    label: "Rose",
    primaryBg: "bg-rose-600",
    primaryHoverBg: "hover:bg-rose-700",
    primaryText: "text-rose-600",
    accentText: "text-rose-500",
    softBg: "bg-rose-50",
    borderSoft: "border-rose-100",
    gradFrom: "from-rose-500",
    gradTo: "to-pink-500",
    buttonShadow: "shadow-rose-500/25",
  },
  amber: {
    key: "amber",
    label: "Amber",
    primaryBg: "bg-amber-600",
    primaryHoverBg: "hover:bg-amber-700",
    primaryText: "text-amber-600",
    accentText: "text-amber-500",
    softBg: "bg-amber-50",
    borderSoft: "border-amber-100",
    gradFrom: "from-amber-500",
    gradTo: "to-orange-500",
    buttonShadow: "shadow-amber-500/25",
  },
};

function normalizeWhatsAppNumber(raw) {
  if (!raw) return "";
  return String(raw).replace(/[^\d]/g, "");
}

function buildWaMeLink(rawNumber, text) {
  const digits = normalizeWhatsAppNumber(rawNumber);
  if (!digits) return "";
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

function SectionEyebrow({ text, theme }) {
  if (!text) return null;
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">
      <span className={`h-1.5 w-1.5 rounded-full ${theme.primaryBg}`} />
      {text}
    </div>
  );
}

function StatPill({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
      <div className="text-[11px] uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-1 text-lg font-semibold text-slate-900">{value}</div>
    </div>
  );
}

function WorkStep({ id, title, description, theme }) {
  return (
    <div className="flex gap-4 rounded-2xl bg-white px-4 py-4 shadow-sm border border-slate-100">
      <div className={`flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${theme.gradFrom} ${theme.gradTo} text-[11px] font-bold text-white`}>
        {id}
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs text-slate-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose, onImageClick }) {
  const images = useMemo(() => {
    if (Array.isArray(project?.images) && project.images.length > 0) {
      return project.images.map((img) => img?.url).filter(Boolean);
    }
    if (project?.imageUrl) return [project.imageUrl];
    return [];
  }, [project]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const primaryMetric =
    project?.primaryMetric ||
    project?.impact ||
    project?.result ||
    (project?.metrics && project.metrics[0]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 p-4 flex items-center justify-center"
      onMouseDown={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-5xl rounded-3xl bg-white shadow-xl overflow-hidden"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col md:flex-row gap-4 border-b border-slate-200 p-5">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900">
              {project?.title || "Project"}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {project?.shortDescription || project?.description || "Project overview."}
            </p>

            {primaryMetric && (
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800 border border-emerald-100">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Impact: {primaryMetric}
              </div>
            )}
          </div>

          <button
            className="self-start rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>

        <div className="p-5">
          {images.length === 0 ? (
            <p className="text-sm text-slate-600">No images for this project.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onImageClick && onImageClick(idx, images)}
                  className="group relative h-44 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
                >
                  <img
                    src={src}
                    alt={`${project?.title || "Project"} image ${idx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FullImageModal({ images, index, onClose, onPrev, onNext }) {
  const hasMultiple = images && images.length > 1;
  const src = images?.[index];

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (hasMultiple && e.key === "ArrowRight") onNext();
      if (hasMultiple && e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, onNext, onPrev, hasMultiple]);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/90 p-4 flex items-center justify-center"
      onMouseDown={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative max-h-full max-w-5xl w-full flex flex-col items-stretch"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end mb-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-white"
          >
            Close
          </button>
        </div>

        <div className="relative flex-1 flex items-center justify-center">
          {hasMultiple && (
            <button
              type="button"
              onClick={onPrev}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-800 shadow hover:bg-white"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4">
                <path
                  d="M12.5 4.5L7.5 9.5L12.5 14.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          <img
            src={src}
            alt="Full size"
            className="max-h-[80vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain"
          />

          {hasMultiple && (
            <button
              type="button"
              onClick={onNext}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-800 shadow hover:bg-white"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4">
                <path
                  d="M7.5 4.5L12.5 9.5L7.5 14.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>

        {hasMultiple && (
          <div className="mt-3 text-center text-xs text-white/80">
            {index + 1} / {images.length}
          </div>
        )}
      </div>
    </div>
  );
}

function ContactItem({ label, value, href }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
      <div className="text-[11px] uppercase tracking-wide text-slate-500">{label}</div>
      {href ? (
        <a
          href={href}
          className="mt-1 block text-sm font-semibold text-slate-900 hover:underline break-words"
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
        >
          {value}
        </a>
      ) : (
        <div className="mt-1 text-sm font-semibold text-slate-900 break-words">{value}</div>
      )}
    </div>
  );
}

export default function TemplateThree({
  profile = {},
  projects = [],
  loading = false, // backend loading flag
}) {
  const [activeProject, setActiveProject] = useState(null);
  const [whatsAppLoading, setWhatsAppLoading] = useState(false);

  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const themeKey = profile.theme || "blue";
  const theme = THEMES[themeKey] || THEMES.blue;

  const profileImageSrc = profile.profileImageUrl || profile.profileImage || "";

  const experience = profile.experience || profile.yearsExperience || "8+ yrs";
  const projectCount = profile.projectCount || profile.projectsCompleted || `${projects.length}+`;
  const happyClients = profile.happyClients || "40+";
  const tagline =
    profile.tagline ||
    "I help product teams turn complex problems into simple, high-converting experiences.";

  const brand = profile.brand || profile.name || "Studio";
  const name = profile.name || "Jordan Lee";

  const whatsappNumber = profile.whatsapp || "";
  const waLink = buildWaMeLink(
    whatsappNumber,
    profile.whatsappMessage || `Hello ${name}, let’s discuss a new project.`
  );

  const handleWhatsAppClick = () => {
    if (!waLink) return;
    setWhatsAppLoading(true);
    setTimeout(() => setWhatsAppLoading(false), 3000);
  };

  const openLightbox = (index, images) => {
    setLightboxImages(images);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxImages([]);
    setLightboxIndex(0);
  };

  const nextLightbox = () => {
    if (!lightboxImages.length) return;
    setLightboxIndex((prev) => (prev + 1) % lightboxImages.length);
  };

  const prevLightbox = () => {
    if (!lightboxImages.length) return;
    setLightboxIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length);
  };

  const contactItems = [
    whatsappNumber && waLink && { label: "WhatsApp", value: whatsappNumber, href: waLink },
    profile.email && { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    profile.phone && { label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
    profile.location && { label: "Location", value: profile.location },
    profile.website && {
      label: "Website",
      value: profile.website,
      href: profile.website.startsWith("http") ? profile.website : `https://${profile.website}`,
    },
    profile.linkedin && { label: "LinkedIn", value: profile.linkedin, href: profile.linkedin },
    profile.github && { label: "GitHub", value: profile.github, href: profile.github },
    profile.twitter && { label: "X / Twitter", value: profile.twitter, href: profile.twitter },
  ].filter(Boolean);

  const featuredProject = projects[0];

  const featuredMetric =
    featuredProject?.primaryMetric ||
    featuredProject?.impact ||
    featuredProject?.result ||
    (featuredProject?.metrics && featuredProject.metrics[0]);

  return (
    <div className="min-h-screen scroll-smooth bg-slate-950 text-slate-50 relative">
      {/* Backend loading overlay */}
      <div
        className={`fixed inset-0 z-[70] flex items-center justify-center bg-slate-950 transition-opacity duration-300 ${
          loading ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="relative h-14 w-14">
            <div className="absolute inset-0 rounded-full border-2 border-slate-700" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-400 animate-spin" />
          </div>
          <div className="text-xs uppercase tracking-[0.25em] text-slate-300">
            Preparing case studies
          </div>
        </div>
      </div>

      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className={`absolute -top-40 -left-40 h-80 w-80 rounded-full blur-3xl opacity-20 bg-gradient-to-br ${theme.gradFrom} ${theme.gradTo}`} />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900" />
      </div>

      {/* Top Nav */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className={`h-9 w-9 rounded-2xl bg-gradient-to-br ${theme.gradFrom} ${theme.gradTo} flex items-center justify-center font-extrabold text-white`}>
              {(name || "S").charAt(0)}
            </div>
            <div className="leading-tight">
              <div className="font-semibold tracking-tight text-slate-50">
                {brand}
              </div>
              <div className="text-xs text-slate-400">Strategy Case Study • Template Three</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300 uppercase tracking-[0.18em]">
            <a href="#home" className="hover:text-white">Overview</a>
            <a href="#strategy" className="hover:text-white">Strategy</a>
            <a href="#portfolio" className="hover:text-white">Case Studies</a>
            <a href="#process" className="hover:text-white">Process</a>
            <a href="#contact" className="hover:text-white">Contact</a>

            {waLink ? (
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                onClick={handleWhatsAppClick}
                className={`ml-2 rounded-full ${theme.primaryBg} px-4 py-2 text-[11px] text-white shadow-md ${theme.buttonShadow} ${!whatsAppLoading && theme.primaryHoverBg} ${whatsAppLoading ? "opacity-70 cursor-wait" : ""}`}
              >
                {whatsAppLoading ? "Opening…" : "WhatsApp"}
              </a>
            ) : null}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Hero: Value Proposition */}
        <section id="home" className="pt-10 md:pt-14 lg:pt-18">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.2fr)] items-start">
            <div>
              <SectionEyebrow
                theme={theme}
                text={profile.badge || "Product Design • UX Strategy • Conversion"}
              />

              <h1 className="mt-4 text-3xl md:text-4xl lg:text-[2.7rem] font-extrabold tracking-tight text-slate-50 leading-tight">
                I design product experiences that{" "}
                <span className={`bg-gradient-to-br ${theme.gradFrom} ${theme.gradTo} bg-clip-text text-transparent`}>
                  move key metrics
                </span>
                , not just pixels.
              </h1>

              <p className="mt-4 text-sm md:text-base leading-relaxed text-slate-300 max-w-xl">
                {profile.bio ||
                  "I work with startups and product teams to ship interfaces that are clear, fast, and measurably effective—from early hypotheses to tested, launched features."}
              </p>

              {/* Strategic bullets */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3 max-w-lg">
                <div className="rounded-2xl bg-slate-900/60 border border-slate-800 px-4 py-3">
                  <div className="text-[11px] uppercase tracking-wide text-slate-400">For</div>
                  <div className="mt-1 text-sm font-semibold text-slate-50">
                    SaaS & B2B products
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-900/60 border border-slate-800 px-4 py-3">
                  <div className="text-[11px] uppercase tracking-wide text-slate-400">Focus</div>
                  <div className="mt-1 text-sm font-semibold text-slate-50">
                    Activation & retention
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-900/60 border border-slate-800 px-4 py-3">
                  <div className="text-[11px] uppercase tracking-wide text-slate-400">Method</div>
                  <div className="mt-1 text-sm font-semibold text-slate-50">
                    Data‑informed UX
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {waLink ? (
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    onClick={handleWhatsAppClick}
                    className={`inline-flex items-center justify-center rounded-2xl ${theme.primaryBg} px-6 py-3 text-sm font-semibold text-white shadow-xl ${theme.buttonShadow} ${!whatsAppLoading && theme.primaryHoverBg} ${whatsAppLoading ? "opacity-70 cursor-wait" : ""}`}
                  >
                    {whatsAppLoading ? "Opening WhatsApp…" : "Discuss a project"}
                  </a>
                ) : (
                  <a
                    href="#contact"
                    className={`inline-flex items-center justify-center rounded-2xl ${theme.primaryBg} px-6 py-3 text-sm font-semibold text-white shadow-xl ${theme.buttonShadow} ${theme.primaryHoverBg}`}
                  >
                    Discuss a project
                  </a>
                )}

                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-50 hover:bg-slate-800"
                >
                  View case studies
                </a>
              </div>
            </div>

            {/* Right: profile + snapshot metrics */}
            <div className="space-y-4">
              <div className="rounded-3xl bg-slate-900/70 border border-slate-800 p-4 flex gap-4 items-center">
                <div className="relative h-16 w-16 rounded-2xl overflow-hidden border border-slate-700 bg-slate-800">
                  {profileImageSrc ? (
                    <img
                      src={profileImageSrc}
                      alt={name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-full w-full" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-50">
                    {name}
                  </div>
                  <div className="text-xs text-slate-400 line-clamp-2">
                    {tagline}
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-900/50 border border-slate-800 px-4 py-3">
                  <div className="text-[11px] uppercase tracking-wide text-slate-400">
                    Experience
                  </div>
                  <div className="mt-1 text-lg font-semibold text-slate-50">
                    {experience}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-900/50 border border-slate-800 px-4 py-3">
                  <div className="text-[11px] uppercase tracking-wide text-slate-400">
                    Product launches
                  </div>
                  <div className="mt-1 text-lg font-semibold text-slate-50">
                    {projectCount}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-900/50 border border-slate-800 px-4 py-3">
                  <div className="text-[11px] uppercase tracking-wide text-slate-400">
                    Happy teams
                  </div>
                  <div className="mt-1 text-lg font-semibold text-slate-50">
                    {happyClients}
                  </div>
                </div>
              </div>

              {/* Featured project snapshot */}
              {featuredProject && (
                <div
                  className="rounded-3xl bg-slate-900 border border-slate-800 p-4 flex flex-col gap-3 cursor-pointer hover:bg-slate-850/90 transition"
                  onClick={() => setActiveProject(featuredProject)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-[0.22em] text-slate-400">
                        Featured case study
                      </div>
                      <div className="mt-1 text-sm font-semibold text-slate-50 truncate">
                        {featuredProject.title || "Case study"}
                      </div>
                    </div>

                    {featuredMetric && (
                      <div className="rounded-full bg-emerald-500/10 border border-emerald-400/40 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                        {featuredMetric}
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-2">
                    {featuredProject.shortDescription ||
                      featuredProject.description ||
                      "Click to see more context and screens."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Strategy Section */}
        <section id="strategy" className="mt-16 md:mt-20">
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="max-w-2xl">
                <SectionEyebrow theme={theme} text="Strategy" />
                <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight text-slate-50">
                  From abstract goals to concrete product decisions.
                </h2>
                <p className="mt-2 text-sm md:text-base text-slate-300 leading-relaxed">
                  {profile.strategyIntro ||
                    "Before pushing pixels, I work with you to frame the right problems, choose meaningful metrics, and map opportunities across the user journey."}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 w-full md:max-w-lg">
                <StatPill label="Avg. lift in key metric" value={profile.avgLift || "+18%"} />
                <StatPill label="Avg. time to first release" value={profile.timeToLive || "3–5 weeks"} />
                <StatPill label="Repeat collaborations" value={profile.repeatRate || "70%+"} />
              </div>
            </div>

            {/* Goals → Challenges → Solutions */}
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-slate-950/40 border border-slate-800 px-4 py-4">
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  Goals
                </div>
                <ul className="mt-3 space-y-2 text-xs text-slate-300">
                  <li>Increase activation or first‑week retention.</li>
                  <li>Clarify complex value propositions.</li>
                  <li>Shorten time from idea → measurable test.</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-slate-950/40 border border-slate-800 px-4 py-4">
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  Challenges
                </div>
                <ul className="mt-3 space-y-2 text-xs text-slate-300">
                  <li>Fragmented journeys across devices and channels.</li>
                  <li>Teams and stakeholders misaligned on priorities.</li>
                  <li>Legacy UX debt and inconsistent patterns.</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-slate-950/40 border border-slate-800 px-4 py-4">
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  How I help
                </div>
                <ul className="mt-3 space-y-2 text-xs text-slate-300">
                  <li>Map journeys and friction points with real data.</li>
                  <li>Design testable flows tied to specific KPIs.</li>
                  <li>Ship UI that is clean, accessible and fast.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio / Case Studies */}
        <section id="portfolio" className="mt-16 md:mt-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div>
              <SectionEyebrow theme={theme} text="Case Studies" />
              <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight text-slate-50">
                Work that pairs clarity with measurable outcomes.
              </h2>
              <p className="mt-2 text-sm md:text-base text-slate-300 max-w-xl">
                Click any case study to see the full set of screens and more detailed context.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-50 hover:bg-slate-800"
            >
              Start a strategic engagement
            </a>
          </div>

          {projects.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-8 text-slate-300">
              No case studies added yet.
            </div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => {
                const cover =
                  (Array.isArray(p?.images) && p.images[0]?.url) ||
                  p?.imageUrl ||
                  "";

                const metric =
                  p.primaryMetric || p.impact || p.result || (p.metrics && p.metrics[0]);
                const stage = p.stage || p.role || "End‑to‑end";

                const tags = Array.isArray(p.tags) ? p.tags.slice(0, 3) : [];

                return (
                  <article
                    key={i}
                    onClick={() => setActiveProject(p)}
                    className="cursor-pointer group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 hover:bg-slate-900 transition"
                  >
                    <div className="relative overflow-hidden">
                      {cover ? (
                        <img
                          src={cover}
                          alt={p.title || `Project ${i + 1}`}
                          className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="h-52 w-full bg-slate-800" />
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-90" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-slate-50">
                              {p.title || `Project ${i + 1}`}
                            </div>
                            <div className="mt-1 line-clamp-1 text-xs text-slate-200/90">
                              {p.shortDescription || p.description || "Click to view details"}
                            </div>
                          </div>

                          <div className={`shrink-0 rounded-full ${theme.primaryBg} px-3 py-1 text-[11px] font-semibold text-white`}>
                            View
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 py-4 border-t border-slate-800">
                      <div className="flex items-center justify-between gap-3 text-xs text-slate-300">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-400">Role</span>
                          <span className="font-semibold text-slate-100">
                            {stage}
                          </span>
                        </div>
                        {metric && (
                          <div className="rounded-full bg-emerald-500/10 border border-emerald-400/40 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                            {metric}
                          </div>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap gap-1">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                        {Array.isArray(p.images) && p.images.length > 1 && (
                          <span className="ml-auto text-[10px] text-slate-500">
                            {p.images.length} screens
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Process */}
        <section id="process" className="mt-16 md:mt-20">
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="max-w-2xl">
                <SectionEyebrow theme={theme} text="Process" />
                <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight text-slate-50">
                  A looped workflow that balances speed and rigor.
                </h2>
                <p className="mt-2 text-sm md:text-base text-slate-300 leading-relaxed">
                  {profile.processIntro ||
                    "I keep stakeholders in the loop while maintaining a bias towards shipping small, testable improvements rather than big‑bang redesigns."}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950/40 border border-slate-800 px-4 py-4 text-xs text-slate-300 max-w-xs">
                <div className="font-semibold text-slate-100">Collaboration snapshot</div>
                <ul className="mt-3 space-y-2">
                  <li>Weekly async updates and Loom recaps.</li>
                  <li>Clear hand‑off specs for dev teams.</li>
                  <li>Designed to plug into your current stack.</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                {WORK_STEPS.map((step) => (
                  <WorkStep key={step.id} {...step} theme={theme} />
                ))}
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl bg-slate-950/40 border border-slate-800 px-4 py-4 text-xs text-slate-300">
                  <div className="font-semibold text-slate-100">
                    What you walk away with
                  </div>
                  <ul className="mt-3 space-y-2">
                    <li>Clear flows, annotated designs, and component specs.</li>
                    <li>Prioritized opportunities tied to business metrics.</li>
                    <li>Collaboration habits that scale beyond our work.</li>
                  </ul>
                </div>

                {profile.testimonial && (
                  <div className="rounded-2xl bg-slate-950/60 border border-slate-800 px-4 py-4 text-xs text-slate-300">
                    <div className="font-semibold text-slate-100">
                      What clients say
                    </div>
                    <p className="mt-2 italic">
                      “{profile.testimonial}”
                    </p>
                    {profile.testimonialName && (
                      <div className="mt-2 text-[11px] text-slate-400">
                        — {profile.testimonialName}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16 md:mt-20">
          <div className="rounded-3xl bg-slate-900/85 border border-slate-800 p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <SectionEyebrow theme={theme} text="Contact" />
                <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight text-slate-50">
                  Let’s map your next product milestone.
                </h2>
                <p className="mt-2 text-sm md:text-base text-slate-300 max-w-2xl">
                  {profile.contactIntro ||
                    "Whether you need a full product overhaul or a focused experiment, I can help you design and ship something that moves the right numbers."}
                </p>
              </div>

              <div className="text-sm font-semibold text-slate-200 max-w-xs">
                {tagline}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {waLink ? (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleWhatsAppClick}
                  className={`inline-flex items-center justify-center rounded-2xl ${theme.primaryBg} px-6 py-3 text-sm font-semibold text-white shadow-xl ${theme.buttonShadow} ${!whatsAppLoading && theme.primaryHoverBg} ${whatsAppLoading ? "opacity-70 cursor-wait" : ""}`}
                >
                  {whatsAppLoading ? "Opening WhatsApp…" : "Chat on WhatsApp"}
                </a>
              ) : (
                <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs md:text-sm text-amber-900">
                  <div className="font-semibold">Add your WhatsApp number</div>
                  <div className="mt-1">
                    Add a <code>whatsapp</code> field in Edit Profile so this button can link to{" "}
                    <code>wa.me/&lt;number&gt;</code>.
                  </div>
                </div>
              )}

              <a
                href="#home"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-50 hover:bg-slate-800"
              >
                Back to top
              </a>
            </div>

            {contactItems.length === 0 ? (
              <div className="mt-7 text-sm text-slate-300">
                No contact details added yet.
              </div>
            ) : (
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {contactItems.map((item) => (
                  <ContactItem key={item.label} {...item} />
                ))}
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <span>© {new Date().getFullYear()} {brand}.</span>
              <span>Theme: {theme.label} • Template Three</span>
            </div>
          </div>
        </section>
      </main>

      {/* Project modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onImageClick={openLightbox}
        />
      )}

      {/* Full-image lightbox */}
      {lightboxImages.length > 0 && (
        <FullImageModal
          images={lightboxImages}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevLightbox}
          onNext={nextLightbox}
        />
      )}
    </div>
  );
}