// src/pages/Dashboard.jsx
import { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { beautifulAlert } from "../utils/beautifulAlert";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const displayName = user?.name || user?.username || "there";
  const initials =
    (user?.username || user?.name || "GU")
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const navItemBase =
    "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors";

  const handleLogout = async () => {
    try {
      const result = await beautifulAlert({
        title: "Log out?",
        text: "You’ll be signed out of your dashboard.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, log me out",
        cancelButtonText: "Cancel",
      });

      if (result?.isConfirmed || result === true) {
        await logout();
        navigate("/login");
      }
    } catch (err) {
      console.error("Logout error:", err);
      beautifulAlert({
        title: "Error",
        text: "Could not log you out. Please try again.",
        icon: "error",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-yellow-50 to-yellow-100 px-4 py-6">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main card container */}
      <div className="relative mx-auto max-w-6xl bg-white rounded-3xl shadow-2xl flex overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`
            absolute inset-y-0 left-0 z-40 w-64 bg-white md:bg-transparent
            border-r border-gray-100 md:border-0
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            md:static md:translate-x-0 md:flex md:flex-col
          `}
        >
          <div className="flex h-full flex-col p-6 space-y-6">
            {/* Logo / Brand */}
            <Link to="/" className="flex items-center gap-3 mb-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-600 text-white font-bold">
                P
              </div>
              <span className="text-lg font-semibold text-gray-900">
                PortfolioApp
              </span>
            </Link>

            {/* Primary CTA */}
            <Link
              to="choose-template"
              className="w-full rounded-2xl bg-indigo-50 hover:bg-indigo-100 px-4 py-3 transition-colors flex items-center justify-between"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-500">
                  Create
                </p>
                <p className="text-sm font-semibold text-indigo-900">
                  New Portfolio
                </p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white text-xl leading-none">
                +
              </span>
            </Link>

            {/* Navigation */}
            <nav className="space-y-1 text-sm font-medium text-gray-600">
              <NavLink
                to="choose-template"
                className={({ isActive }) =>
                  `${navItemBase} ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "hover:bg-gray-50 text-gray-600"
                  }`
                }
              >
                {/* Template icon */}
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  viewBox="0 0 24 24"
                >
                  <rect
                    x="3"
                    y="4"
                    width="18"
                    height="6"
                    rx="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="3"
                    y="14"
                    width="10"
                    height="6"
                    rx="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17 14h4v6h-4z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Choose Template</span>
              </NavLink>

              <NavLink
                to="profile"
                className={({ isActive }) =>
                  `${navItemBase} ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "hover:bg-gray-50 text-gray-600"
                  }`
                }
              >
                {/* Profile icon */}
                <svg
                  className="h-5 w-5"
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
                <span>Edit Profile</span>
              </NavLink>

              {/* View Portfolio + Live Preview in menu */}
              {user?.username && (
                <>
                  <Link
                    to={`/${user.username}`}
                    className={`${navItemBase} hover:bg-gray-50 text-indigo-600`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {/* Eye icon */}
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>View Portfolio</span>
                  </Link>

                  <Link
                    to={`/${user.username}`}
                    className={`${navItemBase} bg-green-50 text-green-700 hover:bg-green-100`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {/* Play icon */}
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M8 5v14l11-7L8 5z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Live Preview</span>
                  </Link>
                </>
              )}
            </nav>

            {/* Upgrade card */}
            <div className="mt-auto hidden md:block">
              <div className="rounded-2xl bg-indigo-50 px-4 py-4 text-xs text-gray-600">
                <p className="mb-1 text-sm font-semibold text-indigo-900">
                  Upgrade to Pro
                </p>
                <p className="mb-3 text-[11px] text-gray-600">
                  Unlock advanced themes, analytics, and custom domains for
                  your portfolio.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    beautifulAlert({
                      title: "Upgrade coming soon",
                      text: "Pro features will be available soon. Stay tuned!",
                      icon: "info",
                    })
                  }
                  className="w-full rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  Upgrade
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col">
          {/* Top bar */}
          <header className="flex items-center justify-between px-5 sm:px-8 pt-5 pb-4 border-b border-gray-50">
            <div className="flex items-center gap-4">
              {/* Mobile menu button */}
              <button
                onClick={() => setSidebarOpen((o) => !o)}
                className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-gray-700 hover:bg-gray-100 focus:outline-none"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                  Dashboard
                </p>
                <p className="text-sm text-gray-500">{formattedDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              {/* Icons */}
              <button className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 text-gray-500 hover:bg-gray-50">
                {/* Mail icon */}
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
                    d="M4 7l8 5 8-5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 text-gray-500 hover:bg-gray-50">
                {/* Bell icon */}
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 21h4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* User badge + Logout */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-full bg-gray-50 px-2 py-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                    {initials}
                  </div>
                  <span className="hidden sm:inline text-sm font-medium text-gray-800">
                    {displayName}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="hidden sm:inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.7}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M16 17l5-5-5-5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 12H9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 19H6a2 2 0 01-2-2V7a2 2 0 012-2h6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Logout</span>
                </button>

                {/* Mobile logout icon-only */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 text-gray-500 hover:bg-gray-50"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M16 17l5-5-5-5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 12H9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 19H6a2 2 0 01-2-2V7a2 2 0 012-2h6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </header>

          {/* Welcome hero */}
          <section className="px-5 sm:px-8 pt-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 rounded-2xl bg-indigo-50 px-5 sm:px-8 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
                  Welcome back
                </p>
                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  Hi, {displayName}.
                </h2>
                <p className="mt-2 text-sm text-gray-700 max-w-md">
                  Ready to craft a standout portfolio? Choose a template, refine
                  your profile, and share your work with the world.
                </p>
              </div>
              <div className="hidden md:flex items-center justify-center">
                <div className="relative">
                  <div className="h-28 w-40 rounded-3xl bg-gradient-to-tr from-indigo-400 via-purple-400 to-pink-400 opacity-80" />
                  <div className="absolute -bottom-2 -right-4 h-16 w-16 rounded-2xl bg-white shadow-lg flex items-center justify-center">
                    <svg
                      className="h-8 w-8 text-indigo-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M4 7h16M4 12h10M4 17h6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Overview stats */}
          <section className="px-5 sm:px-8 mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">
              Overview
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              <div className="rounded-2xl bg-yellow-100 px-4 py-4">
                <p className="text-[11px] font-semibold uppercase text-yellow-700">
                  Completion
                </p>
                <p className="mt-2 text-2xl font-bold text-yellow-900">83%</p>
                <p className="mt-1 text-xs text-yellow-800/80">
                  Profile fields filled
                </p>
              </div>
              <div className="rounded-2xl bg-indigo-100 px-4 py-4">
                <p className="text-[11px] font-semibold uppercase text-indigo-700">
                  Templates
                </p>
                <p className="mt-2 text-2xl font-bold text-indigo-900">3</p>
                <p className="mt-1 text-xs text-indigo-800/80">
                  Saved variations
                </p>
              </div>
              <div className="rounded-2xl bg-pink-100 px-4 py-4">
                <p className="text-[11px] font-semibold uppercase text-pink-700">
                  Unique views
                </p>
                <p className="mt-2 text-2xl font-bold text-pink-900">91</p>
                <p className="mt-1 text-xs text-pink-800/80">
                  Last 30 days (demo)
                </p>
              </div>
              <div className="rounded-2xl bg-purple-100 px-4 py-4">
                <p className="text-[11px] font-semibold uppercase text-purple-700">
                  Total views
                </p>
                <p className="mt-2 text-2xl font-bold text-purple-900">126</p>
                <p className="mt-1 text-xs text-purple-800/80">
                  Cumulative (demo)
                </p>
              </div>
            </div>
          </section>

          {/* Workspace / nested routes */}
          <section className="px-5 sm:px-8 mt-8 mb-8 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">
                Workspace
              </h3>
              {user?.username && (
                <Link
                  to={`/${user.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-xs font-semibold text-white hover:bg-black"
                >
                  <span>Open live portfolio</span>
                  <svg
                    className="h-3 w-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M7 17L17 7M10 7h7v7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              )}
            </div>

            <div className="flex-1 rounded-2xl border border-dashed border-gray-200 bg-gray-50/70 p-4 sm:p-6">
              <Outlet />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}