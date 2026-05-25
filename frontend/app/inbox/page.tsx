"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { emailsApi } from "@/lib/api";
import { Email } from "@/lib/types";
import { AddEmailModal } from "@/components/AddEmailModal";
import AmbientBackground from "@/components/AmbientBackground";
import { motion } from "framer-motion";

export default function InboxPage() {
  const router = useRouter();
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchEmails();
  }, []);

  async function fetchEmails() {
    try {
      const res = await emailsApi.list();
      setEmails(res.data);
    } catch (err) {
      console.error("Failed to fetch emails:", err);
      router.push("/login");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--obsidian)] text-[var(--ink)]">
      <AmbientBackground />

      {/* Header */}
      <header className="relative z-20 border-b border-white/10 bg-[#25344f]/35 backdrop-blur-xl">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✉️</span>
              <span className="text-gradient text-2xl font-semibold tracking-tight">
                MailMind
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--frost)] px-3 py-1 text-xs font-medium text-[var(--tan)]">
                {emails.length} emails
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowModal(true)}
                className="cta-glow inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#f7efe4,#d5b893)] px-5 py-2.5 text-xs font-medium text-[#25344f] transition-all hover:scale-105 active:scale-95"
              >
                + Add Email
              </button>
              <button
                onClick={() => { localStorage.removeItem("token"); router.push("/login"); }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs text-white/80 backdrop-blur-xl transition-all hover:bg-white/10 hover:text-white"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-white/40">
            <div className="w-8 h-8 border-2 border-[var(--tan)]/30 border-t-[var(--tan)] rounded-full animate-spin mb-4" />
            <p className="text-sm font-medium">Loading emails...</p>
          </div>
        ) : emails.length === 0 ? (
          <div className="glass-panel text-center py-20 px-6 rounded-[28px] max-w-xl mx-auto shadow-bloom border-white/10">
            <div className="text-5xl mb-6">📭</div>
            <h3 className="text-xl font-medium text-white mb-2">No emails yet</h3>
            <p className="text-sm text-white/60 max-w-sm mx-auto mb-8">
              Your inbox is clean. Start by adding your first email to see MailMind in action.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="cta-glow inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#f7efe4,#d5b893)] px-6 py-3 text-sm font-medium text-[#25344f] transition-all hover:scale-105"
            >
              Add your first email
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {emails.map((email, index) => (
              <motion.div
                key={email.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                whileHover={{ y: -3, scale: 1.008 }}
                onClick={() => router.push(`/inbox/${email.id}`)}
                className={`glass-panel interactive-shadow cursor-pointer p-5 sm:p-6 rounded-[24px] flex items-center gap-4 transition-all ${
                  email.is_read ? 'border-white/10 opacity-85' : 'border-[var(--tan)]/40 shadow-[0_0_15px_rgba(213,184,147,0.1)]'
                }`}
              >
                {/* Avatar */}
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#f7efe4]/10 to-[#d5b893]/15 border border-[var(--line)] flex items-center justify-center flex-shrink-0 font-semibold text-[var(--tan)] text-base shadow-[0_0_10px_rgba(213,184,147,0.1)]">
                  {email.sender.charAt(0).toUpperCase()}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-1">
                    <span className="text-sm font-medium text-white/90 truncate">{email.sender}</span>
                    {email.category && (
                      <span className="text-[10px] uppercase tracking-[0.16em] font-medium px-2.5 py-0.5 rounded-full border border-[var(--line)] bg-[var(--frost)] text-[var(--tan)]">
                        {email.category}
                      </span>
                    )}
                    {email.ai_processed && <span className="text-xs text-[var(--tan)] animate-pulse" title="AI Processed">✦</span>}
                  </div>
                  <h3 className={`text-sm sm:text-base ${email.is_read ? 'text-white/60 font-normal' : 'text-white font-medium'} truncate`}>
                    {email.subject}
                  </h3>
                  <p className="text-xs text-white/40 mt-1 truncate">
                    {email.summary || email.body.substring(0, 100)}
                  </p>
                </div>

                {/* Right */}
                <div className="flex flex-col items-end gap-2.5 flex-shrink-0">
                  {email.priority_score !== null && (
                    <span className={`text-[10px] uppercase tracking-[0.16em] font-medium px-2.5 py-1 rounded-full border ${
                      email.priority_score >= 0.7 
                        ? "bg-red-500/10 border-red-500/20 text-red-400" 
                        : email.priority_score >= 0.4 
                        ? "bg-[var(--frost)] border-[var(--line)] text-[var(--tan)]" 
                        : "bg-white/5 border-white/10 text-white/40"
                    }`}>
                      {email.priority_score >= 0.7 ? "Urgent" : email.priority_score >= 0.4 ? "Medium" : "Low"}
                    </span>
                  )}
                  <span className="text-[11px] text-white/30 font-medium">
                    {new Date(email.received_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <AddEmailModal
          onClose={() => setShowModal(false)}
          onAdded={() => { setShowModal(false); fetchEmails(); }}
        />
      )}
    </div>
  );
}