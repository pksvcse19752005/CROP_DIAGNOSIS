import { useState, useRef, useEffect } from "react";

const LANGUAGES = [
  { code: "en-IN", label: "English" },
  { code: "te-IN", label: "తెలుగు" },
  { code: "hi-IN", label: "हिंदी" },
  { code: "kn-IN", label: "ಕನ್ನಡ" },
];

const API_URL = "https://vinay1975-crop-diagnosis.hf.space";

const QUICK_QUESTIONS = {
  "en-IN": ["What is PM-KISAN?", "Crop insurance scheme?", "Solar pump subsidy?", "Tractor loan?"],
  "te-IN": ["PM-KISAN అంటే ఏమిటి?", "పంట బీమా?", "సోలార్ పంప్?", "ట్రాక్టర్ రుణం?"],
  "hi-IN": ["PM-KISAN क्या है?", "फसल बीमा?", "सोलर पंप सब्सिडी?", "ट्रैक्टर लोन?"],
  "kn-IN": ["PM-KISAN ಎಂದರೇನು?", "ಬೆಳೆ ವಿಮೆ?", "ಸೋಲಾರ್ ಪಂಪ್?", "ಟ್ರ್ಯಾಕ್ಟರ್ ಸಾಲ?"],
};

const WELCOME = {
  "en-IN": "🌾 Namaste! I am GRAMVIKASH AI Assistant. Ask me anything about government schemes for farmers!",
  "te-IN": "🌾 నమస్కారం! నేను GRAMVIKASH AI అసిస్టెంట్. రైతులకు ప్రభుత్వ పథకాల గురించి అడగండి!",
  "hi-IN": "🌾 नमस्ते! मैं GRAMVIKASH AI असिस्टेंट हूं। किसानों के लिए सरकारी योजनाओं के बारे में पूछें!",
  "kn-IN": "🌾 ನಮಸ್ಕಾರ! ನಾನು GRAMVIKASH AI ಅಸಿಸ್ಟೆಂಟ್. ರೈತರಿಗೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ!",
};

