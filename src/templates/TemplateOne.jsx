// src/templates/TemplateOne.jsx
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
    stepFrom: "from-violet-500",
    stepTo: "to-fuchsia-500",
    buttonShadow: "shadow-violet-500/30",
  },
  blue: {
    key: "blue",
    label: "Blue",
    primaryBg: "bg-blue-600",
    primaryHoverBg: "hover:bg-blue-700",
    primaryText: "text-blue-600",
    accentText: "text-blue-500",
    softBg: "bg-blue-50",
    stepFrom: "from-blue-500",
    stepTo: "to-cyan-500",
    buttonShadow: "shadow-blue-500/30",
  },
  emerald: {
    key: "emerald",
    label: "Emerald",
    primaryBg: "bg-emerald-600",
    primaryHoverBg: "hover:bg-emerald-700",
    primaryText: "text-emerald-600",
    accentText: "text-emerald-500",
    softBg: "bg-emerald-50",
    stepFrom: "from-emerald-500",
    stepTo: "to-lime-500",
    buttonShadow: "shadow-emerald-500/30",
  },
  rose: {
    key: "rose",
    label: "Rose",
    primaryBg: "bg-rose-600",
    primaryHoverBg: "hover:bg-rose-700",
    primaryText: "text-rose-600",
    accentText: "text-rose-500",
    softBg: "bg-rose-50",
    stepFrom: "from-rose-500",
    stepTo: "to-pink-500",
    buttonShadow: "shadow-rose-500/30",
  },
  amber: {
    key: "amber",
    label: "Amber",
    primaryBg: "bg-amber-600",
    primaryHoverBg: "hover:bg-amber-700",
    primaryText: "text-amber-600",
    accentText: "text-amber-500",
    softBg: "bg-amber-50",
    stepFrom: "from-amber-500",
    stepTo: "to-orange-500",
    buttonShadow: "shadow-amber-500/30",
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

function Stat({ label, value, className = "" }) {
  return (
    <div className={`text-center ${className}`}>
      <div className="text-lg font-bold text-slate-900">{value}</div>
      <div className="mt-0.5 text-[11px] uppercase tracking-wide text-slate-500">{label}</div>
    </div>
  );
}

function WorkStep({ id, title, description, theme }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white px-4 py-5 shadow-md shadow-slate-200/70">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${theme.stepFrom} ${theme.stepTo} text-xs font-bold text-white`}
        >
          {id}.
        </div>
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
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
        className="w-full max-w-5xl rounded-2xl bg-white p-5"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              {project?.title || "Project"}
            </h3>
            {project?.description && (
              <p className="text-sm text-slate-600 mt-1">{project.description}</p>
            )}
          </div>

          <button
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>

        {images.length === 0 ? (
          <p className="text-sm text-slate-600 mt-4">No images for this project.</p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onImageClick && onImageClick(idx, images)}
                className="group relative h-44 w-full overflow-hidden rounded-xl border border-slate-200"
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

export default function TemplateOne({
  profile = {},
  projects = [],
  loading = false, // backend loading flag
}) {
  const [activeProject, setActiveProject] = useState(null);
  const [whatsAppLoading, setWhatsAppLoading] = useState(false);

  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const themeKey = profile.theme || "violet";
  const theme = THEMES[themeKey] || THEMES.violet;

  const profileImageSrc = profile.profileImageUrl || profile.profileImage || "";

  const experience = profile.experience || profile.yearsExperience || "15 Y.";
  const projectCount = profile.projectCount || profile.projectsCompleted || `${projects.length}+`;
  const happyClients = profile.happyClients || "58";
  const tagline = profile.tagline || "I am Professional User Experience Designer";

  const whatsappNumber = profile.whatsapp || "";
  const waLink = buildWaMeLink(
    whatsappNumber,
    profile.whatsappMessage || `Hello ${profile.name || ""}, I’d like to work with you.`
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
    <div className="min-h-screen scroll-smooth bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100 text-slate-900 relative">
      {/* Backend loading overlay */}
      <div
        className={`fixed inset-0 z-[70] flex items-center justify-center bg-slate-100 transition-opacity duration-300 ${
          loading ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="relative h-14 w-14">
            <div className="absolute inset-0 rounded-full border-2 border-slate-300" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-violet-500 animate-spin" />
          </div>
          <div className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Loading portfolio
          </div>
        </div>
      </div>

      {/* Top Nav */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className={`h-9 w-9 rounded-2xl ${theme.primaryBg} text-white flex items-center justify-center font-semibold`}>
              {(profile.name || "B").charAt(0)}
            </div>
            <span className="font-semibold text-lg tracking-tight">
              {profile.brand || profile.name || "Brooklyn"}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#home" className="hover:text-slate-900">Home</a>
            <a href="#about" className="hover:text-slate-900">About</a>
            <a href="#process" className="hover:text-slate-900">Process</a>
            <a href="#portfolio" className="hover:text-slate-900">Portfolio</a>

            <a
              href="#contact"
              className={`ml-4 rounded-full ${theme.primaryBg} px-5 py-2 text-white shadow-md ${theme.primaryHoverBg}`}
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Hero */}
        <section id="home" className="pt-12 md:pt-16 lg:pt-20">
          <div className="grid gap-10 md:grid-cols-2 items-center">
            <div>
              <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${theme.accentText} mb-3`}>
                {profile.badge || "Freelance UX / UI Designer"}
              </p>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-4">
                Hello, I’m{" "}
                <span className={`block ${theme.primaryText}`}>
                  {profile.name || "Brooklyn Gilbert"}
                </span>
              </h1>

              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                {profile.bio ||
                  "I’m a freelance UI/UX designer and developer. I help brands build immersive and beautiful web applications through carefully crafted code and user‑centric design."}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                {waLink ? (
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    onClick={handleWhatsAppClick}
                    className={`rounded-full ${theme.primaryBg} px-7 py-2.5 text-sm font-semibold text-white shadow-lg ${theme.buttonShadow} ${!whatsAppLoading && theme.primaryHoverBg} ${whatsAppLoading ? "opacity-70 cursor-wait" : ""} transition`}
                    title="Chat on WhatsApp"
                  >
                    {whatsAppLoading ? "Opening WhatsApp..." : (profile.primaryCta || "Say Hello")}
                  </a>
                ) : (
                  <a
                    href="#contact"
                    className={`rounded-full ${theme.primaryBg} px-7 py-2.5 text-sm font-semibold text-white shadow-lg ${theme.buttonShadow} ${theme.primaryHoverBg} transition`}
                    title="Add WhatsApp number in Edit Profile to enable WhatsApp linking"
                  >
                    {profile.primaryCta || "Say Hello"}
                  </a>
                )}

                <a
                  href="#portfolio"
                  className="rounded-full border border-slate-300 bg-white px-7 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  View Work
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 rounded-3xl bg-white shadow-lg shadow-slate-200/70 px-6 py-4 max-w-md">
                <Stat label="Experience" value={experience} />
                <div className="h-12 w-px bg-slate-200 self-center justify-self-center" />
                <Stat label="Project Completed" value={projectCount} />
                <div className="hidden h-12 w-px bg-slate-200 md:block self-center justify-self-center" />
                <Stat label="Happy Client" value={happyClients} className="md:col-auto col-span-3 md:col-span-1" />
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative w-full max-w-sm rounded-[2.5rem] bg-white p-6 shadow-2xl shadow-slate-300/70">
                <div className="rounded-[2rem] bg-slate-50 p-4">
                  {profileImageSrc ? (
                    <img
                      src={profileImageSrc}
                      alt={profile.name || "Profile"}
                      className="w-full rounded-[1.75rem] object-cover aspect-[4/5]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full rounded-[1.75rem] aspect-[4/5] bg-slate-200" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-16 md:mt-20">
          <div className="rounded-3xl bg-white border border-slate-200 shadow-lg shadow-slate-200/60 p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="max-w-3xl">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">About</h2>
                <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed">
                  {profile.about ||
                    profile.bio ||
                    "Tell visitors about yourself, your background, and what you specialize in."}
                </p>
              </div>

              <div className={`rounded-2xl ${theme.softBg} border border-slate-200 px-4 py-4 min-w-[220px]`}>
                <div className="text-xs uppercase tracking-wide text-slate-500">Theme</div>
                <div className="mt-1 text-sm font-semibold text-slate-900">{theme.label}</div>
                <div className="mt-3 h-2 w-full rounded-full bg-white border border-slate-200 overflow-hidden">
                  <div className={`h-full w-1/2 ${theme.primaryBg}`} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work Process */}
        <section id="process" className="mt-16 md:mt-20">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.3fr)] items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
                Work Process
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-3">
                {profile.processIntro ||
                  "I follow a structured yet flexible process that keeps projects on track and clients involved at every stage."}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {WORK_STEPS.map((step) => (
                <WorkStep key={step.id} {...step} theme={theme} />
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio / Projects */}
        <section id="portfolio" className="mt-16 md:mt-20">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Portfolio</h2>
            <p className="mt-2 text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
              Click any project to view all images.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((p, i) => {
              const cover = (Array.isArray(p?.images) && p.images[0]?.url) || p?.imageUrl || "";

              return (
                <article
                  key={i}
                  onClick={() => setActiveProject(p)}
                  className="cursor-pointer group overflow-hidden rounded-3xl bg-white shadow-md shadow-slate-200/80 hover:-translate-y-1 hover:shadow-xl transition-transform"
                >
                  {cover ? (
                    <div className="overflow-hidden">
                      <img
                        src={cover}
                        alt={p.title || `Project ${i + 1}`}
                        className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="h-48 w-full bg-slate-200" />
                  )}

                  <div className="px-5 py-4">
                    <h3 className="text-base font-semibold text-slate-900 mb-1">
                      {p.title || `Project ${i + 1}`}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {p.description || "Click to view images"}
                    </p>

                    {Array.isArray(p.images) && p.images.length > 1 && (
                      <p className="mt-2 text-[11px] text-slate-500">
                        {p.images.length} images
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16 md:mt-20">
          <div className="rounded-3xl bg-white shadow-lg shadow-slate-200/70 border border-slate-200 p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Contact</h2>
                <p className="mt-2 text-sm md:text-base text-slate-600 max-w-2xl">
                  {profile.contactIntro ||
                    "Want to work together or have a question? Reach out using the details below."}
                </p>
              </div>

              <div className="text-sm font-semibold text-slate-700">{tagline}</div>
            </div>

            <div className="mt-6">
              {waLink ? (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleWhatsAppClick}
                  className={`inline-flex items-center justify-center rounded-2xl ${theme.primaryBg} px-6 py-3 text-sm font-semibold text-white shadow-lg ${theme.buttonShadow} ${!whatsAppLoading && theme.primaryHoverBg} ${whatsAppLoading ? "opacity-70 cursor-wait" : ""}`}
                >
                  {whatsAppLoading ? "Opening WhatsApp..." : "Chat on WhatsApp"}
                </a>
              ) : (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                  <div className="font-semibold">WhatsApp number needed for linking</div>
                  <div className="mt-1">
                    Ask the user to add a WhatsApp number in the Edit Profile page so the “Say Hello” button can open{" "}
                    <code>wa.me/&lt;number&gt;</code>.
                  </div>
                </div>
              )}
            </div>

            {contactItems.length === 0 ? (
              <p className="mt-6 text-sm text-slate-600">
                No contact details added yet. Add fields like <code>whatsapp</code>, <code>email</code>, <code>phone</code>, <code>website</code> in Edit Profile.
              </p>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {contactItems.map((item) => (
                  <ContactItem key={item.label} {...item} />
                ))}
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <span>© {new Date().getFullYear()} {profile.brand || profile.name || "Portfolio"}.</span>
              <span>Theme: {theme.label}</span>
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