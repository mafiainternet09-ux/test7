// services/geminiService.ts
// File frontend: CHỈ gọi API nội bộ, KHÔNG giữ API key, KHÔNG gọi Hugging Face trực tiếp

export async function generateImage(prompt: string): Promise<string> {
  const response = await fetch("/api/generate-image", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    throw new Error("Generate image failed");
  }

  const data = await response.json();

  // server trả về base64 image
  return data.image;
}
