// src/pages/EditProfile.jsx
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

const EMPTY_PROJECT = { title: "", description: "", images: [] };

function isImage(file) {
  return Boolean(file?.type?.startsWith("image/"));
}

function normalizeWhatsAppNumber(raw) {
  if (!raw) return "";
  return String(raw).replace(/[^\d]/g, "");
}

function buildWaMeLink(rawNumber) {
  const digits = normalizeWhatsAppNumber(rawNumber);
  if (!digits) return "";
  return `https://wa.me/${digits}`;
}

/**
 * Cloudinary unsigned upload with progress (0-100)
 * Uses XHR because fetch() doesn't provide upload progress events.
 */
function uploadToCloudinaryWithProgress({ file, folder, onProgress }) {
  return new Promise((resolve, reject) => {
    const cloudName = "dkgtjzxpb";
    const uploadPreset = "myweblo";

    const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

    const form = new FormData();
    form.append("file", file);
    form.append("upload_preset", uploadPreset);
    if (folder) form.append("folder", folder);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", endpoint);

    xhr.upload.onprogress = (evt) => {
      if (!evt.lengthComputable) return;
      const pct = Math.round((evt.loaded / evt.total) * 100);
      onProgress?.(pct);
    };

    xhr.onerror = () =>
      reject(new Error("Cloudinary upload failed (network error)"));

    xhr.onload = () => {
      let data;
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        reject(new Error("Cloudinary upload failed (invalid response)"));
        return;
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        resolve({
          url: data.secure_url,
          publicId: data.public_id,
          bytes: data.bytes,
          width: data.width,
          height: data.height,
          format: data.format,
        });
      } else {
        reject(new Error(data?.error?.message || "Cloudinary upload failed"));
      }
    };

    xhr.send(form);
  });
}

const THEME_OPTIONS = [
  { value: "violet", label: "Violet", swatch: "bg-violet-600" },
  { value: "blue", label: "Blue", swatch: "bg-blue-600" },
  { value: "emerald", label: "Emerald", swatch: "bg-emerald-600" },
  { value: "rose", label: "Rose", swatch: "bg-rose-600" },
  { value: "amber", label: "Amber", swatch: "bg-amber-600" },
];

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  helper,
  required = false,
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
        {label}{" "}
        {required ? <span className="text-rose-500 font-bold">*</span> : null}
      </label>
      {helper ? (
        <div className="text-[11px] text-slate-500">{helper}</div>
      ) : null}
      <input
        type={type}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

