import { useState, useRef } from "react";
import { diagnoseCrop } from "../api/diagnose";

const SEVERITY_CONFIG = {
  HIGH:   { color: "#dc2626", bg: "#fef2f2", label: "High Risk",   icon: "🔴" },
  MEDIUM: { color: "#d97706", bg: "#fffbeb", label: "Medium Risk", icon: "🟡" },
  LOW:    { color: "#16a34a", bg: "#f0fdf4", label: "Low Risk",    icon: "🟢" },
  NONE:   { color: "#16a34a", bg: "#f0fdf4", label: "Healthy",     icon: "✅" },
};

export default function Diagnosispage() {
  const [preview, setPreview]     = useState(null);
  const [result, setResult]       = useState(null);
  const [loading, setLoading]     = useState(false);
  const [dragging, setDragging]   = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  const inputRef   = useRef();
  const videoRef   = useRef();
  const canvasRef  = useRef();
  const streamRef  = useRef(null);

  // ── Handle file from upload ──────────────────────────────────────────
  const handleFile = async (file) => {
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setResult(null);
    setLoading(true);
    try {
      const data = await diagnoseCrop(file);
      setResult(data);
    } catch (err) {
      alert("❌ Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // ── Camera functions ─────────────────────────────────────────────────
  const startCamera = async () => {
    setShowCamera(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: 640, height: 480 }
      });
      streamRef.current = stream;
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch (err) {
      alert("❌ Camera not accessible: " + err.message);
      setShowCamera(false);
    }
  };

  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video  = videoRef.current;
    canvas.width  = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    canvas.toBlob(blob => {
      const file = new File([blob], "capture.jpg", { type: "image/jpeg" });
      stopCamera();
      handleFile(file);
    }, "image/jpeg", 0.95);
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
  };

  const sev = result ? (SEVERITY_CONFIG[result.severity] || SEVERITY_CONFIG.MEDIUM) : null;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 24px" }}>

      {/* ── Header ── */}
      <div style={{ marginBottom: 40 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "4px 14px", borderRadius: 20,
          background: "rgba(22,101,52,0.08)",
          border: "1px solid rgba(22,101,52,0.15)",
          marginBottom: 14
        }}>
          <span style={{
            fontSize: 10, color: "#166534",
            fontWeight: 700, letterSpacing: "1.5px"
          }}>
            MOBILENETV2 · GOOGLE VIT · TWO-STAGE AI
          </span>
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 40, fontWeight: 900,
          color: "#0a2e1a", marginBottom: 8
        }}>Crop Diagnosis</h1>
        <p style={{ color: "#6b7c6e", fontSize: 15 }}>
          Upload or capture a leaf photo — AI identifies disease in under 30 seconds
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: result || loading ? "1fr 1fr" : "1fr",
        gap: 28
      }}>

        {/* ── Upload Zone ── */}
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => {
            e.preventDefault();
            setDragging(false);
            handleFile(e.dataTransfer.files[0]);
          }}
          style={{
            border: `2px dashed ${dragging ? "#c8a84b" : "#c8d9cc"}`,
            borderRadius: 20,
            padding: preview ? "16px" : "60px 24px",
            textAlign: "center",
            cursor: "default",
            background: dragging ? "rgba(200,168,75,0.04)" : "#fff",
            transition: "all 0.2s",
            boxShadow: "0 4px 16px rgba(10,46,26,0.06)",
            minHeight: 380,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center"
          }}>

          {/* Hidden file input */}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={e => handleFile(e.target.files[0])}
          />

          {preview ? (
            <>
              <img
                src={preview}
                alt="leaf"
                style={{
                  width: "100%", maxHeight: 320,
                  objectFit: "contain", borderRadius: 12,
                  marginBottom: 16
                }}
              />
              <button
                onClick={() => { setPreview(null); setResult(null); }}
                style={{
                  padding: "8px 20px", borderRadius: 10,
                  border: "1px solid #e2ece4", background: "#fff",
                  color: "#6b7c6e", fontSize: 13, fontWeight: 600,
                  cursor: "pointer"
                }}>
                ↩ Upload Different Photo
              </button>
            </>
          ) : (
            <>
              {/* Icon */}
              <div style={{
                width: 90, height: 90, borderRadius: 24,
                background: "linear-gradient(135deg, #0a2e1a, #166534)",
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 40,
                marginBottom: 24,
                boxShadow: "0 8px 24px rgba(10,46,26,0.2)"
              }}>🌿</div>

              <p style={{
                fontWeight: 800, color: "#0a2e1a",
                fontSize: 20, marginBottom: 8,
                fontFamily: "'Playfair Display', serif"
              }}>
                Drop Leaf Photo Here
              </p>
              <p style={{ color: "#6b7c6e", fontSize: 13, marginBottom: 32 }}>
                or choose an option below
              </p>

              {/* Buttons */}
              <div style={{
                display: "flex", gap: 12,
                flexWrap: "wrap", justifyContent: "center"
              }}>
                {/* Upload button */}
                <button
                  onClick={() => inputRef.current.click()}
                  style={{
                    padding: "14px 28px", borderRadius: 12,
                    border: "none",
                    background: "linear-gradient(135deg, #0a2e1a, #166534)",
                    color: "#fff", fontWeight: 700, fontSize: 14,
                    cursor: "pointer",
                    boxShadow: "0 4px 16px rgba(10,46,26,0.2)",
                    display: "flex", alignItems: "center", gap: 8
                  }}>
                  📁 Upload Photo
                </button>

                {/* Camera button — WebRTC */}
                <button
                  onClick={startCamera}
                  style={{
                    padding: "14px 28px", borderRadius: 12,
                    border: "2px solid #0a2e1a",
                    background: "#fff",
                    color: "#0a2e1a", fontWeight: 700, fontSize: 14,
                    cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 8
                  }}>
                  📷 Open Camera
                </button>
              </div>

              <div style={{
                marginTop: 20, padding: "8px 20px",
                background: "rgba(10,46,26,0.04)",
                borderRadius: 8, fontSize: 12, color: "#6b7c6e"
              }}>
                JPG, PNG, WEBP · Drag & Drop supported
              </div>
            </>
          )}
        </div>

        {/* ── Result Panel ── */}
        {(loading || result) && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {loading ? (
              <div style={{
                background: "#fff", borderRadius: 20,
                padding: 32, textAlign: "center",
                boxShadow: "0 4px 16px rgba(10,46,26,0.06)",
                flex: 1, display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                minHeight: 380
              }}>
                <div style={{
                  width: 60, height: 60, borderRadius: "50%",
                  border: "3px solid #e2ece4",
                  borderTop: "3px solid #c8a84b",
                  animation: "spin 1s linear infinite",
                  margin: "0 auto 24px"
                }} />
                <p style={{
                  fontWeight: 700, color: "#0a2e1a",
                  fontSize: 16, marginBottom: 8,
                  fontFamily: "'Playfair Display', serif"
                }}>
                  Analyzing Leaf...
                </p>
                <p style={{ fontSize: 13, color: "#6b7c6e", marginBottom: 6 }}>
                  Stage 1: Google ViT validating leaf
                </p>
                <p style={{ fontSize: 13, color: "#6b7c6e" }}>
                  Stage 2: MobileNetV2 detecting disease
                </p>
              </div>

            ) : result && (

              result.is_leaf === false ? (
                <div style={{
                  background: "#fff", borderRadius: 20,
                  padding: 40, textAlign: "center",
                  boxShadow: "0 4px 16px rgba(220,38,38,0.08)",
                  border: "1px solid #fee2e2",
                  minHeight: 380,
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center"
                }}>
                  <div style={{ fontSize: 64, marginBottom: 16 }}>🚫</div>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    color: "#dc2626", fontSize: 22, marginBottom: 10
                  }}>Not a Leaf Image!</h3>
                  <p style={{
                    color: "#6b7c6e", fontSize: 14,
                    lineHeight: 1.7, marginBottom: 24, maxWidth: 280
                  }}>
                    Our Google ViT model detected this is not a plant leaf.
                    Please upload a clear photo of a crop leaf.
                  </p>
                  <button
                    onClick={() => { setPreview(null); setResult(null); }}
                    style={{
                      padding: "12px 28px", borderRadius: 12,
                      border: "none", background: "#0a2e1a",
                      color: "#fff", fontWeight: 700,
                      fontSize: 14, cursor: "pointer"
                    }}>
                    📷 Try Again
                  </button>
                </div>

              ) : sev && (
                <div style={{
                  background: "#fff", borderRadius: 20,
                  overflow: "hidden",
                  boxShadow: "0 4px 16px rgba(10,46,26,0.08)",
                  border: `1px solid ${sev.color}20`
                }}>
                  {/* Result Header */}
                  <div style={{
                    background: `linear-gradient(135deg, ${sev.color}15, ${sev.color}05)`,
                    padding: "22px 24px",
                    borderBottom: `1px solid ${sev.color}15`
                  }}>
                    <div style={{
                      display: "flex", justifyContent: "space-between",
                      alignItems: "flex-start"
                    }}>
                      <div>
                        <div style={{
                          fontSize: 11, fontWeight: 700,
                          color: sev.color, letterSpacing: "1.5px", marginBottom: 6
                        }}>
                          {sev.icon} {sev.label.toUpperCase()}
                        </div>
                        <h2 style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: 22, fontWeight: 700,
                          color: "#0a2e1a", marginBottom: 4
                        }}>{result.disease}</h2>
                        <p style={{ color: "#6b7c6e", fontSize: 13 }}>
                          Crop: <strong style={{ color: "#0a2e1a" }}>{result.crop}</strong>
                        </p>
                      </div>

                      {/* Confidence */}
                      <div style={{
                        textAlign: "right", background: "#fff",
                        borderRadius: 12, padding: "10px 16px",
                        boxShadow: "0 2px 8px rgba(10,46,26,0.08)"
                      }}>
                        <div style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: 30, fontWeight: 900,
                          color: sev.color, lineHeight: 1
                        }}>{result.confidence}%</div>
                        <div style={{
                          fontSize: 9, color: "#6b7c6e",
                          fontWeight: 700, letterSpacing: "1px", marginTop: 4
                        }}>CONFIDENCE</div>
                      </div>
                    </div>

                    {/* Confidence Bar */}
                    <div style={{
                      marginTop: 16, height: 6,
                      background: "rgba(0,0,0,0.06)",
                      borderRadius: 3, overflow: "hidden"
                    }}>
                      <div style={{
                        height: "100%", borderRadius: 3,
                        width: `${result.confidence}%`,
                        background: `linear-gradient(90deg, ${sev.color}80, ${sev.color})`,
                        transition: "width 1s ease"
                      }} />
                    </div>
                  </div>

                  {/* Treatment + Prevention */}
                  <div style={{ padding: "20px 24px" }}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{
                        fontSize: 10, fontWeight: 700,
                        color: "#dc2626", letterSpacing: "1.5px", marginBottom: 8
                      }}>💊 TREATMENT</div>
                      <p style={{
                        fontSize: 13, color: "#374151", lineHeight: 1.7,
                        background: "#fef2f2", padding: "12px 14px", borderRadius: 10
                      }}>{result.treatment}</p>
                    </div>

                    <div>
                      <div style={{
                        fontSize: 10, fontWeight: 700,
                        color: "#16a34a", letterSpacing: "1.5px", marginBottom: 8
                      }}>🛡️ PREVENTION</div>
                      <p style={{
                        fontSize: 13, color: "#374151", lineHeight: 1.7,
                        background: "#f0fdf4", padding: "12px 14px", borderRadius: 10,
                        border: "1px solid #d1fae5"
                      }}>{result.prevention}</p>
                    </div>

                    {/* AI Badge */}
                    <div style={{
                      marginTop: 16, padding: "10px 14px",
                      background: "rgba(10,46,26,0.04)", borderRadius: 10,
                      display: "flex", gap: 8, alignItems: "center"
                    }}>
                      <span style={{ fontSize: 16 }}>🤖</span>
                      <span style={{ fontSize: 11, color: "#6b7c6e" }}>
                        Validated by <strong>Google ViT</strong> · Diagnosed by <strong>MobileNetV2</strong>
                      </span>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>

      {/* ── WebRTC Camera Modal ── */}
      {showCamera && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 1000,
          background: "rgba(0,0,0,0.92)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 20
        }}>
          <p style={{
            color: "#c8a84b",
            fontFamily: "'Playfair Display', serif",
            fontSize: 20, fontWeight: 700
          }}>
            📷 Point at Leaf & Capture
          </p>

          {/* Live video */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            style={{
              width: "100%", maxWidth: 520,
              borderRadius: 16,
              border: "2px solid rgba(200,168,75,0.4)",
              background: "#000"
            }}
          />

          {/* Hidden canvas for capture */}
          <canvas ref={canvasRef} style={{ display: "none" }} />

          {/* Buttons */}
          <div style={{ display: "flex", gap: 16 }}>
            <button
              onClick={capturePhoto}
              style={{
                padding: "16px 44px", borderRadius: 50,
                border: "none",
                background: "linear-gradient(135deg, #c8a84b, #f0c96e)",
                color: "#0a2e1a", fontWeight: 800,
                fontSize: 16, cursor: "pointer",
                boxShadow: "0 8px 24px rgba(200,168,75,0.4)"
              }}>
              📸 Capture Photo
            </button>

            <button
              onClick={stopCamera}
              style={{
                padding: "16px 28px", borderRadius: 50,
                border: "2px solid rgba(255,255,255,0.3)",
                background: "transparent",
                color: "#fff", fontWeight: 700,
                fontSize: 16, cursor: "pointer"
              }}>
              ✕ Cancel
            </button>
          </div>

          <p style={{ color: "#666", fontSize: 12 }}>
            Allow camera permission if browser asks
          </p>
        </div>
      )}

    </div>
  );
}