export default function Schemespage() {
  const [selectedLang, setSelectedLang] = useState("en-IN");
  const [messages, setMessages] = useState([
    { role: "assistant", text: WELCOME["en-IN"] }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const bottomRef = useRef();

// Chrome speech unlock
useEffect(() => {
  const unlock = () => {
    const u = new SpeechSynthesisUtterance("");
    window.speechSynthesis.speak(u);
    window.speechSynthesis.cancel();
    document.removeEventListener("click", unlock);
  };
  document.addEventListener("click", unlock);
  return () => document.removeEventListener("click", unlock);
}, []);


  // Update welcome message when language changes
  const handleLangChange = (code) => {
    setSelectedLang(code);
    setMessages([{ role: "assistant", text: WELCOME[code] }]);
  };

 const speakText = (text) => {
    window.speechSynthesis.cancel();

    // Chrome fix — must resume before speaking
    window.speechSynthesis.resume();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLang;
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Chrome voice fix — wait for voices to load
    const setVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(v =>
        v.lang === selectedLang || v.lang.startsWith(selectedLang.split("-")[0])
      );
      if (preferred) utterance.voice = preferred;
    };

    if (window.speechSynthesis.getVoices().length) {
      setVoice();
    } else {
      window.speechSynthesis.onvoiceschanged = setVoice;
    }

    utterance.onstart = () => setSpeaking(true);
    utterance.onend  = () => setSpeaking(false);
    utterance.onerror = (e) => {
      console.error("Speech error:", e);
      setSpeaking(false);
    };

    // Chrome bug fix — speech stops after 15 sec
    const resumeTimer = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        clearInterval(resumeTimer);
        return;
      }
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    }, 10000);

    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: "user", text }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/chatbot`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, lang: selectedLang })
      });
      const data = await res.json();
      const reply = data.reply || data.output || data.text || "Sorry, no response.";
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
      speakText(reply);
    } catch {
      setMessages(prev => [...prev, {
        role: "assistant",
        text: "❌ Connection error. Please check backend."
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Voice not supported in this browser"); return; }
    const r = new SR();
    r.lang = selectedLang;
    setListening(true);
    r.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setInput(text);
      sendMessage(text);
      setListening(false);
    };
    r.onerror = () => setListening(false);
    r.onend = () => setListening(false);
    r.start();
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #071a0e 0%, #0a2e1a 40%, #0f4c2a 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "40px 24px"
    }}>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "6px 18px", borderRadius: 24,
          background: "rgba(200,168,75,0.1)",
          border: "1px solid rgba(200,168,75,0.25)",
          marginBottom: 16
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: "50%",
            background: "#c8a84b",
            boxShadow: "0 0 8px #c8a84b"
          }} />
          <span style={{
            fontSize: 10, color: "rgba(200,168,75,0.9)",
            fontWeight: 700, letterSpacing: "2px"
          }}>N8N POWERED · BILINGUAL AI · VOICE ENABLED</span>
        </div>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(36px, 6vw, 64px)",
          fontWeight: 900, color: "#fff",
          lineHeight: 1.1, marginBottom: 12
        }}>
          Government <span style={{ color: "#c8a84b" }}>AI Assistant</span>
        </h1>
        <p style={{
          color: "rgba(255,255,255,0.5)",
          fontSize: 15, maxWidth: 480, margin: "0 auto"
        }}>
          Ask about any government scheme in your language — voice or text
        </p>
      </div>

      {/* Language Selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap", justifyContent: "center" }}>
        {LANGUAGES.map(l => (
          <button key={l.code}
            onClick={() => handleLangChange(l.code)}
            style={{
              padding: "8px 22px", borderRadius: 24, cursor: "pointer",
              border: selectedLang === l.code
                ? "2px solid #c8a84b" : "1px solid rgba(255,255,255,0.15)",
              background: selectedLang === l.code
                ? "rgba(200,168,75,0.15)" : "rgba(255,255,255,0.05)",
              color: selectedLang === l.code ? "#c8a84b" : "rgba(255,255,255,0.6)",
              fontWeight: 600, fontSize: 13, transition: "all 0.2s",
              backdropFilter: "blur(10px)"
            }}>
            {l.label}
          </button>
        ))}
      </div>

      {/* Chat Box */}
      <div style={{
        width: "100%", maxWidth: 680,
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(20px)",
        borderRadius: 24,
        border: "1px solid rgba(200,168,75,0.2)",
        boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
        overflow: "hidden"
      }}>

        {/* Chat Header */}
        <div style={{
          background: "rgba(200,168,75,0.08)",
          borderBottom: "1px solid rgba(200,168,75,0.15)",
          padding: "16px 24px",
          display: "flex", alignItems: "center", gap: 12
        }}>
          <div style={{
            width: 42, height: 42, borderRadius: 12,
            background: "linear-gradient(135deg, #c8a84b, #f0c96e)",
            display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 20,
            boxShadow: "0 4px 12px rgba(200,168,75,0.3)"
          }}>🤖</div>
          <div>
            <div style={{
              color: "#fff", fontWeight: 700, fontSize: 15,
              fontFamily: "'Playfair Display', serif"
            }}>GRAMVIKASH AI</div>
            <div style={{
              color: speaking ? "#c8a84b" : "rgba(255,255,255,0.4)",
              fontSize: 11, fontWeight: 500
            }}>
              {speaking ? "🔊 Speaking..." : listening ? "🎤 Listening..." : "● Online · n8n powered"}
            </div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
            {["#ef4444", "#f59e0b", "#22c55e"].map(c => (
              <div key={c} style={{
                width: 10, height: 10, borderRadius: "50%", background: c
              }} />
            ))}
          </div>
        </div>

        {/* Messages */}
        <div style={{
          height: 400, overflowY: "auto",
          padding: "24px 20px",
          display: "flex", flexDirection: "column", gap: 16
        }}>
          {messages.map((m, i) => (
            <div key={i} style={{
              display: "flex",
              justifyContent: m.role === "user" ? "flex-end" : "flex-start",
              animation: "fadeUp 0.3s ease"
            }}>
              {m.role === "assistant" && (
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: "linear-gradient(135deg, #c8a84b, #f0c96e)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 14,
                  marginRight: 10, flexShrink: 0, marginTop: 2
                }}>🌾</div>
              )}
              <div style={{
                maxWidth: "78%", padding: "12px 16px",
                borderRadius: m.role === "user"
                  ? "16px 4px 16px 16px"
                  : "4px 16px 16px 16px",
                background: m.role === "user"
                  ? "linear-gradient(135deg, #c8a84b, #f0c96e)"
                  : "rgba(255,255,255,0.08)",
                color: m.role === "user" ? "#0a2e1a" : "rgba(255,255,255,0.9)",
                fontSize: 14, lineHeight: 1.7, fontWeight: m.role === "user" ? 600 : 400,
                border: m.role === "assistant" ? "1px solid rgba(255,255,255,0.08)" : "none",
                backdropFilter: "blur(10px)"
              }}>
                {m.text}
              </div>
            </div>
          ))}

          {/* Loading dots */}
          {loading && (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: "linear-gradient(135deg, #c8a84b, #f0c96e)",
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 14
              }}>🌾</div>
              <div style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: "4px 16px 16px 16px",
                padding: "12px 20px",
                display: "flex", gap: 6, alignItems: "center",
                border: "1px solid rgba(255,255,255,0.08)"
              }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: "#c8a84b",
                    animation: `pulse 1.2s ease ${i * 0.2}s infinite`
                  }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Questions */}
        <div style={{
          padding: "10px 20px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex", gap: 6, flexWrap: "wrap"
        }}>
          {QUICK_QUESTIONS[selectedLang].map(q => (
            <button key={q} onClick={() => sendMessage(q)}
              style={{
                padding: "5px 12px", borderRadius: 12,
                border: "1px solid rgba(200,168,75,0.2)",
                background: "rgba(200,168,75,0.06)",
                color: "rgba(200,168,75,0.8)",
                fontSize: 11, fontWeight: 500, cursor: "pointer",
                transition: "all 0.2s"
              }}>{q}</button>
          ))}
        </div>

        {/* Input Bar */}
        <div style={{
          padding: "16px 20px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex", gap: 10,
          background: "rgba(0,0,0,0.2)"
        }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage(input)}
            placeholder={
              selectedLang === "te-IN" ? "మీ ప్రశ్న టైప్ చేయండి..." :
              selectedLang === "hi-IN" ? "अपना सवाल टाइप करें..." :
              selectedLang === "kn-IN" ? "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ..." :
              "Ask about government schemes..."
            }
            style={{
              flex: 1, padding: "12px 18px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.07)",
              color: "#fff", fontSize: 14,
              outline: "none",
            }}
          />

          {/* Voice Button */}
          <button onClick={handleVoice} disabled={listening}
            style={{
              width: 46, height: 46, borderRadius: 12, border: "none",
              background: listening
                ? "#dc2626"
                : "rgba(200,168,75,0.15)",
              border: "1px solid rgba(200,168,75,0.3)",
              color: "#c8a84b", fontSize: 18, cursor: "pointer",
              transition: "all 0.2s"
            }}>
            {listening ? "⏹" : "🎤"}
          </button>

          {/* Send Button */}
          <button onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            style={{
              width: 46, height: 46, borderRadius: 12, border: "none",
              background: input.trim()
                ? "linear-gradient(135deg, #c8a84b, #f0c96e)"
                : "rgba(255,255,255,0.05)",
              color: input.trim() ? "#0a2e1a" : "rgba(255,255,255,0.2)",
              fontSize: 18, fontWeight: 700, cursor: "pointer",
              transition: "all 0.2s"
            }}>→</button>
        </div>
      </div>

      {/* Stop Speaking */}
      {speaking && (
        <button onClick={() => { window.speechSynthesis.cancel(); setSpeaking(false); }}
          style={{
            marginTop: 16, padding: "8px 20px",
            borderRadius: 20, border: "1px solid rgba(220,38,38,0.3)",
            background: "rgba(220,38,38,0.1)",
            color: "#ef4444", fontSize: 13, fontWeight: 600,
            cursor: "pointer"
          }}>
          🔇 Stop Speaking
        </button>
      )}
    </div>
  );
}