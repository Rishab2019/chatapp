const express = require('express');
const cors = require('cors');
const generateImage = require('./generateImage'); // Adjust the path if needed

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(require('cors')());
app.use(require('dotenv').config());

// API Endpoint
app.post('/api/generate-image', async (req, res) => {
const { prompt } = req.body;

if (!prompt) {
 return res.status(400).json({ error: 'Prompt is required' });
}

try {
 const base64Image = await generateImage(prompt);

 // Return base64 image string with proper MIME type
 res.json({ image: `data:image/png;base64,${base64Image}` });
} catch (error) {
 console.error('Error in /generate-image:', error.message);
 res.status(500).json({ error: 'Failed to generate image' });
}
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
module.exports = app;
