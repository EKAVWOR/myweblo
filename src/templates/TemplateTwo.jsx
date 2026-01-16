// src/templates/TemplateTwo.jsx
import { useEffect, useMemo, useState } from "react";

const WORK_STEPS = [
  { id: 1, title: "Research", description: "Understand the problem, audience and goals through discovery workshops and research." },
  { id: 2, title: "Analyze", description: "Turn insights into clear requirements, user journeys and product strategy." },
  { id: 3, title: "Design", description: "Create modern, accessible interfaces and prototypes ready for development." },
  { id: 4, title: "Launch", description: "Ship, test and iterate to ensure a smooth launch and measurable results." },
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
    ring: "ring-violet-200",
    border: "border-violet-200/70",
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
    ring: "ring-blue-200",
    border: "border-blue-200/70",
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
    ring: "ring-emerald-200",
    border: "border-emerald-200/70",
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
    ring: "ring-rose-200",
    border: "border-rose-200/70",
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
    ring: "ring-amber-200",
    border: "border-amber-200/70",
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

function SectionTitle({ eyebrow, title, subtitle, theme }) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-600 backdrop-blur">
          <span className={`h-1.5 w-1.5 rounded-full ${theme.primaryBg}`} />
          {eyebrow}
        </div>
      ) : null}

      <h2 className="mt-3 text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-2 text-sm md:text-base leading-relaxed text-slate-600">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function BentoStat({ label, value, theme }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white/80 p-4 backdrop-blur transition hover:shadow-lg hover:shadow-slate-200/60">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
          <div className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">{value}</div>
        </div>
        <div className={`h-9 w-9 rounded-xl ${theme.softBg} border ${theme.border} flex items-center justify-center`}>
          <div className={`h-2.5 w-2.5 rounded-full ${theme.primaryBg}`} />
        </div>
      </div>
    </div>
  );
}

