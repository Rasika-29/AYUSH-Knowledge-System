// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import HomePage from "./components/HomePage";
import UploadPage from "./components/UploadPage";
import ResultPage from "./components/ResultPage";
import OcrResult from "./components/OCRResult";
import RecommendationPage from "./components/RecommendationPage"; // Adjust the path if inside a folder like ./pages
import Dashboard from "./components/Dashboard";
import SearchKnowledge from "./components/SearchKnowledge";
import Assistant from "./components/Assistant";
import Reports from "./components/Reports";
import Settings from "./components/Settings";

import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/result" element={<OcrResult ocrText={"Sample OCR text"} />} />
        <Route path="/recommendation" element={<RecommendationPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/search" element={<SearchKnowledge />} />
        

  <Route path="/assistant" element={<Assistant />} />
  <Route path="/reports" element={<Reports />} />
  <Route path="/settings" element={<Settings />} />


      </Routes>
    </Router>
  );
}

export default App;
