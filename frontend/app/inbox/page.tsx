"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { emailsApi } from "@/lib/api";
import { Email } from "@/lib/types";
import { AddEmailModal } from "@/components/AddEmailModal";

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
    <div style={{ minHeight: "100vh", background: "#0d0f1a", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{ padding: "16px 24px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "20px" }}>✉️</span>
          <span style={{ fontWeight: 600, background: "linear-gradient(to right, #c4b5fd, #818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            MailMind
          </span>
          <span style={{ fontSize: "12px", padding: "2px 8px", borderRadius: "999px", background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", color: "#a78bfa" }}>
            {emails.length} emails
          </span>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => setShowModal(true)}
            style={{ padding: "6px 14px", borderRadius: "8px", background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", color: "#a78bfa", fontSize: "13px", cursor: "pointer" }}
          >
            + Add Email
          </button>
          <button
            onClick={() => { localStorage.removeItem("token"); router.push("/login"); }}
            style={{ padding: "6px 14px", borderRadius: "8px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#64748b", fontSize: "13px", cursor: "pointer" }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "24px 16px" }}>
        {loading ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#64748b" }}>
            Loading emails...
          </div>
        ) : emails.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#64748b" }}>
            <div style={{ fontSize: "40px", marginBottom: "16px" }}>📭</div>
            <p style={{ fontSize: "16px" }}>No emails yet</p>
            <button
              onClick={() => setShowModal(true)}
              style={{ marginTop: "16px", padding: "8px 20px", borderRadius: "10px", background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", color: "#a78bfa", cursor: "pointer" }}
            >
              Add your first email
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {emails.map((email) => (
              <div
                key={email.id}
                onClick={() => router.push(`/inbox/${email.id}`)}
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.03)",
                  border: email.is_read ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(139,92,246,0.3)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
              >
                {/* Avatar */}
                <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(79,70,229,0.3))", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 600, color: "#c4b5fd", fontSize: "14px" }}>
                  {email.sender.charAt(0).toUpperCase()}
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px" }}>
                    <span style={{ fontSize: "13px", fontWeight: 500, color: "#e2e8f0" }}>{email.sender}</span>
                    {email.category && (
                      <span style={{ fontSize: "11px", padding: "1px 8px", borderRadius: "999px", background: "rgba(139,92,246,0.1)", color: "#a78bfa" }}>
                        {email.category}
                      </span>
                    )}
                    {email.ai_processed && <span style={{ fontSize: "11px", color: "#a78bfa" }}>✦</span>}
                  </div>
                  <p style={{ fontSize: "14px", fontWeight: email.is_read ? 400 : 600, color: email.is_read ? "#94a3b8" : "#e2e8f0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {email.subject}
                  </p>
                  <p style={{ fontSize: "12px", color: "#64748b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginTop: "2px" }}>
                    {email.summary || email.body.substring(0, 80)}
                  </p>
                </div>

                {/* Right */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px", flexShrink: 0 }}>
                  {email.priority_score !== null && (
                    <span style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "999px", background: email.priority_score >= 0.7 ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.05)", color: email.priority_score >= 0.7 ? "#f87171" : "#94a3b8", border: `1px solid ${email.priority_score >= 0.7 ? "rgba(239,68,68,0.2)" : "rgba(255,255,255,0.08)"}` }}>
                      {email.priority_score >= 0.7 ? "Urgent" : email.priority_score >= 0.4 ? "Medium" : "Low"}
                    </span>
                  )}
                  <span style={{ fontSize: "11px", color: "#64748b" }}>
                    {new Date(email.received_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <AddEmailModal
          onClose={() => setShowModal(false)}
          onAdded={() => { setShowModal(false); fetchEmails(); }}
        />
      )}
    </div>
  );
}