import { useState, useEffect, useRef } from "react";
import { saveEmergency } from "../api/emergency";

const GOOGLE_MAPS_API_KEY = "AIzaSyAG45NjqXhOtBj-8JsHMlKMVud7f7DUa4k";

const SITUATIONS = [
  { id: "medical",  icon: "🏥", label: "Medical Emergency",  color: "#dc2626" },
  { id: "flood",    icon: "🌊", label: "Flood Alert",         color: "#2563eb" },
  { id: "fire",     icon: "🔥", label: "Fire Emergency",      color: "#ea580c" },
  { id: "crop",     icon: "🌾", label: "Crop Damage",         color: "#16a34a" },
  { id: "animal",   icon: "🐄", label: "Animal Attack",       color: "#7c3aed" },
  { id: "other",    icon: "🆘", label: "Other Emergency",     color: "#0a2e1a" },
];

const HELPLINES = [
  { name: "National Emergency", number: "112",           icon: "🆘" },
  { name: "Police",             number: "100",           icon: "👮" },
  { name: "Fire",               number: "101",           icon: "🔥" },
  { name: "Ambulance",          number: "108",           icon: "🏥" },
  { name: "Kisan Helpline",     number: "1800-180-1551", icon: "🌾" },
];

const formatIST = (utcTime) => {
  const date = new Date(utcTime);
  return date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: true
  });
};

