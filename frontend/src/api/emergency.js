const API = "https://vinay1975-crop-diagnosis.hf.space";

export async function saveEmergency({ situation, latitude, longitude, place }) {
    const params = new URLSearchParams({
        situation: situation || "Unknown",
        latitude: String(latitude || "0"),
        longitude: String(longitude || "0"),
        place: place || "Unknown"
    });

    const res = await fetch(`${API}/emergency?${params}`, {
        method: "POST",
    });

    if (!res.ok) throw new Error("Failed to save emergency");
    return res.json();
}

export async function getEmergencyHistory() {
    const res = await fetch(`${API}/emergency/history`);
    if (!res.ok) throw new Error("Failed to fetch history");
    return res.json();
}