const API = "https://vinay1975-crop-diagnosis.hf.space";

export async function diagnoseCrop(imageFile) {
    const formData = new FormData();
    formData.append("image", imageFile);

    const response = await fetch(`${API_URL}/diagnose`, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) throw new Error("Diagnosis failed");
    return response.json();
}

export async function getHistory() {
    const response = await fetch(`${API_URL}/history`);
    if (!response.ok) throw new Error("Failed to fetch history");
    return response.json();
}