const fetch = require("node-fetch");

async function generateImage(prompt) {
  const response = await fetch(
    "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-3-medium-diffusers",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HUGGING_FACE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: prompt }),
    }
  );

  const contentType = response.headers.get("content-type");

  if (contentType && contentType.includes("application/json")) {
    const err = await response.text();
    throw new Error(err);
  }

  const buffer = await response.arrayBuffer();
  return Buffer.from(buffer).toString("base64");
}

// ✅ THIS LINE FIXES EVERYTHING
module.exports = generateImage;
