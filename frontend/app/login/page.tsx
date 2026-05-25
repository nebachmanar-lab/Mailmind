"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";
import AmbientBackground from "@/components/AmbientBackground";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [isRegister, setIsRegister] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (isRegister) {
        // Register user
        await authApi.register(email, password);

        // Auto login after register
        const res = await authApi.login(email, password);

        localStorage.setItem("token", res.data.access_token);
      } else {
        // Login user
        const res = await authApi.login(email, password);

        localStorage.setItem("token", res.data.access_token);
      }

      // Redirect after success
      router.push("/inbox");

    } catch (err: any) {
      const msg = err?.response?.data?.detail;

      if (typeof msg === "string") {
        setError(msg);

      } else if (Array.isArray(msg)) {
        setError(msg[0]?.msg || "Validation error");

      } else {
        setError("Something went wrong");
      }

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-[var(--obsidian)] text-[var(--ink)]">
      <AmbientBackground />

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-[var(--tan)]/5 blur-3xl" />
        <div className="absolute -bottom-32 left-20 w-80 h-80 rounded-full bg-[var(--coffee)]/5 blur-3xl" />
      </div>

      {/* Main Card Container */}
      <div className="relative z-10 w-full max-w-md">
        {/* Outer glow effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--tan)]/10 to-[var(--coffee)]/5 blur-2xl" />
        
        {/* Main Card */}
        <div className="relative glass-panel rounded-3xl p-10 shadow-bloom interactive-shadow border border-[var(--line)]/50">
          
          {/* Accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--tan)]/50 to-transparent rounded-t-3xl" />
          
          {/* Header */}
          <div className="text-center mb-10">
            {/* Icon Container with subtle animation */}
            <div className="inline-flex items-center justify-center mb-6">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--tan)]/20 to-[var(--coffee)]/10 border border-[var(--line)]/50" />
                <div className="absolute inset-0 rounded-2xl bg-[var(--frost)] flex items-center justify-center">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 7.2C3 5.08 4.68 3.4 6.8 3.4H17.2C19.32 3.4 21 5.08 21 7.2V16.8C21 18.92 19.32 20.6 17.2 20.6H6.8C4.68 20.6 3 18.92 3 16.8V7.2Z" stroke="#d5b893" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3.5 7.5L12 13L20.5 7.5" stroke="#d5b893" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl font-bold text-gradient mb-3">
              MailMind
            </h1>

            {/* Subtitle */}
            <p className="text-sm text-[var(--muted)] font-medium tracking-wide">
              {isRegister ? "Join thousands organizing their inbox" : "Reclaim your inbox intelligence"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div className="group">
              <label className="eyebrow mb-3 block text-xs font-medium text-[var(--tan)]">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3.5 rounded-xl text-sm focus:outline-none transition-all duration-300 bg-[var(--frost)] border border-[var(--line)] text-[var(--ink)] placeholder-[var(--muted)] focus:border-[var(--tan)]/50 focus:bg-[var(--frost)]/80 focus:ring-1 focus:ring-[var(--tan)]/20"
              />
            </div>

            {/* Password */}
            <div className="group">
              <label className="eyebrow mb-3 block text-xs font-medium text-[var(--tan)]">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3.5 rounded-xl text-sm focus:outline-none transition-all duration-300 bg-[var(--frost)] border border-[var(--line)] text-[var(--ink)] placeholder-[var(--muted)] focus:border-[var(--tan)]/50 focus:bg-[var(--frost)]/80 focus:ring-1 focus:ring-[var(--tan)]/20"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="p-4 rounded-xl text-sm bg-[var(--caput-mortuum)]/15 border border-[var(--caput-mortuum)]/40 text-[#fca5a5] font-medium flex items-start gap-3">
                <span className="mt-0.5">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 mt-6 bg-gradient-to-r from-[var(--tan)] via-[#e5c89e] to-[var(--coffee)] text-[var(--obsidian)] hover:shadow-lg hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cta-glow relative overflow-hidden group"
            >
              <span className="relative z-10">
                {loading
                  ? "Signing in..."
                  : isRegister
                  ? "Create account"
                  : "Sign in"}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--coffee)] to-[var(--tan)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[var(--line)] to-transparent" />
          </div>

          {/* Toggle */}
          <p className="text-center text-sm text-[var(--muted)]">
            {isRegister
              ? "Already have an account? "
              : "Don't have an account? "} 
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="transition-colors duration-300 font-semibold text-[var(--tan)] hover:text-[var(--ink)] hover:underline underline-offset-2"
            >
              {isRegister ? "Sign in" : "Register"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}