function TextArea({ label, value, onChange, placeholder, helper }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
        {label}
      </label>
      {helper ? (
        <div className="text-[11px] text-slate-500">{helper}</div>
      ) : null}
      <textarea
        className="w-full min-h-[90px] rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

function SectionCard({ icon, title, subtitle, children }) {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white/90 shadow-sm backdrop-blur-sm p-5 sm:p-6 space-y-5">
      <div className="flex items-start gap-3">
        {icon && (
          <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            {icon}
          </div>
        )}
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-slate-900">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}

export default function EditProfile() {
  const { user } = useAuth();
  const uid = user?.uid;

  const userRef = useMemo(() => (uid ? doc(db, "users", uid) : null), [uid]);

  const [form, setForm] = useState({
    // Basics
    name: "",
    brand: "",
    badge: "",
    tagline: "",
    primaryCta: "Say Hello",
    bio: "",
    about: "",
    processIntro: "",
    contactIntro: "",

    // Theme (5 options)
    theme: "violet",

    // Stats
    experience: "",
    projectCount: "",
    happyClients: "",

    // Contact
    whatsapp: "",
    phone: "",
    email: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    twitter: "",

    // Image
    profileImage: "",
    profileImagePublicId: "",

    // Projects
    projects: [],
  });

  const [status, setStatus] = useState({
    loading: true,
    saving: false,
    error: "",
    success: "",
  });

  const [profileUploadProgress, setProfileUploadProgress] = useState(0);
  const [projectUploadProgress, setProjectUploadProgress] = useState({});

  const setField = (key, value) =>
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));

  const setProjectField = (index, key, value) => {
    setForm((prev) => {
      const projects = [...prev.projects];
      const current = projects[index] ?? EMPTY_PROJECT;
      projects[index] = { ...current, [key]: value };
      return { ...prev, projects };
    });
  };

  const addProject = () =>
    setForm((prev) => ({
      ...prev,
      projects: [...prev.projects, { ...EMPTY_PROJECT }],
    }));

  const removeProject = async (index) => {
    setForm((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
    setStatus((s) => ({
      ...s,
      error: "",
      success:
        "Project removed. (Images not deleted from Cloudinary—secure delete requires server-side.)",
    }));

    setProjectUploadProgress((prev) => {
      const copy = { ...prev };
      delete copy[index];
      return copy;
    });
  };

  const removeProjectImage = (projectIndex, imageIndex) => {
    setForm((prev) => {
      const projects = [...prev.projects];
      const current = projects[projectIndex] ?? EMPTY_PROJECT;
      const images = Array.isArray(current.images) ? [...current.images] : [];

      images.splice(imageIndex, 1);
      projects[projectIndex] = { ...current, images };
      return { ...prev, projects };
    });

    setStatus((s) => ({
      ...s,
      error: "",
      success:
        "Image removed from project. (Not deleted from Cloudinary—secure delete requires server-side.)",
    }));
  };

  // Load data
  useEffect(() => {
    if (!uid || !userRef) {
      setStatus((s) => ({ ...s, loading: false }));
      return;
    }
    let cancelled = false;

    (async () => {
      setStatus((s) => ({ ...s, loading: true, error: "", success: "" }));

      try {
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          if (!cancelled)
            setStatus((s) => ({ ...s, loading: false, error: "" }));
          return;
        }

        const data = snap.data();
        const portfolio = data?.portfolio ?? {};
        const profile = portfolio?.profile ?? {};
        const projects = Array.isArray(portfolio?.projects)
          ? portfolio.projects
          : [];

        if (cancelled) return;

        setForm((prev) => ({
          ...prev,

          name: profile?.name ?? "",
          brand: profile?.brand ?? "",
          badge: profile?.badge ?? "",
          tagline: profile?.tagline ?? "",
          primaryCta: profile?.primaryCta ?? "Say Hello",
          bio: profile?.bio ?? "",
          about: profile?.about ?? "",
          processIntro: profile?.processIntro ?? "",
          contactIntro: profile?.contactIntro ?? "",

          theme: profile?.theme ?? "violet",

          experience: profile?.experience ?? "",
          projectCount: profile?.projectCount ?? "",
          happyClients: profile?.happyClients ?? "",

          whatsapp: profile?.whatsapp ?? "",
          phone: profile?.phone ?? "",
          email: profile?.email ?? "",
          location: profile?.location ?? "",
          website: profile?.website ?? "",
          linkedin: profile?.linkedin ?? "",
          github: profile?.github ?? "",
          twitter: profile?.twitter ?? "",

          profileImage: profile?.profileImage ?? "",
          profileImagePublicId: profile?.profileImagePublicId ?? "",

          projects: projects.map((p) => ({
            title: p?.title ?? "",
            description: p?.description ?? "",
            images: Array.isArray(p?.images)
              ? p.images.map((img) => ({
                  url: img?.url ?? "",
                  publicId: img?.publicId ?? "",
                }))
              : [],
          })),
        }));
      } catch (err) {
        console.error(err);
        if (!cancelled)
          setStatus((s) => ({ ...s, error: "Failed to load profile." }));
      } finally {
        if (!cancelled) setStatus((s) => ({ ...s, loading: false }));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [uid, userRef]);

  // Upload profile image
  const handleProfileImage = async (e) => {
    const file = e.target.files?.[0];
    if (!uid || !file) return;

    setStatus((s) => ({ ...s, error: "", success: "" }));
    setProfileUploadProgress(0);

    try {
      if (!isImage(file)) throw new Error("Not an image");

      const uploaded = await uploadToCloudinaryWithProgress({
        file,
        folder: `myweblo/profiles/${uid}`,
        onProgress: setProfileUploadProgress,
      });

      setForm((prev) => ({
        ...prev,
        profileImage: uploaded.url,
        profileImagePublicId: uploaded.publicId,
      }));
    } catch (err) {
      console.error("Profile upload error:", err);
      setStatus((s) => ({
        ...s,
        error: err.message || "Failed to upload profile image.",
      }));
    } finally {
      e.target.value = "";
    }
  };

  // Upload project images
  const handleProjectImages = async (e, index) => {
    const files = Array.from(e.target.files || []);
    if (!uid || files.length === 0) return;

    setStatus((s) => ({ ...s, error: "", success: "" }));
    setProjectUploadProgress((p) => ({ ...p, [index]: 0 }));

    try {
      const uploadedList = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!isImage(file)) continue;

        const base = Math.round((i / files.length) * 100);

        const uploaded = await uploadToCloudinaryWithProgress({
          file,
          folder: `myweblo/projects/${uid}/${index}`,
          onProgress: (pct) => {
            const overall = Math.min(
              100,
              Math.round(base + pct / files.length)
            );
            setProjectUploadProgress((prev) => ({ ...prev, [index]: overall }));
          },
        });

        uploadedList.push({ url: uploaded.url, publicId: uploaded.publicId });
      }

      setForm((prev) => {
        const projects = [...prev.projects];
        const current = projects[index] ?? EMPTY_PROJECT;
        const existingImages = Array.isArray(current.images)
          ? current.images
          : [];

        projects[index] = {
          ...current,
          images: [...existingImages, ...uploadedList],
        };

        return { ...prev, projects };
      });

      setProjectUploadProgress((prev) => ({ ...prev, [index]: 100 }));
    } catch (err) {
      console.error("Project upload error:", err);
      setStatus((s) => ({
        ...s,
        error: err.message || "Failed to upload project images.",
      }));
    } finally {
      e.target.value = "";
    }
  };

  const saveProfile = async () => {
    if (!uid || !userRef) return;

    setStatus((s) => ({ ...s, saving: true, error: "", success: "" }));

    try {
      const cleanedProjects = form.projects
        .map((p) => ({
          title: (p.title ?? "").trim(),
          description: (p.description ?? "").trim(),
          images: Array.isArray(p.images)
            ? p.images.filter((img) => img?.url)
            : [],
        }))
        .filter((p) => p.title || p.description || p.images.length > 0);

      await setDoc(
        userRef,
        {
          portfolio: {
            profile: {
              name: form.name.trim(),
              brand: form.brand.trim(),
              badge: form.badge.trim(),
              tagline: form.tagline.trim(),
              primaryCta: form.primaryCta.trim(),
              bio: form.bio.trim(),
              about: form.about.trim(),
              processIntro: form.processIntro.trim(),
              contactIntro: form.contactIntro.trim(),

              theme: form.theme,

              experience: String(form.experience ?? "").trim(),
              projectCount: String(form.projectCount ?? "").trim(),
              happyClients: String(form.happyClients ?? "").trim(),

              whatsapp: form.whatsapp.trim(),
              phone: form.phone.trim(),
              email: form.email.trim(),
              location: form.location.trim(),
              website: form.website.trim(),
              linkedin: form.linkedin.trim(),
              github: form.github.trim(),
              twitter: form.twitter.trim(),

              profileImage: form.profileImage,
              profileImagePublicId: form.profileImagePublicId,

              updatedAt: serverTimestamp(),
            },
            projects: cleanedProjects,
            // keep default template if not changed elsewhere
            template: "TemplateOne",
          },
        },
        { merge: true }
      );

      setForm((prev) => ({ ...prev, projects: cleanedProjects }));
      setStatus((s) => ({ ...s, success: "Profile saved successfully." }));
    } catch (err) {
      console.error("Save error:", err);
      setStatus((s) => ({ ...s, error: "Failed to save profile." }));
    } finally {
      setStatus((s) => ({ ...s, saving: false }));
    }
  };

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
        <div className="rounded-2xl bg-white px-6 py-5 shadow-sm border border-slate-100 text-center">
          <p className="text-sm text-slate-600">
            You must be logged in to edit your profile.
          </p>
        </div>
      </div>
    );
  }

  // Global loading UI
  if (status.loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50">
        <div className="bg-white rounded-3xl shadow-xl px-8 py-7 flex flex-col items-center w-full max-w-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-violet-600 text-white font-bold">
              P
            </div>
            <span className="text-base sm:text-lg font-semibold text-slate-900">
              PortfolioApp
            </span>
          </div>
          <div className="h-10 w-10 rounded-full border-4 border-violet-500 border-t-transparent animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-800">
            Loading your portfolio editor...
          </p>
          <p className="mt-1 text-xs text-slate-500 text-center">
            Fetching your profile details and projects.
          </p>
        </div>
      </div>
    );
  }

  const whatsappMissing = !form.whatsapp.trim();
  const waPreview = buildWaMeLink(form.whatsapp);

  const hasFeedback = status.error || status.success;

  return (
    <div className="min-h-[60vh] bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 py-6 sm:py-8 px-3 sm:px-4">
      <div className="mx-auto max-w-5xl space-y-6 sm:space-y-7">
        {/* Sticky header / actions */}
        <header className="sticky top-0 z-10 -mx-3 sm:mx-0 mb-1 sm:mb-0 bg-gradient-to-b from-slate-50/90 via-slate-50/95 to-transparent px-3 sm:px-0 pt-1 pb-3 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Portfolio editor
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Edit portfolio
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-md">
                Update your profile, contact details, and showcase projects in
                one place.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {status.saving && (
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Saving…
                </span>
              )}
              <button
                onClick={saveProfile}
                disabled={status.saving}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-violet-600 px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status.saving ? (
                  <>
                    <span className="h-4 w-4 rounded-full border-2 border-white/70 border-t-transparent animate-spin" />
                    Saving…
                  </>
                ) : (
                  <>
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Save changes
                  </>
                )}
              </button>
            </div>
          </div>

          {hasFeedback && (
            <div className="mt-3 space-y-2">
              {status.error && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs sm:text-sm text-rose-800">
                  <span className="mt-0.5">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 8v4m0 4h.01M4.93 19.07A10 10 0 1119.07 4.93 10 10 0 014.93 19.07z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{status.error}</span>
                </div>
              )}
              {status.success && (
                <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs sm:text-sm text-emerald-800">
                  <span className="mt-0.5">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{status.success}</span>
                </div>
              )}
            </div>
          )}
        </header>

        {/* Theme */}
        <SectionCard
          title="Theme"
          subtitle="Pick the highlight color for your portfolio template."
          icon={
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                d="M4 6h16v5H4zM4 13h7v5H4zM15 13h5v5h-5z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-full sm:w-64">
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Color theme
              </label>
              <select
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100"
                value={form.theme}
                onChange={(e) => setField("theme", e.target.value)}
              >
                {THEME_OPTIONS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {THEME_OPTIONS.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setField("theme", t.value)}
                  className={`flex items-center justify-center h-8 w-8 rounded-full border border-slate-200 shadow-sm ${t.swatch} ${
                    form.theme === t.value
                      ? "ring-2 ring-offset-2 ring-violet-300"
                      : ""
                  }`}
                  title={t.label}
                >
                  {form.theme === t.value && (
                    <svg
                      className="h-4 w-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* Profile */}
        <SectionCard
          title="Profile"
          subtitle="Tell visitors who you are and what you do."
          icon={
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 20c0-2.7614 3.134-4.5 8-4.5s8 1.7386 8 4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Name"
              value={form.name}
              onChange={(e) => setField("name", e.target.value)}
              placeholder="Your name"
              required
            />
            <Input
              label="Brand (optional)"
              value={form.brand}
              onChange={(e) => setField("brand", e.target.value)}
              placeholder="Brand or studio name"
            />
            <Input
              label="Badge (optional)"
              value={form.badge}
              onChange={(e) => setField("badge", e.target.value)}
              placeholder="e.g. Freelance UX/UI Designer"
            />
            <Input
              label="Primary button text"
              value={form.primaryCta}
              onChange={(e) => setField("primaryCta", e.target.value)}
              placeholder="e.g. Say Hello"
            />
          </div>

          <div className="mt-4">
            <Input
              label="Tagline (optional)"
              value={form.tagline}
              onChange={(e) => setField("tagline", e.target.value)}
              placeholder="Short one-line pitch"
            />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <TextArea
              label="Short bio"
              value={form.bio}
              onChange={(e) => setField("bio", e.target.value)}
              placeholder="Summarize who you are and what you do."
            />
            <TextArea
              label="About (optional)"
              value={form.about}
              onChange={(e) => setField("about", e.target.value)}
              placeholder="Share more background, story or approach."
            />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <TextArea
              label="Process intro (optional)"
              value={form.processIntro}
              onChange={(e) => setField("processIntro", e.target.value)}
              placeholder="Explain how you work with clients."
            />
            <TextArea
              label="Contact intro (optional)"
              value={form.contactIntro}
              onChange={(e) => setField("contactIntro", e.target.value)}
              placeholder="Set expectations for how to reach you."
            />
          </div>

          {/* Profile image */}
          <div className="mt-5 space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Profile image
            </label>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="flex items-center gap-3">
                {form.profileImage ? (
                  <img
                    src={form.profileImage}
                    alt="Profile"
                    className="h-20 w-20 rounded-full object-cover border border-slate-200 shadow-sm"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-slate-300 bg-slate-50 text-slate-400 text-xs">
                    No photo
                  </div>
                )}

                <div className="space-y-2">
                  <label className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleProfileImage}
                    />
                    <svg
                      className="mr-2 h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M4 16l4.5-6 4 5 3-4 4.5 6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 5h20"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Upload photo
                  </label>
                  <p className="text-[11px] text-slate-500 max-w-xs">
                    Use a clear, square image. JPG or PNG recommended.
                  </p>
                </div>
              </div>

              {profileUploadProgress > 0 &&
                profileUploadProgress < 100 && (
                  <div className="w-full sm:max-w-xs">
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-2 bg-violet-500 transition-all"
                        style={{ width: `${profileUploadProgress}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600">
                      Uploading… {profileUploadProgress}%
                    </p>
                  </div>
                )}
            </div>
          </div>
        </SectionCard>

        {/* Stats */}
        <SectionCard
          title="Highlights"
          subtitle="Show quick stats that build trust at a glance."
          icon={
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                d="M4 14l4-4 4 4 4-4 4 4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        >
          <div className="grid gap-4 md:grid-cols-3">
            <Input
              label="Experience"
              value={form.experience}
              onChange={(e) => setField("experience", e.target.value)}
              placeholder="e.g. 5+ yrs"
              helper="Text allowed (e.g. 5 yrs, 10+ yrs)."
            />
            <Input
              label="Projects completed"
              value={form.projectCount}
              onChange={(e) => setField("projectCount", e.target.value)}
              placeholder="e.g. 20+"
            />
            <Input
              label="Happy clients"
              value={form.happyClients}
              onChange={(e) => setField("happyClients", e.target.value)}
              placeholder="e.g. 58"
            />
          </div>
        </SectionCard>

        {/* Contact */}
        <SectionCard
          title="Contact details"
          subtitle="Make it easy for people to reach you on the channels that matter."
          icon={
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                d="M3 5h18v14H3z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 7l9 6 9-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        >
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs sm:text-sm text-amber-900 mb-4">
            <div className="font-semibold text-xs sm:text-sm">
              WhatsApp number is highly recommended
            </div>
            <div className="mt-1">
              It powers the main “Say Hello” button and links directly to{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5 text-[11px]">
                wa.me/&lt;number&gt;
              </code>
              .
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="WhatsApp number"
              value={form.whatsapp}
              onChange={(e) => setField("whatsapp", e.target.value)}
              placeholder="e.g. +2348012345678"
              helper="Include country code. Example: +2348012345678"
            />
            <Input
              label="Phone"
              value={form.phone}
              onChange={(e) => setField("phone", e.target.value)}
              placeholder="Phone number"
            />
            <Input
              label="Email"
              value={form.email}
              onChange={(e) => setField("email", e.target.value)}
              placeholder="you@email.com"
              type="email"
            />
            <Input
              label="Location"
              value={form.location}
              onChange={(e) => setField("location", e.target.value)}
              placeholder="City, Country"
            />
            <Input
              label="Website"
              value={form.website}
              onChange={(e) => setField("website", e.target.value)}
              placeholder="example.com or https://example.com"
            />
            <Input
              label="LinkedIn"
              value={form.linkedin}
              onChange={(e) => setField("linkedin", e.target.value)}
              placeholder="https://linkedin.com/in/..."
            />
            <Input
              label="GitHub"
              value={form.github}
              onChange={(e) => setField("github", e.target.value)}
              placeholder="https://github.com/..."
            />
            <Input
              label="X / Twitter"
              value={form.twitter}
              onChange={(e) => setField("twitter", e.target.value)}
              placeholder="https://x.com/..."
            />
          </div>

          <div className="mt-4">
            {whatsappMissing ? (
              <p className="text-[11px] sm:text-xs text-amber-700">
                WhatsApp is empty — the primary “Say Hello” button will not
                open WhatsApp until you add a number.
              </p>
            ) : (
              <p className="text-[11px] sm:text-xs text-slate-600">
                WhatsApp link preview:{" "}
                <a
                  className="font-medium text-violet-600 underline underline-offset-2"
                  href={waPreview}
                  target="_blank"
                  rel="noreferrer"
                >
                  {waPreview}
                </a>
              </p>
            )}
          </div>
        </SectionCard>

        {/* Projects */}
        <SectionCard
          title="Projects"
          subtitle="Showcase your best work with images and short descriptions."
          icon={
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                d="M4 6h16v12H4z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 14l4-4 3 3 4-4 5 5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <p className="text-xs sm:text-sm text-slate-600">
              Start with 2–4 strong projects. You can always add more later.
            </p>
            <button
              type="button"
              onClick={addProject}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-500 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-emerald-600"
            >
              <span className="text-base leading-none">＋</span>
              Add project
            </button>
          </div>

          {form.projects.length === 0 && (
            <p className="text-xs sm:text-sm text-slate-500">
              No projects yet. Click “Add project” to get started.
            </p>
          )}

          <div className="space-y-4">
            {form.projects.map((p, i) => {
              const pct = projectUploadProgress[i] ?? 0;

              return (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-4 sm:px-5 sm:py-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[11px] text-white">
                        {i + 1}
                      </span>
                      Project
                    </div>
                    <button
                      type="button"
                      onClick={() => removeProject(i)}
                      className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-rose-600 border border-rose-100 hover:bg-rose-50"
                    >
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M6 6l12 12M6 18L18 6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Remove
                    </button>
                  </div>

                  <Input
                    label="Project title"
                    value={p.title}
                    onChange={(e) =>
                      setProjectField(i, "title", e.target.value)
                    }
                    placeholder="e.g. E‑commerce app redesign"
                  />

                  <TextArea
                    label="Project description"
                    value={p.description}
                    onChange={(e) =>
                      setProjectField(i, "description", e.target.value)
                    }
                    placeholder="What was the project about, and what impact did it have?"
                  />

                  {/* Images upload */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                      Images
                    </label>
                    <label className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-700 shadow-sm hover:bg-slate-50 cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="sr-only"
                        onChange={(e) => handleProjectImages(e, i)}
                      />
                      <svg
                        className="mr-1.5 h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M4 6h16v12H4z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M4 14l4-4 3 3 4-4 5 5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Upload images
                    </label>

                    {pct > 0 && pct < 100 && (
                      <div className="w-full sm:max-w-xs">
                        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-2 bg-violet-500 transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p className="mt-1 text-[11px] text-slate-600">
                          Uploading… {pct}%
                        </p>
                      </div>
                    )}
                  </div>

                  {Array.isArray(p.images) && p.images.length > 0 && (
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {p.images.map((img, imgIndex) => (
                        <div
                          key={imgIndex}
                          className="relative group rounded-lg overflow-hidden border border-slate-200 bg-white"
                        >
                          <img
                            src={img.url}
                            alt={`${
                              p.title || `Project ${i + 1}`
                            } image ${imgIndex + 1}`}
                            className="h-24 w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeProjectImage(i, imgIndex)}
                            className="absolute top-1 right-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-rose-600 border border-rose-100 shadow-sm opacity-100 group-hover:opacity-100"
                            title="Remove from project"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </SectionCard>

        {/* Bottom save helper on mobile */}
        <div className="sm:hidden sticky bottom-3 z-20">
          <div className="mx-auto max-w-5xl flex justify-center">
            <button
              onClick={saveProfile}
              disabled={status.saving}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-2 text-xs font-semibold text-white shadow-lg shadow-slate-900/30 hover:bg-black focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:opacity-60"
            >
              {status.saving ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-white/70 border-t-transparent animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M5 13l4 4L19 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Save changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}