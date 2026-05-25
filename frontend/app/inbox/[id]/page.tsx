"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { emailsApi } from "@/lib/api";
import { Email } from "@/lib/types";
import { ArrowLeft, Sparkles, RefreshCw, Send } from "lucide-react";
import AmbientBackground from "@/components/AmbientBackground";

export default function EmailDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);

  const [email, setEmail] = useState<Email | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [draft, setDraft] = useState("");

  useEffect(() => { fetchEmail(); }, [id]);

  async function fetchEmail() {
    try {
      const res = await emailsApi.get(id);
      setEmail(res.data);
      setDraft(res.data.draft_reply || "");
      if (!res.data.is_read) await emailsApi.markRead(id);
    } catch {
      router.push("/inbox");
    } finally {
      setLoading(false);
    }
  }

  async function handleProcess() {
    setProcessing(true);
    try {
      const res = await emailsApi.process(id);
      setEmail(res.data);
      setDraft(res.data.draft_reply || "");
    } finally {
      setProcessing(false);
    }
  }

  if (loading) return (
    <div className="relative min-h-screen flex items-center justify-center bg-[var(--obsidian)] text-[var(--ink)]">
      <AmbientBackground />
      <div className="w-8 h-8 border-2 border-[var(--tan)]/30 border-t-[var(--tan)] rounded-full animate-spin relative z-10" />
    </div>
  );

  if (!email) return null;

  const sentimentColor = email.sentiment === "positive" ? "text-green-400" : email.sentiment === "negative" ? "text-red-400" : "text-yellow-400";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--obsidian)] text-[var(--ink)]">
      <AmbientBackground />

      <div className="max-w-5xl mx-auto px-4 py-8 relative z-10">
        {/* Back */}
        <button
          onClick={() => router.push("/inbox")}
          className="flex items-center gap-2 text-white/50 hover:text-white mb-6 text-sm transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to inbox
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Email content — 3 cols */}
          <div className="lg:col-span-3">
            <div className="glass-panel interactive-shadow rounded-[28px] p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#f7efe4]/10 to-[#d5b893]/15 border border-[var(--line)] flex items-center justify-center flex-shrink-0">
                  <span className="font-semibold text-[var(--tan)]">
                    {email.sender.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h1 className="font-medium text-xl leading-tight mb-2 text-white">
                    {email.subject}
                  </h1>
                  <p className="text-xs sm:text-sm text-white/40">
                    {email.sender} · {new Date(email.received_at).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/10 mb-6" />

              <p className="text-sm leading-relaxed whitespace-pre-wrap text-white/80">
                {email.body}
              </p>
            </div>
          </div>

          {/* AI Panel — 2 cols */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass-panel interactive-shadow rounded-[28px] p-6">
              {/* Panel header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-[var(--frost)] border border-[var(--line)] flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--tan)]" />
                  </div>
                  <span className="font-medium text-sm text-white">AI Analysis</span>
                </div>
                <button
                  onClick={handleProcess}
                  disabled={processing}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-all disabled:opacity-50"
                >
                  <RefreshCw className={`w-3 h-3 ${processing ? "animate-spin" : ""}`} />
                  {processing ? "Analyzing..." : email.ai_processed ? "Re-run" : "Run AI"}
                </button>
              </div>

              {!email.ai_processed && !processing ? (
                <div className="text-center py-8">
                  <Sparkles className="w-10 h-10 mx-auto mb-3 text-[var(--tan)]/20" />
                  <p className="text-sm text-white/50">
                    Click Run AI to analyze this email
                  </p>
                </div>
              ) : processing ? (
                <div className="space-y-3 py-2">
                  {["Classifying...", "Summarizing...", "Scoring priority...", "Drafting reply..."].map((step) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--tan)] animate-pulse" />
                      <span className="text-xs text-white/60">{step}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white/5 rounded-xl p-3 text-center border border-white/10">
                      <p className="text-xs text-white/40 mb-1">Category</p>
                      <p className="text-xs font-semibold capitalize text-white">{email.category || "—"}</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 text-center border border-white/10">
                      <p className="text-xs text-white/40 mb-1">Priority</p>
                      <p className="text-xs font-semibold text-white">
                        {email.priority_score !== null ? `${Math.round(email.priority_score * 10)}/10` : "—"}
                      </p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 text-center border border-white/10">
                      <p className="text-xs text-white/40 mb-1">Sentiment</p>
                      <p className={`text-xs font-semibold capitalize ${sentimentColor}`}>
                        {email.sentiment || "—"}
                      </p>
                    </div>
                  </div>

                  {/* Summary */}
                  {email.summary && (
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mb-2 font-medium">Summary</p>
                      <p className="text-xs sm:text-sm leading-relaxed text-white/80">{email.summary}</p>
                    </div>
                  )}

                  {/* Draft reply */}
                  {draft && (
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mb-2 font-medium">
                        AI Draft Reply
                      </p>
                      <textarea
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        rows={6}
                        className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white resize-none focus:outline-none focus:border-[var(--tan)] transition-all"
                      />
                      <button className="cta-glow w-full mt-3 py-3 rounded-full bg-[linear-gradient(135deg,#f7efe4,#d5b893)] text-[#25344f] text-sm font-medium flex items-center justify-center gap-2 transition-all hover:scale-[1.015]">
                        <Send className="w-3.5 h-3.5" />
                        Send Reply
                      </button>
                    </div>
                  )}
                </div>
              )}         
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}