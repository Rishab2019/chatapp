import axios from "axios";

export default async function generateImage(prompt) {
  try {
    const response = await axios({
      url: "https://api-inference.huggingface.co/models/runwayml/stable-diffusion-v1-5",
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json",
      },
      data: { inputs: prompt },
      responseType: "arraybuffer",
      validateStatus: () => true, // 🔥 important
    });

    // 🔍 Check if HF returned error JSON instead of image
    const contentType = response.headers["content-type"];

    if (contentType.includes("application/json")) {
      const errorText = Buffer.from(response.data).toString("utf-8");
      throw new Error(errorText);
    }

    // ✅ Convert to base64
    return Buffer.from(response.data).toString("base64");

  } catch (error) {
    console.error("FINAL HF ERROR:", error.message);
    throw error;
  }
}