export default function Emergencypage() {
  const [selected,    setSelected]    = useState(null);
  const [location,    setLocation]    = useState(null);
  const [place,       setPlace]       = useState("Fetching location...");
  const [loading,     setLoading]     = useState(false);
  const [success,     setSuccess]     = useState(false);
  const [sentAt,      setSentAt]      = useState(null);
  const [mapLoaded,   setMapLoaded]   = useState(false);
  const [tracking,    setTracking]    = useState(false);
  const [watchId,     setWatchId]     = useState(null);
  const [path,        setPath]        = useState([]);

  const mapRef      = useRef(null);
  const googleMap   = useRef(null);
  const markerRef   = useRef(null);
  const polyRef     = useRef(null);
  const circleRef   = useRef(null);

  // ── Load Google Maps Script ───────────────────────────────────────────
  useEffect(() => {
    if (window.google) { setMapLoaded(true); return; }
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
    script.async = true;
    script.defer = true;
    script.onload = () => setMapLoaded(true);
    document.head.appendChild(script);
    return () => document.head.removeChild(script);
  }, []);

  // ── Init Map once loaded ──────────────────────────────────────────────
  useEffect(() => {
    if (!mapLoaded || !mapRef.current) return;
    googleMap.current = new window.google.maps.Map(mapRef.current, {
      center: { lat: 17.6868, lng: 83.2185 }, // Visakhapatnam default
      zoom: 14,
      mapTypeId: "hybrid",
      styles: [
        { featureType: "poi", stylers: [{ visibility: "off" }] }
      ],
      mapTypeControl: true,
      streetViewControl: false,
      fullscreenControl: true,
    });
    // Auto get location on load
    getCurrentLocation();
  }, [mapLoaded]);

  // ── Get Current Location ──────────────────────────────────────────────
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setPlace("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setLocation(coords);
        updateMapMarker(coords);
        await fetchPlaceName(coords.lat, coords.lng);
      },
      (err) => setPlace("Location access denied"),
      { enableHighAccuracy: true }
    );
  };

  // ── Update Map Marker ─────────────────────────────────────────────────
  const updateMapMarker = (coords) => {
    if (!googleMap.current) return;

    // Center map
    googleMap.current.panTo(coords);
    googleMap.current.setZoom(16);

    // Remove old marker
    if (markerRef.current) markerRef.current.setMap(null);

    // Pulse circle
    if (circleRef.current) circleRef.current.setMap(null);
    circleRef.current = new window.google.maps.Circle({
      map: googleMap.current,
      center: coords,
      radius: 50,
      fillColor: "#dc2626",
      fillOpacity: 0.15,
      strokeColor: "#dc2626",
      strokeOpacity: 0.4,
      strokeWeight: 2,
    });

    // New marker
    markerRef.current = new window.google.maps.Marker({
      position: coords,
      map: googleMap.current,
      title: "Your Location",
      animation: window.google.maps.Animation.DROP,
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: "#dc2626",
        fillOpacity: 1,
        strokeColor: "#fff",
        strokeWeight: 3,
      }
    });

    // Info window
    const infoWindow = new window.google.maps.InfoWindow({
      content: `
        <div style="padding:8px; font-family:sans-serif;">
          <b style="color:#dc2626;">📍 Your Location</b><br/>
          <small>Lat: ${coords.lat.toFixed(6)}</small><br/>
          <small>Lng: ${coords.lng.toFixed(6)}</small>
        </div>
      `
    });
    markerRef.current.addListener("click", () => {
      infoWindow.open(googleMap.current, markerRef.current);
    });
  };

  // ── Live Tracking ─────────────────────────────────────────────────────
  const startTracking = () => {
    if (!navigator.geolocation) return;
    setTracking(true);
    setPath([]);
    if (polyRef.current) polyRef.current.setMap(null);

    polyRef.current = new window.google.maps.Polyline({
      map: googleMap.current,
      path: [],
      strokeColor: "#c8a84b",
      strokeOpacity: 0.9,
      strokeWeight: 3,
    });

    const id = navigator.geolocation.watchPosition(
      async (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setLocation(coords);
        updateMapMarker(coords);
        setPath(prev => {
          const newPath = [...prev, coords];
          if (polyRef.current) {
            polyRef.current.setPath(newPath);
          }
          return newPath;
        });
        await fetchPlaceName(coords.lat, coords.lng);
      },
      (err) => console.error(err),
      { enableHighAccuracy: true, maximumAge: 2000, timeout: 5000 }
    );
    setWatchId(id);
  };

  const stopTracking = () => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    setTracking(false);
  };

  // ── Fetch Place Name ──────────────────────────────────────────────────
  const fetchPlaceName = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
      );
      const data = await res.json();
      const p = data.address;
      const name = p.village || p.town || p.city || p.county || "Unknown";
      setPlace(`${name}, ${p.state || ""}`);
    } catch {
      setPlace("Location found");
    }
  };

  // ── Send Alert ────────────────────────────────────────────────────────
  const sendAlert = async () => {
    if (!selected) { alert("Please select emergency type!"); return; }
    setLoading(true);
    try {
      await saveEmergency({
        situation: selected,
        latitude:  String(location?.lat || "0"),
        longitude: String(location?.lng || "0"),
        place,
      });
      setSentAt(new Date().toISOString());
      setSuccess(true);
      stopTracking();
    } catch (err) {
      alert("❌ Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSelected(null);
    setSuccess(false);
    setSentAt(null);
    setPath([]);
    if (polyRef.current) polyRef.current.setMap(null);
    getCurrentLocation();
  };

  const sit = SITUATIONS.find(s => s.id === selected);

  // ── SUCCESS STATE ─────────────────────────────────────────────────────
  if (success) return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 24px" }}>
      <div style={{
        background: "#fff", borderRadius: 24, padding: 48,
        textAlign: "center",
        boxShadow: "0 8px 32px rgba(22,101,52,0.12)",
        border: "1px solid #d1fae5"
      }}>
        <div style={{ fontSize: 72, marginBottom: 16 }}>✅</div>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 32, color: "#0a2e1a", marginBottom: 8
        }}>Alert Sent Successfully!</h2>
        <p style={{ color: "#6b7c6e", fontSize: 15, marginBottom: 8 }}>
          {sit?.icon} {sit?.label}
        </p>
        <p style={{ color: "#6b7c6e", fontSize: 14, marginBottom: 4 }}>
          📍 {place}
        </p>
        <p style={{ color: "#9ca3af", fontSize: 13, marginBottom: 32 }}>
          🕐 {formatIST(sentAt)}
        </p>

        {/* Helplines */}
        <div style={{
          display: "flex", gap: 10, flexWrap: "wrap",
          justifyContent: "center", marginBottom: 32
        }}>
          {HELPLINES.map(h => (
            <a key={h.number} href={`tel:${h.number}`} style={{
              padding: "10px 18px", borderRadius: 10,
              background: "#f0fdf4", border: "1px solid #d1fae5",
              color: "#0a2e1a", fontWeight: 700, fontSize: 13,
              textDecoration: "none",
              display: "flex", alignItems: "center", gap: 6
            }}>
              {h.icon} {h.name}: <strong>{h.number}</strong>
            </a>
          ))}
        </div>

        <button onClick={reset} style={{
          padding: "14px 36px", borderRadius: 12, border: "none",
          background: "linear-gradient(135deg, #0a2e1a, #166534)",
          color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer"
        }}>
          ↩ Send Another Alert
        </button>
      </div>
    </div>
  );

  // ── MAIN UI ───────────────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>

      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "4px 14px", borderRadius: 20,
          background: "rgba(220,38,38,0.08)",
          border: "1px solid rgba(220,38,38,0.15)",
          marginBottom: 14
        }}>
          <span style={{
            fontSize: 10, color: "#dc2626",
            fontWeight: 700, letterSpacing: "1.5px"
          }}>
            LIVE GPS · GOOGLE MAPS · REAL-TIME TRACKING
          </span>
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 40, fontWeight: 900,
          color: "#0a2e1a", marginBottom: 8
        }}>Emergency Alert</h1>
        <p style={{ color: "#6b7c6e", fontSize: 15 }}>
          Select situation, track live location and send GPS alert instantly
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 24 }}>

        {/* ── LEFT PANEL ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Situation Grid */}
          <div style={{
            background: "#fff", borderRadius: 20, padding: 24,
            boxShadow: "0 4px 16px rgba(10,46,26,0.06)"
          }}>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 16, color: "#0a2e1a",
              marginBottom: 16, fontWeight: 700
            }}>Select Emergency Type</h3>

            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10
            }}>
              {SITUATIONS.map(s => (
                <button key={s.id}
                  onClick={() => setSelected(s.id)}
                  style={{
                    padding: "14px 10px", borderRadius: 12,
                    border: `2px solid ${selected === s.id ? s.color : "#e2ece4"}`,
                    background: selected === s.id ? `${s.color}10` : "#fff",
                    cursor: "pointer", transition: "all 0.2s",
                    display: "flex", flexDirection: "column",
                    alignItems: "center", gap: 6
                  }}>
                  <span style={{ fontSize: 28 }}>{s.icon}</span>
                  <span style={{
                    fontSize: 11, fontWeight: 700,
                    color: selected === s.id ? s.color : "#6b7c6e"
                  }}>{s.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Location Card */}
          <div style={{
            background: "#fff", borderRadius: 20, padding: 20,
            boxShadow: "0 4px 16px rgba(10,46,26,0.06)"
          }}>
            <div style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "center", marginBottom: 12
            }}>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 15, color: "#0a2e1a", fontWeight: 700
              }}>📍 Your Location</h3>
              <button onClick={getCurrentLocation} style={{
                padding: "6px 14px", borderRadius: 8,
                border: "1px solid #e2ece4", background: "#f8faf8",
                fontSize: 11, color: "#0a2e1a",
                fontWeight: 600, cursor: "pointer"
              }}>🔄 Refresh</button>
            </div>
            <p style={{
              fontSize: 13, color: "#374151",
              fontWeight: 600, marginBottom: 6
            }}>📌 {place}</p>
            {location && (
              <p style={{ fontSize: 11, color: "#6b7c6e" }}>
                {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
              </p>
            )}

            {/* Live Tracking Toggle */}
            <div style={{
              marginTop: 14, display: "flex", gap: 10
            }}>
              {!tracking ? (
                <button onClick={startTracking} style={{
                  flex: 1, padding: "10px", borderRadius: 10,
                  border: "none",
                  background: "linear-gradient(135deg, #0a2e1a, #166534)",
                  color: "#fff", fontWeight: 700,
                  fontSize: 12, cursor: "pointer"
                }}>
                  🔴 Start Live Tracking
                </button>
              ) : (
                <button onClick={stopTracking} style={{
                  flex: 1, padding: "10px", borderRadius: 10,
                  border: "none", background: "#dc2626",
                  color: "#fff", fontWeight: 700,
                  fontSize: 12, cursor: "pointer",
                  animation: "pulse 1.5s infinite"
                }}>
                  ⏹ Stop Tracking ({path.length} pts)
                </button>
              )}
            </div>
          </div>

          {/* Send Alert Button */}
          <button
            onClick={sendAlert}
            disabled={loading || !selected}
            style={{
              padding: "18px", borderRadius: 16, border: "none",
              background: selected
                ? `linear-gradient(135deg, ${sit?.color}, ${sit?.color}cc)`
                : "#e2ece4",
              color: selected ? "#fff" : "#6b7c6e",
              fontWeight: 800, fontSize: 16,
              cursor: selected ? "pointer" : "not-allowed",
              boxShadow: selected ? `0 8px 24px ${sit?.color}40` : "none",
              transition: "all 0.3s"
            }}>
            {loading ? "⏳ Sending Alert..." : `${sit?.icon || "🆘"} Send Emergency Alert`}
          </button>

          {/* Helplines */}
          <div style={{
            background: "#fff", borderRadius: 20, padding: 20,
            boxShadow: "0 4px 16px rgba(10,46,26,0.06)"
          }}>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 15, color: "#0a2e1a",
              fontWeight: 700, marginBottom: 12
            }}>📞 Emergency Helplines</h3>
            {HELPLINES.map(h => (
              <a key={h.number} href={`tel:${h.number}`} style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", padding: "8px 0",
                borderBottom: "1px solid #f0f4f0",
                textDecoration: "none"
              }}>
                <span style={{ fontSize: 13, color: "#374151" }}>
                  {h.icon} {h.name}
                </span>
                <span style={{
                  fontSize: 13, fontWeight: 700,
                  color: "#dc2626"
                }}>{h.number}</span>
              </a>
            ))}
          </div>
        </div>

        {/* ── RIGHT PANEL — GOOGLE MAP ── */}
        <div style={{
          background: "#fff", borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 4px 16px rgba(10,46,26,0.08)",
          display: "flex", flexDirection: "column"
        }}>
          {/* Map Header */}
          <div style={{
            padding: "16px 20px",
            background: "linear-gradient(135deg, #0a2e1a, #166534)",
            display: "flex", justifyContent: "space-between",
            alignItems: "center"
          }}>
            <div>
              <p style={{
                color: "#c8a84b", fontSize: 11,
                fontWeight: 700, letterSpacing: "1.5px"
              }}>LIVE LOCATION</p>
              <p style={{ color: "#fff", fontSize: 13, marginTop: 2 }}>
                {place}
              </p>
            </div>
            {tracking && (
              <div style={{
                display: "flex", alignItems: "center", gap: 6,
                background: "rgba(220,38,38,0.2)",
                padding: "6px 12px", borderRadius: 20
              }}>
                <div style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: "#dc2626",
                  animation: "pulse 1s infinite"
                }} />
                <span style={{
                  color: "#fff", fontSize: 11, fontWeight: 700
                }}>LIVE</span>
              </div>
            )}
          </div>

          {/* Google Map */}
          <div
            ref={mapRef}
            style={{ flex: 1, minHeight: 480 }}
          />

          {!mapLoaded && (
            <div style={{
              minHeight: 480, display: "flex",
              alignItems: "center", justifyContent: "center",
              flexDirection: "column", gap: 12
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: "50%",
                border: "3px solid #e2ece4",
                borderTop: "3px solid #c8a84b",
                animation: "spin 1s linear infinite"
              }} />
              <p style={{ color: "#6b7c6e", fontSize: 13 }}>
                Loading Google Maps...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}