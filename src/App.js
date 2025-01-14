import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ImageGenerator from "./components/ImageGenerator";
import { Helmet } from "react-helmet";

const App = () => {
  return (
    <Router>
      <Helmet>
        <title>Stable Diffusion App - AI Image Generator</title>
        <meta
          name="description"
          content="Generate stunning AI images using the Stable Diffusion App. Experience cutting-edge AI technology with our free text-to-image generator."
        />
        <meta
          name="keywords"
          content="AI image generator, Stable Diffusion, AI art, text-to-image, free AI tools, image creation"
        />
        <meta name="author" content="Your Name or Company" />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          background: "linear-gradient(135deg, #1e293b, #111827)",
          color: "#f9f9f9",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <header style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "36px", fontWeight: "600", color: "#ffffff" }}>
            Stable Diffusion App
          </h1>
        </header>
        <main
          style={{
            width: "100%",
            maxWidth: "600px",
            backgroundColor: "#2a2f3e",
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.4)",
            borderRadius: "12px",
            padding: "20px",
            color: "#f9f9f9",
          }}
        >
          <Routes>
            <Route path="/" element={<ImageGenerator />} />
          </Routes>
        </main>
        <footer
          style={{
            marginTop: "20px",
            fontSize: "14px",
            textAlign: "center",
            color: "#9ca3af",
          }}
        >
          © 2025 Stable Diffusion App. All rights reserved.
        </footer>
      </div>
    </Router>
  );
};

export default App;
