import { useState } from "react";
import { useLocation, Link } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Home", icon: "⌂" },
  { to: "/diagnosis", label: "Diagnose", icon: "◈" },
  { to: "/schemes", label: "Schemes", icon: "◎" },
  { to: "/emergency", label: "Emergency", icon: "⚡" },
  { to: "/history", label: "History", icon: "◷" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [hovered, setHovered] = useState(null);

  return (
    <nav style={{
      background: "linear-gradient(135deg, #071a0e 0%, #0a2e1a 60%, #0f4c2a 100%)",
      borderBottom: "1px solid rgba(200,168,75,0.15)",
      boxShadow: "0 4px 32px rgba(7,26,14,0.5)",
      position: "sticky", top: 0, zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        padding: "0 32px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between", height: 68,
      }}>

        {/* Logo */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: "linear-gradient(135deg, #c8a84b, #f0c96e)",
            display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 20,
            boxShadow: "0 4px 16px rgba(200,168,75,0.35)"
          }}>🌾</div>
          <div>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900, fontSize: 18, color: "#fff",
              letterSpacing: "1px", lineHeight: 1.1
            }}>GRAMVIKASH</div>
            <div style={{
              fontSize: 9, color: "rgba(200,168,75,0.7)",
              letterSpacing: "2.5px", fontWeight: 500
            }}>AI RURAL PLATFORM</div>
          </div>
        </Link>

        {/* Links */}
        <div style={{ display: "flex", gap: 2 }}>
          {LINKS.map(l => {
            const active = pathname === l.to;
            return (
              <Link key={l.to} to={l.to}
                onMouseEnter={() => setHovered(l.to)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  padding: "8px 18px", borderRadius: 10,
                  display: "flex", alignItems: "center", gap: 7,
                  fontSize: 13, fontWeight: 600,
                  color: active ? "#c8a84b" : hovered === l.to ? "#fff" : "rgba(255,255,255,0.6)",
                  background: active ? "rgba(200,168,75,0.1)" : hovered === l.to ? "rgba(255,255,255,0.06)" : "transparent",
                  border: active ? "1px solid rgba(200,168,75,0.25)" : "1px solid transparent",
                  transition: "all 0.2s", letterSpacing: "0.3px"
                }}>
                <span>{l.icon}</span>
                {l.label}
              </Link>
            );
          })}
        </div>

        {/* Badge */}
        <div style={{
          padding: "6px 16px", borderRadius: 20,
          background: "rgba(200,168,75,0.08)",
          border: "1px solid rgba(200,168,75,0.25)",
          fontSize: 10, color: "rgba(200,168,75,0.8)",
          fontWeight: 700, letterSpacing: "1.5px"
        }}>PS-RI06 · PS-12</div>
      </div>
    </nav>
  );
}