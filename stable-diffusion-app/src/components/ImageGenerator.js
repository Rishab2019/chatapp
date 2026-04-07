import React, { useState } from "react";
import axios from "axios";

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateImage = async () => {
    if (!prompt.trim()) {
      setError("Prompt cannot be empty or just spaces.");
      return;
    }

    setLoading(true);
    setError(null);
    setImage(null);

    try {
      const response = await axios.post(
        "https://chatimage1.vercel.app/api/api/generate-image",
        { prompt }
      );

      if (response.data && response.data.image) {
        setImage(response.data.image);
      } else {
        throw new Error("Invalid response from the server.");
      }
    } catch (err) {
      console.error("Error generating image:", err);
      setError(
        err.response?.data?.error || "Failed to generate the image. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Generate AI Images with Stable Diffusion</h1>
      <p>
        Welcome to the best <strong>AI Image Generator</strong>. Enter your text
        prompts and let our <em>Stable Diffusion</em> model create stunning visuals
        for you.
      </p>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter prompt"
          aria-label="Enter image generation prompt"
          disabled={loading}
          style={{
            padding: "10px",
            width: "300px",
            marginRight: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={generateImage}
          disabled={loading || !prompt.trim()}
          style={{
            padding: "10px 20px",
            backgroundColor: loading ? "#ddd" : "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Generating..." : "Generate Image"}
        </button>
      </div>

      {error && <p style={{ color: "red", margin: "10px 0" }}>{error}</p>}

      {image && (
        <div style={{ marginTop: "20px" }}>
          <h3>Generated Image:</h3>
          <img
            src={image}
            alt="Generated"
            style={{
              width: "400px",
              height: "auto",
              border: "1px solid #ccc",
              borderRadius: "10px",
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ImageGenerator;
