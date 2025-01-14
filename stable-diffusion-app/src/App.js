import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import ImageGenerator from "./components/ImageGenerator";
import AppVersion from "./components/AppVersion";
import { Analytics } from "@vercel/analytics/react";
import "./App.css";

const App = () => {
    return (
        <Router>
            <div className="app-container">
                <header className="app-header">
                    <div className="logo">Stable Diffusion App</div>
                    <nav className="nav-links">
                        <Link to="/">Home</Link>
                        <Link to="/version">Version</Link>
                    </nav>
                </header>
                <main className="app-content">
                    <Routes>
                        <Route path="/" element={<ImageGenerator />} />
                        <Route path="/version" element={<AppVersion />} />
                    </Routes>
                </main>
                <footer className="app-footer">
                    <p>&copy; 2025 Stable Diffusion App. All rights reserved.</p>
                </footer>
                <Analytics />
            </div>
        </Router>
    );
};

export default App;
