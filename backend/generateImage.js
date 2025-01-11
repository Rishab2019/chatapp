const axios = require('axios');

// Replace with your Hugging Face API Key
const apiKey = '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';

// The model you want to use
const model = 'stabilityai/stable-diffusion-3.5-large';

// Function to generate an image
const generateImage = async (prompt) => {
  try {
    const response = await axios.post(
      `https://api-inference.huggingface.co/models/${model}`,
      { inputs: prompt },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        responseType: 'arraybuffer', // Receive binary data

      }
    );

     // Convert binary response to base64
 const base64Image = Buffer.from(response.data, 'binary').toString('base64');
 return base64Image;
} catch (error) {
 console.error('Error generating image:', error.message);
 throw error;
}
};

// Export the function
module.exports = generateImage;
