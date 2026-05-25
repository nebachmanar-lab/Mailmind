"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";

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
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Card */}
      <div className="glass-card glow w-full max-w-md rounded-2xl p-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 mb-4">
            <span className="text-2xl">✉️</span>
          </div>

          <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-300 to-indigo-300 bg-clip-text text-transparent">
            MailMind
          </h1>

          <p
            className="text-sm mt-1"
            style={{ color: "#64748b" }}
          >
            {isRegister ? "Create your account" : "Welcome back"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label
              className="text-xs uppercase tracking-wider mb-2 block"
              style={{ color: "#64748b" }}
            >
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-all"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#e2e8f0",
              }}
            />
          </div>

          {/* Password */}
          <div>
            <label
              className="text-xs uppercase tracking-wider mb-2 block"
              style={{ color: "#64748b" }}
            >
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-all"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#e2e8f0",
              }}
            />
          </div>

          {/* Error */}
          {error && (
            <div
              style={{
                padding: "12px 16px",
                borderRadius: "12px",
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.2)",
                color: "#f87171",
                fontSize: "14px",
              }}
            >
              {error}
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-medium text-sm transition-all duration-200 mt-2"
            style={{
              background: "linear-gradient(to right, #7c3aed, #4f46e5)",
              color: "white",
              opacity: loading ? 0.5 : 1,
            }}
          >
            {loading
              ? "Please wait..."
              : isRegister
              ? "Create account"
              : "Sign in"}
          </button>
        </form>

        {/* Toggle */}
        <p
          className="text-center text-sm mt-6"
          style={{ color: "#64748b" }}
        >
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}{" "}

          <button
            onClick={() => setIsRegister(!isRegister)}
            className="transition-colors"
            style={{ color: "#a78bfa" }}
          >
            {isRegister ? "Sign in" : "Register"}
          </button>
        </p>
      </div>
    </div>
  );
}