export default function Footer() {
  return (
    <footer style={{
      background: "linear-gradient(135deg, #071a0e, #0a2e1a)",
      borderTop: "1px solid rgba(200,168,75,0.15)",
      padding: "40px 32px", marginTop: 80,
    }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        display: "flex", justifyContent: "space-between",
        alignItems: "center", flexWrap: "wrap", gap: 20
      }}>
        <div>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            color: "#fff", fontWeight: 900,
            fontSize: 20, marginBottom: 6, letterSpacing: "0.5px"
          }}>🌾 GRAMVIKASH</div>
          <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12 }}>
            Unified AI Rural Assistance Platform · Empowering Rural India
          </div>
        </div>
        <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 12 }}>
          © 2026 GRAMVIKASH · PS-RI06 · PS-12
        </div>
      </div>
    </footer>
  );
}