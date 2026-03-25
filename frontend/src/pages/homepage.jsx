import { useNavigate } from "react-router-dom";

const FEATURES = [
  {
    icon: "🔬", title: "AI Crop Diagnosis",
    desc: "MobileNetV2 CNN identifies 38 plant diseases from a single leaf photo in under 30 seconds.",
    stat: "38 Diseases", statSub: "95% Accuracy",
    color: "#16a34a", bg: "linear-gradient(135deg, #0a2e1a, #166534)",
    path: "/diagnosis"
  },
  {
    icon: "🎤", title: "Voice Scheme Search",
    desc: "NLP-powered government scheme finder in Telugu, Hindi, Kannada and English.",
    stat: "6 Schemes", statSub: "4 Languages",
    color: "#c8a84b", bg: "linear-gradient(135deg, #3d2800, #c8a84b)",
    path: "/schemes"
  },
  {
    icon: "🆘", title: "Emergency GPS Alert",
    desc: "One-tap GPS location sharing to emergency responders. Real coordinates instantly.",
    stat: "1-Tap SOS", statSub: "Real GPS",
    color: "#ef4444", bg: "linear-gradient(135deg, #450a0a, #dc2626)",
    path: "/emergency"
  },
];

const STATS = [
  { value: "87K+", label: "Training Images" },
  { value: "38", label: "Disease Classes" },
  { value: "95%", label: "Accuracy" },
  { value: "4", label: "Languages" },
];

export default function Homepage() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh" }}>

      {/* Hero */}
      <div style={{
        background: "linear-gradient(160deg, #071a0e 0%, #0a2e1a 40%, #0f4c2a 100%)",
        padding: "100px 32px 120px", position: "relative", overflow: "hidden"
      }}>
        {/* Dot pattern */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "radial-gradient(circle, #c8a84b 1px, transparent 1px)",
          backgroundSize: "36px 36px"
        }} />
        {/* Glow */}
        <div style={{
          position: "absolute", top: "20%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600, height: 300,
          background: "radial-gradient(ellipse, rgba(200,168,75,0.08), transparent 70%)",
          pointerEvents: "none"
        }} />

        <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center", position: "relative" }}>
          {/* Tag */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "8px 20px", borderRadius: 24,
            background: "rgba(200,168,75,0.08)",
            border: "1px solid rgba(200,168,75,0.2)",
            marginBottom: 32, animation: "fadeIn 0.6s ease"
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#c8a84b", animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 12, color: "rgba(200,168,75,0.9)", fontWeight: 600, letterSpacing: "1.5px" }}>
              AI-POWERED RURAL ASSISTANCE
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(42px, 7vw, 80px)",
            fontWeight: 900, color: "#fff",
            lineHeight: 1.1, marginBottom: 16,
            animation: "fadeUp 0.7s ease"
          }}>
            GRAM<span style={{ color: "#c8a84b" }}>VIKASH</span>
          </h1>

          <p style={{
            fontSize: "clamp(14px, 2vw, 18px)",
            color: "rgba(255,255,255,0.55)",
            maxWidth: 560, margin: "0 auto 20px",
            fontWeight: 300, lineHeight: 1.8,
            animation: "fadeUp 0.8s ease"
          }}>
            Unified AI platform for rural India 
          </p>

          {/* CTA */}
          <div style={{
            display: "flex", gap: 12, justifyContent: "center",
            flexWrap: "wrap", marginTop: 40,
            animation: "fadeUp 0.9s ease"
          }}>
            <button onClick={() => navigate("/diagnosis")} style={{
              padding: "14px 32px", borderRadius: 12, border: "none",
              background: "linear-gradient(135deg, #c8a84b, #f0c96e)",
              color: "#0a2e1a", fontWeight: 700, fontSize: 15,
              boxShadow: "0 8px 32px rgba(200,168,75,0.35)",
              transition: "all 0.2s", letterSpacing: "0.3px"
            }}>🔬 Start Diagnosis</button>
            <button onClick={() => navigate("/schemes")} style={{
              padding: "14px 32px", borderRadius: 12,
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#fff", fontWeight: 600, fontSize: 15,
              transition: "all 0.2s"
            }}>🎤 Find Schemes</button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{
        background: "#fff",
        borderBottom: "1px solid #e2ece4",
        padding: "24px 32px",
      }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16, textAlign: "center"
        }}>
          {STATS.map(s => (
            <div key={s.label} style={{ padding: "8px 0" }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 32, fontWeight: 900,
                color: "#0a2e1a", lineHeight: 1
              }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "#6b7c6e", marginTop: 4, fontWeight: 500 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Cards */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 32px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 36, fontWeight: 900,
            color: "#0a2e1a", marginBottom: 12
          }}>Three Modules. One Platform.</h2>
          <p style={{ color: "#6b7c6e", fontSize: 16, maxWidth: 480, margin: "0 auto" }}>
            Everything a rural farmer needs — from crop diagnosis to emergency response.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 24
        }}>
          {FEATURES.map((f, i) => (
            <div key={f.title}
              onClick={() => navigate(f.path)}
              style={{
                borderRadius: 20, overflow: "hidden",
                boxShadow: "0 8px 32px rgba(10,46,26,0.1)",
                cursor: "pointer", transition: "all 0.3s",
                animation: `fadeUp ${0.4 + i * 0.15}s ease`
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 20px 48px rgba(10,46,26,0.18)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(10,46,26,0.1)";
              }}>

              {/* Card Header */}
              <div style={{ background: f.bg, padding: "32px 28px 24px" }}>
                <div style={{ fontSize: 44, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#fff", fontWeight: 700,
                  fontSize: 22, marginBottom: 8
                }}>{f.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, lineHeight: 1.7 }}>
                  {f.desc}
                </p>
              </div>

              {/* Card Footer */}
              <div style={{
                background: "#fff", padding: "20px 28px",
                display: "flex", justifyContent: "space-between", alignItems: "center"
              }}>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: f.color }}>
                    {f.stat}
                  </div>
                  <div style={{ fontSize: 11, color: "#6b7c6e", fontWeight: 500 }}>
                    {f.statSub}
                  </div>
                </div>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: `${f.color}15`,
                  border: `1px solid ${f.color}30`,
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 18,
                  color: f.color, fontWeight: 700
                }}>→</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}