import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ImageGenerator from "./components/ImageGenerator";

const App = () => {
  return (
    <Router>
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