function TimelineStep({ step, isLast, theme }) {
  return (
    <div className="relative pl-10">
      {!isLast && (
        <div className="absolute left-[18px] top-9 h-[calc(100%-20px)] w-px bg-slate-200" />
      )}
      <div
        className={`absolute left-[6px] top-1.5 h-7 w-7 rounded-xl bg-gradient-to-br ${theme.gradFrom} ${theme.gradTo} shadow-md ${theme.buttonShadow} flex items-center justify-center text-white text-xs font-bold`}
      >
        {step.id}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 backdrop-blur">
        <div className="text-sm font-semibold text-slate-900">{step.title}</div>
        <div className="mt-1 text-xs leading-relaxed text-slate-600">{step.description}</div>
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

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 p-4 flex items-center justify-center"
      onMouseDown={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900">
              {project?.title || "Project"}
            </h3>
            {project?.description ? (
              <p className="mt-1 text-sm text-slate-600">{project.description}</p>
            ) : null}
          </div>

          <button
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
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
                  className="group relative h-44 w-full overflow-hidden rounded-2xl border border-slate-200"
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
        {/* Close button */}
        <div className="flex justify-end mb-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-white"
          >
            Close
          </button>
        </div>

        {/* Image + side arrows */}
        <div className="relative flex-1 flex items-center justify-center">
          {hasMultiple && (
            <button
              type="button"
              onClick={onPrev}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-800 shadow hover:bg-white"
            >
              {/* Left chevron */}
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
              {/* Right chevron */}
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

        {/* Counter */}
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
    <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-4 backdrop-blur">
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

export default function TemplateTwo({
  profile = {},
  projects = [],
  loading = false, // backend loading flag
}) {
  const [activeProject, setActiveProject] = useState(null);
  const [whatsAppLoading, setWhatsAppLoading] = useState(false);

  // lightbox state: array of image URLs and current index
  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const themeKey = profile.theme || "violet";
  const theme = THEMES[themeKey] || THEMES.violet;

  const profileImageSrc = profile.profileImageUrl || profile.profileImage || "";

  const experience = profile.experience || profile.yearsExperience || "15 Y.";
  const projectCount = profile.projectCount || profile.projectsCompleted || `${projects.length}+`;
  const happyClients = profile.happyClients || "58";

  const brand = profile.brand || profile.name || "Portfolio";
  const name = profile.name || "Brooklyn Gilbert";
  const tagline = profile.tagline || "Professional User Experience Designer";

  const whatsappNumber = profile.whatsapp || "";
  const waLink = buildWaMeLink(
    whatsappNumber,
    profile.whatsappMessage || `Hello ${name}, I’d like to work with you.`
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

  return (
    <div className="min-h-screen scroll-smooth bg-slate-950 text-slate-100 relative">
      {/* Backend loading overlay */}
      <div
        className={`fixed inset-0 z-[70] flex items-center justify-center bg-slate-950 transition-opacity duration-300 ${
          loading ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="relative h-14 w-14">
            <div className="absolute inset-0 rounded-full border-2 border-slate-700" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-violet-400 animate-spin" />
          </div>
          <div className="text-xs uppercase tracking-[0.25em] text-slate-300">
            Loading portfolio
          </div>
        </div>
      </div>

      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className={`absolute -top-40 -left-40 h-80 w-80 rounded-full blur-3xl opacity-25 bg-gradient-to-br ${theme.gradFrom} ${theme.gradTo}`} />
        <div className="absolute top-1/3 -right-48 h-96 w-96 rounded-full bg-slate-700/30 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950 to-black" />
      </div>

      {/* Top Nav */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className={`h-9 w-9 rounded-2xl bg-gradient-to-br ${theme.gradFrom} ${theme.gradTo} flex items-center justify-center font-extrabold text-white`}>
              {(name || "B").charAt(0)}
            </div>
            <div className="leading-tight">
              <div className="font-semibold tracking-tight text-slate-100">{brand}</div>
              <div className="text-xs text-slate-400">Template Two</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
            <a href="#home" className="hover:text-white">Home</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#process" className="hover:text-white">Process</a>
            <a href="#portfolio" className="hover:text-white">Portfolio</a>
            <a href="#contact" className="hover:text-white">Contact</a>

            {waLink ? (
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                onClick={handleWhatsAppClick}
                className={`ml-2 rounded-full ${theme.primaryBg} px-5 py-2 text-white shadow-lg ${theme.buttonShadow} ${!whatsAppLoading && theme.primaryHoverBg} ${whatsAppLoading ? "opacity-70 cursor-wait" : ""}`}
              >
                {whatsAppLoading ? "Opening..." : "WhatsApp"}
              </a>
            ) : null}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Hero */}
        <section id="home" className="pt-12 md:pt-16 lg:pt-20">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-300">
                  <span className={`h-1.5 w-1.5 rounded-full ${theme.primaryBg}`} />
                  {profile.badge || "Freelance UX / UI Designer"}
                </div>

                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-300">
                  Theme: <span className="text-slate-100">{theme.label}</span>
                </div>
              </div>

              <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] text-white">
                Designing delightful{" "}
                <span className={`bg-gradient-to-br ${theme.gradFrom} ${theme.gradTo} bg-clip-text text-transparent`}>
                  experiences
                </span>
                <span className="block mt-2 text-slate-200">
                  with {name}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm md:text-base leading-relaxed text-slate-300">
                {profile.bio ||
                  "I design and build modern, accessible web experiences that convert—through strong visual systems, clear UX, and crisp implementation."}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {waLink ? (
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    onClick={handleWhatsAppClick}
                    className={`rounded-2xl ${theme.primaryBg} px-6 py-3 text-sm font-semibold text-white shadow-xl ${theme.buttonShadow} ${!whatsAppLoading && theme.primaryHoverBg} ${whatsAppLoading ? "opacity-70 cursor-wait" : ""}`}
                    title="Chat on WhatsApp"
                  >
                    {whatsAppLoading ? "Opening WhatsApp..." : (profile.primaryCta || "Say Hello")}
                  </a>
                ) : (
                  <a
                    href="#contact"
                    className={`rounded-2xl ${theme.primaryBg} px-6 py-3 text-sm font-semibold text-white shadow-xl ${theme.buttonShadow} ${theme.primaryHoverBg}`}
                    title="Add WhatsApp number in Edit Profile to enable WhatsApp linking"
                  >
                    {profile.primaryCta || "Say Hello"}
                  </a>
                )}

                <a
                  href="#portfolio"
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Explore Work
                </a>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                <BentoStat theme={theme} label="Experience" value={experience} />
                <BentoStat theme={theme} label="Projects" value={projectCount} />
                <BentoStat theme={theme} label="Happy Clients" value={happyClients} />
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                <div className={`absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br ${theme.gradFrom} ${theme.gradTo} blur-2xl opacity-25`} />
                <div className="relative rounded-[2.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <div className="rounded-[2rem] border border-white/10 bg-slate-900/40 p-4">
                    {profileImageSrc ? (
                      <img
                        src={profileImageSrc}
                        alt={name}
                        className="w-full rounded-[1.6rem] object-cover aspect-[4/5]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full rounded-[1.6rem] aspect-[4/5] bg-white/10" />
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{name}</div>
                      <div className="text-xs text-slate-400 truncate">{tagline}</div>
                    </div>
                    <a
                      href="#contact"
                      className="shrink-0 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Contact
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-16 md:mt-20">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur">
            <SectionTitle
              theme={theme}
              eyebrow="About"
              title="A calm process, strong outcomes."
              subtitle={
                profile.about ||
                profile.bio ||
                "I combine product thinking, design systems, and accessible UI patterns to build interfaces that feel premium and easy to use."
              }
            />

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                <div className="text-xs uppercase tracking-wide text-slate-400">Strength</div>
                <div className="mt-2 text-sm font-semibold text-white">Clarity</div>
                <div className="mt-1 text-xs leading-relaxed text-slate-300">
                  Clear layouts, readable typography, and strong hierarchy.
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                <div className="text-xs uppercase tracking-wide text-slate-400">Strength</div>
                <div className="mt-2 text-sm font-semibold text-white">Speed</div>
                <div className="mt-1 text-xs leading-relaxed text-slate-300">
                  Fast delivery with reusable components and design systems.
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                <div className="text-xs uppercase tracking-wide text-slate-400">Strength</div>
                <div className="mt-2 text-sm font-semibold text-white">Polish</div>
                <div className="mt-1 text-xs leading-relaxed text-slate-300">
                  Thoughtful states, spacing, and details that feel “finished”.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="mt-16 md:mt-20">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur">
            <SectionTitle
              theme={theme}
              eyebrow="Process"
              title="A modern workflow that stays predictable."
              subtitle={
                profile.processIntro ||
                "A structured approach that keeps projects on track while leaving room for iteration."
              }
            />

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                {WORK_STEPS.map((step, idx) => (
                  <TimelineStep
                    key={step.id}
                    step={step}
                    isLast={idx === WORK_STEPS.length - 1}
                    theme={theme}
                  />
                ))}
              </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-6">
                <div className="text-sm font-semibold text-white">What you get</div>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  <li className="flex gap-3">
                    <span className={`mt-1 h-2 w-2 rounded-full ${theme.primaryBg}`} />
                    Clean UI, consistent components, and scalable design decisions.
                  </li>
                  <li className="flex gap-3">
                    <span className={`mt-1 h-2 w-2 rounded-full ${theme.primaryBg}`} />
                    Accessibility-first (focus states, contrast, keyboard-friendly).
                  </li>
                  <li className="flex gap-3">
                    <span className={`mt-1 h-2 w-2 rounded-full ${theme.primaryBg}`} />
                    Feedback loops: iterate fast with measurable improvements.
                  </li>
                </ul>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
                  <span className="font-semibold text-white">Tip:</span> Add your WhatsApp number in Edit Profile to enable “Say Hello” → WhatsApp linking.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="mt-16 md:mt-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <SectionTitle
              theme={theme}
              eyebrow="Portfolio"
              title="Selected work"
              subtitle="Click any project to view all images."
            />

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Start a project
            </a>
          </div>

          {projects.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
              No projects yet.
            </div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => {
                const cover =
                  (Array.isArray(p?.images) && p.images[0]?.url) ||
                  p?.imageUrl ||
                  "";

                return (
                  <article
                    key={i}
                    onClick={() => setActiveProject(p)}
                    className="cursor-pointer group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur hover:bg-white/10 transition"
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
                        <div className="h-52 w-full bg-white/10" />
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-90" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-white">
                              {p.title || `Project ${i + 1}`}
                            </div>
                            <div className="mt-1 line-clamp-1 text-xs text-slate-200/90">
                              {p.description || "Click to view images"}
                            </div>
                          </div>

                          <div className={`shrink-0 rounded-full ${theme.primaryBg} px-3 py-1 text-xs font-semibold text-white`}>
                            View
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 py-4">
                      {Array.isArray(p.images) && p.images.length > 1 ? (
                        <div className="text-xs text-slate-400">{p.images.length} images</div>
                      ) : (
                        <div className="text-xs text-slate-500">—</div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16 md:mt-20">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur">
            <div className={`pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br ${theme.gradFrom} ${theme.gradTo} blur-3xl opacity-20`} />

            <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <SectionTitle
                theme={theme}
                eyebrow="Contact"
                title="Let’s build something clean and effective."
                subtitle={
                  profile.contactIntro ||
                  "Want to work together or have a question? Reach out using the details below."
                }
              />

              <div className="text-sm font-semibold text-slate-200">
                {tagline}
              </div>
            </div>

            <div className="relative mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
              {waLink ? (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleWhatsAppClick}
                  className={`inline-flex items-center justify-center rounded-2xl ${theme.primaryBg} px-6 py-3 text-sm font-semibold text-white shadow-xl ${theme.buttonShadow} ${!whatsAppLoading && theme.primaryHoverBg} ${whatsAppLoading ? "opacity-70 cursor-wait" : ""}`}
                >
                  {whatsAppLoading ? "Opening WhatsApp..." : "Chat on WhatsApp"}
                </a>
              ) : (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                  <div className="font-semibold">WhatsApp number needed for linking</div>
                  <div className="mt-1">
                    Add WhatsApp in Edit Profile so “Say Hello” opens <code>wa.me/&lt;number&gt;</code>.
                  </div>
                </div>
              )}

              <a
                href="#home"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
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

            <div className="relative mt-10 pt-6 border-t border-white/10 text-xs text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <span>© {new Date().getFullYear()} {brand}.</span>
              <span>Theme: {theme.label} • Template Two</span>
            </div>
          </div>
        </section>
      </main>

      {/* Project images modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onImageClick={openLightbox}
        />
      )}

      {/* Full-image lightbox with side arrows */}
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