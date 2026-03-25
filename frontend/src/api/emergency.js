// frontend/src/utils/emergency.js

// ✅ Use relative path so it works on HF Spaces
const API = "https://vinay1975-crop-diagnosis.hf.space";

/**
 * Save an emergency alert
 * @param {Object} param0
 * @param {string} param0.situation
 * @param {string|number} param0.latitude
 * @param {string|number} param0.longitude
 * @param {string} param0.place
 * @returns JSON response
 */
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

/**
 * Fetch all emergency alerts history
 * @returns JSON array
 */
export async function getEmergencyHistory() {
    const res = await fetch(`${API}/emergency/history`);
    if (!res.ok) throw new Error("Failed to fetch history");
    return res.json();
}