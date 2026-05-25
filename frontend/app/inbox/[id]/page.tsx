"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { emailsApi } from "@/lib/api";
import { Email } from "@/lib/types";
import { ArrowLeft, Sparkles, RefreshCw, Send } from "lucide-react";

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
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
    </div>
  );

  if (!email) return null;

  const sentimentColor = email.sentiment === "positive" ? "text-green-400" : email.sentiment === "negative" ? "text-red-400" : "text-yellow-400";

  return (
    <div className="min-h-screen">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/6 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6 relative z-10">
        {/* Back */}
        <button
          onClick={() => router.push("/inbox")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 text-sm transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to inbox
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Email content — 3 cols */}
          <div className="lg:col-span-3">
            <div className="glass-card rounded-2xl p-6">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-500/30 to-indigo-500/30 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <span className="font-semibold text-violet-300">
                    {email.sender.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <h1 className="font-semibold text-lg leading-tight mb-1">
                    {email.subject}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {email.sender} · {new Date(email.received_at).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/5 mb-6" />

              <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground/80">
                {email.body}
              </p>
            </div>
          </div>

          {/* AI Panel — 2 cols */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass-card rounded-2xl p-5">
              {/* Panel header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="font-medium text-sm">AI Analysis</span>
                </div>
                <button
                  onClick={handleProcess}
                  disabled={processing}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary text-xs font-medium transition-all disabled:opacity-50"
                >
                  <RefreshCw className={`w-3 h-3 ${processing ? "animate-spin" : ""}`} />
                  {processing ? "Analyzing..." : email.ai_processed ? "Re-run" : "Run AI"}
                </button>
              </div>

              {!email.ai_processed && !processing ? (
                <div className="text-center py-8">
                  <Sparkles className="w-10 h-10 mx-auto mb-3 text-primary/20" />
                  <p className="text-sm text-muted-foreground">
                    Click Run AI to analyze this email
                  </p>
                </div>
              ) : processing ? (
                <div className="space-y-3 py-2">
                  {["Classifying...", "Summarizing...", "Scoring priority...", "Drafting reply..."].map((step) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      <span className="text-xs text-muted-foreground">{step}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white/3 rounded-xl p-3 text-center border border-white/5">
                      <p className="text-xs text-muted-foreground mb-1">Category</p>
                      <p className="text-xs font-medium capitalize">{email.category || "—"}</p>
                    </div>
                    <div className="bg-white/3 rounded-xl p-3 text-center border border-white/5">
                      <p className="text-xs text-muted-foreground mb-1">Priority</p>
                      <p className="text-xs font-medium">
                        {email.priority_score !== null ? `${Math.round(email.priority_score * 10)}/10` : "—"}
                      </p>
                    </div>
                    <div className="bg-white/3 rounded-xl p-3 text-center border border-white/5">
                      <p className="text-xs text-muted-foreground mb-1">Sentiment</p>
                      <p className={`text-xs font-medium capitalize ${sentimentColor}`}>
                        {email.sentiment || "—"}
                      </p>
                    </div>
                  </div>

                  {/* Summary */}
                  {email.summary && (
                    <div className="bg-white/3 rounded-xl p-4 border border-white/5">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Summary</p>
                      <p className="text-sm leading-relaxed">{email.summary}</p>
                    </div>
                  )}

                  {/* Draft reply */}
                  {draft && (
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                        AI Draft Reply
                      </p>
                      <textarea
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        rows={6}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-foreground resize-none focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                      />
                      <button className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-medium flex items-center justify-center gap-2 transition-all">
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