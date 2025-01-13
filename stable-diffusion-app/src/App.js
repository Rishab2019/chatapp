import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ImageGenerator from "./components/ImageGenerator";
import AppVersion from "./components/AppVersion";
import { Analytics } from "@vercel/analytics/react"
const App = () => {
    return (
        <Router>
            <div>
                <header>
                    <h1>Stable Diffusion App</h1>
                </header>
                <Routes>
                    <Route path="/" element={<ImageGenerator />} />
                    <Route path="/version" element={<AppVersion />} />
                </Routes>
                {/* Place Analytics here */}
                <Analytics />
            </div>
        </Router>
    
    );
};

export default App;
