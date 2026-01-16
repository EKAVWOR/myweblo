// src/pages/Login.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login, resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [resetMessage, setResetMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResetMessage("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setResetMessage("");

    if (!email) {
      setError(
        "Please enter your email above before resetting your password."
      );
      return;
    }

    try {
      setResetLoading(true);
      await resetPassword(email);
      setResetMessage(
        "If an account exists for that email, a reset link has been sent."
      );
    } catch (err) {
      setError(err.message || "Failed to send password reset email.");
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 px-4">
      {/* Go back home button */}
      <button
        type="button"
        onClick={() => navigate("/")}
        className="absolute left-4 top-4 sm:left-6 sm:top-6 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm border border-slate-200 hover:bg-white"
      >
        <svg
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path
            d="M15 19l-7-7 7-7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Back to home</span>
      </button>

      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md rounded-3xl shadow-xl px-8 py-8 space-y-5"
      >
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-slate-900">Login</h2>
          <p className="text-sm text-slate-500">
            Welcome back. Enter your details to access your dashboard.
          </p>
        </div>

        {error && (
          <p className="text-rose-600 bg-rose-50 border border-rose-100 rounded-xl px-3 py-2 text-xs mb-2">
            {error}
          </p>
        )}
        {resetMessage && (
          <p className="text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-2 text-xs mb-2">
            {resetMessage}
          </p>
        )}

        <div className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>

        {/* Forgot password link */}
        <div className="flex justify-end mb-2">
          <button
            type="button"
            onClick={handleForgotPassword}
            disabled={resetLoading}
            className="text-xs text-indigo-600 hover:text-indigo-800 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {resetLoading ? "Sending reset link..." : "Forgot password?"}
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-full text-sm font-semibold shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading && (
            <span className="h-4 w-4 rounded-full border-2 border-white/70 border-t-transparent animate-spin" />
          )}
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}