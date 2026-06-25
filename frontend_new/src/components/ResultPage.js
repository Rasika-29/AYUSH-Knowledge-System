/*
// src/components/ResultPage.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import OcrResult from "./OCRResult"; // <-- import the OcrResult component

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // OCR text passed from UploadPage
  const text = location.state?.text || "No data";
  const handleAnalyzeText = async () => {
  try {
    const res = await fetch("http://localhost:5000/analyze_text", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: cleanedText }),
    });
    const data = await res.json();
    console.log(data.entities);
    setEntities(data.entities); // store in state
  } catch (err) {
    console.error(err);
  }
  };


  return (
    <div className="container">
      <h1>OCR Result</h1>
      <button onClick={() => navigate(-1)}>Back</button>

      
      {text && <OcrResult ocrText={text} />}
    </div>
  );
}



export default ResultPage;
*/

/*
// src/components/ResultPage.js
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // OCR / cleaned text coming from previous page
  const text = location.state?.text || "";

  // ✅ ADD THESE STATES
  const [cleanedText] = useState(text);   // for now OCR text = cleaned text
  const [entities, setEntities] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ NLP ANALYSIS
  const handleAnalyzeText = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanedText }),
      });

      const data = await res.json();
      setEntities(data.entities || []);
    } catch (err) {
      console.error(err);
      alert("NLP analysis failed");
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>OCR Result</h1>

      <button onClick={() => navigate(-1)}>Back</button>

      
      <div
        style={{
          marginTop: "20px",
          padding: "10px",
          border: "1px solid #ccc",
          height: "300px",
          overflowY: "scroll",
          whiteSpace: "pre-wrap",
        }}
      >
        {cleanedText || "No text available"}
      </div>

    
      <button
        onClick={handleAnalyzeText}
        disabled={loading}
        style={{ marginTop: "15px" }}
      >
        {loading ? "Analyzing..." : "Analyze Text (NLP)"}
      </button>

    
      {entities.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h2>Extracted Entities</h2>
          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th>Text</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {entities.map((ent, index) => (
                <tr key={index}>
                  <td>{ent.text}</td>
                  <td>{ent.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ResultPage;
*/

// src/components/ResultPage.js
/*
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import OcrResult from "./OCRResult";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // OCR text from UploadPage
  const ocrText = location.state?.text || "";

  return (
    <div className="container">
      <button onClick={() => navigate(-1)}>Back</button>

      {ocrText ? (
        <OcrResult ocrText={ocrText} />
      ) : (
        <p>No OCR text available</p>
      )}
    </div>
  );
}

export default ResultPage;
*/

/* WORKING CODE
// src/components/ResultPage.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import OcrResult from "./OCRResult";
import { FaArrowLeft, FaFileAlt } from "react-icons/fa";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // OCR text from UploadPage
  const ocrText = location.state?.text || "";

  return (
    <div style={styles.container}>
      
      <button style={styles.backButton} onClick={() => navigate(-1)}>
        <FaArrowLeft style={{ marginRight: "8px" }} /> Back
      </button>

      
      <h1 style={styles.heading}>
        <FaFileAlt style={{ marginRight: "10px", color: "#FF9800" }} />
        OCR Result
      </h1>
      <p style={styles.subtitle}>
        Here’s the extracted text from your uploaded PDF. You can review it or proceed to analysis.
      </p>

      
      {ocrText ? (
        <div style={styles.resultBox}>
          <OcrResult ocrText={ocrText} />
        </div>
      ) : (
        <p style={styles.noText}>⚠️ No OCR text available. Try uploading a PDF.</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "30px",
    backgroundColor: "#fdfdfd",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    textAlign: "center",
  },
  backButton: {
    padding: "10px 20px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    fontSize: "1rem",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "20px",
    transition: "all 0.3s",
  },
  heading: {
    fontSize: "2rem",
    color: "#FF9800",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  subtitle: {
    fontSize: "1rem",
    color: "#555",
    marginBottom: "25px",
  },
  resultBox: {
    maxHeight: "500px",
    overflowY: "auto",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    border: "1px solid #ddd",
    borderRadius: "10px",
    textAlign: "left",
    lineHeight: "1.6",
    whiteSpace: "pre-wrap",
  },
  noText: {
    color: "red",
    fontWeight: "bold",
  },
};

export default ResultPage;
*/

