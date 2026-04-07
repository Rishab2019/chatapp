const axios = require('axios');

// Replace with your Hugging Face API Key
const apiKey = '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';

// Function to generate an image
const generateImage = async (prompt) => {
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
      { inputs: prompt }, // JSON body equivalent to body: JSON.stringify({ inputs: prompt })
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json", // Ensures proper JSON encoding
        },
        responseType: 'arraybuffer', // Axios's equivalent of 'blob' for binary data
      }
    );

    // Convert binary response to a Buffer (Node.js alternative to Blob)
    const base64Image = Buffer.from(response.data, "binary").toString("base64");
    return `${base64Image}`;
  } catch (error) {
    console.error('Error generating image:', error.message);
    throw error; // Re-throw error for the caller to handle
  }
};

// Export the function
module.exports = generateImage;
