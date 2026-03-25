import { useEffect, useState } from "react";
import { getHistory } from "../api/diagnose";

const SEV_COLOR = {
  HIGH: "#dc2626", MEDIUM: "#d97706",
  LOW: "#16a34a", NONE: "#16a34a"
};

const formatIST = (utcTime) => {
  const date = new Date(utcTime);
  return date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: true
  });
};

export default function Historypage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHistory()
      .then(setHistory)
      .catch(() => setHistory([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 24px" }}>

      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "4px 14px", borderRadius: 20,
          background: "rgba(10,46,26,0.06)",
          border: "1px solid rgba(10,46,26,0.12)",
          marginBottom: 14
        }}>
          <span style={{ fontSize: 10, color: "#0a2e1a", fontWeight: 700, letterSpacing: "1.5px" }}>
            SQLITE DATABASE · AUTO SAVED
          </span>
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 40, fontWeight: 900,
          color: "#0a2e1a", marginBottom: 8
        }}>Diagnosis History</h1>
        <p style={{ color: "#6b7c6e", fontSize: 15 }}>
          All past diagnoses saved automatically to database
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: 64 }}>
          <div style={{
            width: 48, height: 48, borderRadius: "50%",
            border: "3px solid #e2ece4",
            borderTop: "3px solid #c8a84b",
            animation: "spin 1s linear infinite",
            margin: "0 auto 16px"
          }} />
          <p style={{ color: "#6b7c6e" }}>Loading records...</p>
        </div>
      ) : history.length === 0 ? (
        <div style={{
          background: "#fff", borderRadius: 24,
          padding: 64, textAlign: "center",
          boxShadow: "0 4px 16px rgba(10,46,26,0.06)",
          border: "1px solid #e2ece4"
        }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🌿</div>
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            color: "#0a2e1a", marginBottom: 8
          }}>No Diagnoses Yet</h3>
          <p style={{ color: "#6b7c6e", fontSize: 14 }}>
            Upload a leaf photo to start diagnosing
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {history.map((h, i) => {
            const color = SEV_COLOR[h.severity] || "#6b7c6e";
            const isHealthy = h.is_healthy === "true";
            return (
              <div key={h.id} style={{
                background: "#fff", borderRadius: 16,
                padding: "20px 24px",
                boxShadow: "0 2px 12px rgba(10,46,26,0.06)",
                border: "1px solid #e2ece4",
                display: "flex", justifyContent: "space-between",
                alignItems: "center",
                animation: `fadeUp ${0.3 + i * 0.05}s ease`
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: `${color}12`,
                    border: `1px solid ${color}25`,
                    display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 20
                  }}>
                    {isHealthy ? "✅" : "⚠️"}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#0a2e1a", marginBottom: 3 }}>
                      {h.disease}
                    </div>
                    <div style={{ fontSize: 12, color: "#6b7c6e" }}>
                      🌱 {h.crop} ·
                      <span style={{ color, fontWeight: 600 }}> {h.severity} </span>·
                      {h.confidence}% confidence
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{
                    fontSize: 22, fontWeight: 900,
                    fontFamily: "'Playfair Display', serif", color
                  }}>{h.confidence}%</div>
                  <div style={{ fontSize: 11, color: "#9ca3af" }}>
                    {formatIST(h.created_at)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