/* WORKING CODE */
/*
// src/components/ResultPage.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import OcrResult from "./OCRResult";
import { FaArrowLeft, FaFileAlt } from "react-icons/fa";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const ocrText = location.state?.text || "";

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>

        <div>
          <h1 style={styles.heading}>
            <FaFileAlt style={{ marginRight: "10px" }} />
            OCR & AI Analysis
          </h1>
          <p style={styles.subtitle}>
            Review extracted text and explore herbs, diseases, and treatments using AI.
          </p>
        </div>
      </div>

      <div style={styles.content}>
        {ocrText ? (
          <OcrResult ocrText={ocrText} />
        ) : (
          <div style={styles.emptyState}>
            ⚠️ No OCR text found. Please upload a PDF first.
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0fdf4, #e6fffa)",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },

  header: {
    maxWidth: "1100px",
    margin: "0 auto 30px auto",
    padding: "25px 30px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  backButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 16px",
    backgroundColor: "#2f855a",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.95rem",
    transition: "background 0.3s",
  },

  heading: {
    fontSize: "1.9rem",
    color: "#065f46",
    display: "flex",
    alignItems: "center",
    marginBottom: "5px",
  },

  subtitle: {
    fontSize: "1rem",
    color: "#4a5568",
  },

  content: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "30px",
    backgroundColor: "#ffffff",
    borderRadius: "18px",
    boxShadow: "0 12px 35px rgba(0,0,0,0.15)",
  },

  emptyState: {
    padding: "40px",
    textAlign: "center",
    fontSize: "1.1rem",
    color: "#c53030",
    backgroundColor: "#fff5f5",
    borderRadius: "12px",
    border: "1px solid #fed7d7",
  },
};

export default ResultPage;
*/
// src/components/ResultPage.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import OcrResult from "./OCRResult";
import { FaArrowLeft, FaFileAlt } from "react-icons/fa";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const ocrText = location.state?.text || "";

  return (
    <div style={styles.page}>
      {/* Top Header */}
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>

        <div>
          <h1 style={styles.heading}>
            <FaFileAlt style={{ marginRight: "10px" }} />
            OCR & AI Analysis
          </h1>
          <p style={styles.subtitle}>
            Review extracted text and explore herbs, diseases, and treatments using AI.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {ocrText ? (
          <OcrResult ocrText={ocrText} />
        ) : (
          <div style={styles.emptyState}>
            ⚠️ No OCR text found. Please upload a PDF first.
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0fdf4, #e6fffa)",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },

  header: {
    maxWidth: "1100px",
    margin: "0 auto 30px auto",
    padding: "25px 30px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  backButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 16px",
    backgroundColor: "#2f855a",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.95rem",
    transition: "background 0.3s",
  },

  heading: {
    fontSize: "1.9rem",
    color: "#065f46",
    display: "flex",
    alignItems: "center",
    marginBottom: "5px",
  },

  subtitle: {
    fontSize: "1rem",
    color: "#4a5568",
  },

  content: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "30px",
    backgroundColor: "#ffffff",
    borderRadius: "18px",
    boxShadow: "0 12px 35px rgba(0,0,0,0.15)",
  },

  emptyState: {
    padding: "40px",
    textAlign: "center",
    fontSize: "1.1rem",
    color: "#c53030",
    backgroundColor: "#fff5f5",
    borderRadius: "12px",
    border: "1px solid #fed7d7",
  },
};

export default ResultPage;
