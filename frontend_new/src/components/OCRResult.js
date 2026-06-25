/*

// src/components/OcrResult.js
import { useState } from "react";

function OcrResult({ ocrText }) { // <-- use prop
  const [cleanedText, setCleanedText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCleanText = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      if (data.cleaned_text) {
        setCleanedText(data.cleaned_text);
      } else {
        alert("Cleaning failed!");
      }
    } catch (err) {
      console.error(err);
      alert("Error cleaning text");
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h2>OCR Result</h2>
      <div
        style={{
          whiteSpace: "pre-wrap",
          maxHeight: "300px",
          overflowY: "scroll",
          border: "1px solid #ccc",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        {ocrText}
      </div>

      <button
        onClick={handleCleanText}
        disabled={loading}
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {loading ? "Cleaning..." : "Clean Text"}
      </button>

      {cleanedText && (
        <div style={{ marginTop: "20px" }}>
          <h2>Cleaned Text</h2>
          <div
            style={{
              whiteSpace: "pre-wrap",
              border: "1px solid green",
              padding: "10px",
            }}
          >
            {cleanedText}
          </div>
        </div>
      )}
    </div>
  );
}

export default OcrResult;
*/

/*
import { useState } from "react";

function OcrResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  // Clean Text
  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text);
    } catch (err) {
      console.error(err);
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  // NLP Analyze Text
  const handleAnalyzeText = async () => {
    const textToAnalyze = cleanedText || ocrText; // Use cleaned if available
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToAnalyze }),
      });
      const data = await res.json();
      setAnalysis(data);
    } catch (err) {
      console.error(err);
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <div className="container">
      <h2>OCR Result</h2>
      <div style={{ whiteSpace: "pre-wrap", border: "1px solid #ccc", padding: "10px", marginBottom: "10px", maxHeight: "300px", overflowY: "scroll" }}>
        {ocrText}
      </div>

      <button onClick={handleCleanText} disabled={loadingClean}>
        {loadingClean ? "Cleaning..." : "Clean Text"}
      </button>

      {cleanedText && (
        <div style={{ marginTop: "10px" }}>
          <h3>Cleaned Text:</h3>
          <div style={{ whiteSpace: "pre-wrap", border: "1px solid green", padding: "10px" }}>{cleanedText}</div>
          <button onClick={handleAnalyzeText} disabled={loadingAnalyze} style={{ marginTop: "10px" }}>
            {loadingAnalyze ? "Analyzing..." : "Analyze Text"}
          </button>
        </div>
      )}

      {analysis && (
        <div style={{ marginTop: "20px" }}>
          <h3>Named Entities:</h3>
          <ul>
            {analysis.entities.length > 0 ? (
              analysis.entities.map((e, idx) => <li key={idx}>{e.text} — {e.label}</li>)
            ) : (
              <li>No entities found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default OcrResult;
*/

/*
// src/components/OCRResult.js
import { useState } from "react";

function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  // Clean Text
  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text);
    } catch (err) {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  // Analyze Text (NLP)
  const handleAnalyzeText = async () => {
    const textToAnalyze = cleanedText || ocrText;
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToAnalyze }),
      });
      const data = await res.json();
      setAnalysis(data);
    } catch (err) {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <div className="container">
      <h2>OCR Result</h2>

      <div style={{
        whiteSpace: "pre-wrap",
        border: "1px solid #ccc",
        padding: "10px",
        maxHeight: "300px",
        overflowY: "scroll"
      }}>
        {ocrText}
      </div>

      <button onClick={handleCleanText} disabled={loadingClean}>
        {loadingClean ? "Cleaning..." : "Clean Text"}
      </button>

      {cleanedText && (
        <>
          <h3>Cleaned Text</h3>
          <div style={{
            whiteSpace: "pre-wrap",
            border: "1px solid green",
            padding: "10px"
          }}>
            {cleanedText}
          </div>

          <button
            onClick={handleAnalyzeText}
            disabled={loadingAnalyze}
            style={{ marginTop: "10px" }}
          >
            {loadingAnalyze ? "Analyzing..." : "Analyze Text"}
          </button>
        </>
      )}

      {analysis && (
        <>
          <h3>Named Entities</h3>
          <ul>
            {analysis.entities.length > 0
              ? analysis.entities.map((e, i) => (
                  <li key={i}>{e.text} — {e.label}</li>
                ))
              : <li>No entities found</li>}
          </ul>
        </>
      )}
    </div>
  );
}

export default OCRResult;
*/

/* WORKING CODE

import { useState } from "react";

function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  // Clean Text
  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text || ""); // fallback to empty string
    } catch (err) {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  // Analyze Text (NLP)
  const handleAnalyzeText = async () => {
    const textToAnalyze = cleanedText || ocrText;
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToAnalyze }),
      });
      const data = await res.json();
      setAnalysis(data || {}); // fallback to empty object
    } catch (err) {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <div className="container">
      <h2>OCR Result</h2>

      <div style={{
        whiteSpace: "pre-wrap",
        border: "1px solid #ccc",
        padding: "10px",
        maxHeight: "300px",
        overflowY: "scroll"
      }}>
        {ocrText || "No OCR text available"}
      </div>

      <button onClick={handleCleanText} disabled={loadingClean}>
        {loadingClean ? "Cleaning..." : "Clean Text"}
      </button>

      {cleanedText && (
        <>
          <h3>Cleaned Text</h3>
          <div style={{
            whiteSpace: "pre-wrap",
            border: "1px solid green",
            padding: "10px"
          }}>
            {cleanedText}
          </div>

          <button
            onClick={handleAnalyzeText}
            disabled={loadingAnalyze}
            style={{ marginTop: "10px" }}
          >
            {loadingAnalyze ? "Analyzing..." : "Analyze Text"}
          </button>
        </>
      )}

      {analysis && (
        <>
          <h3>Named Entities</h3>
          <ul>
            {analysis.entities && analysis.entities.length > 0
              ? analysis.entities.map((e, i) => (
                  <li key={i}>{e.text} — {e.label}</li>
                ))
              : <li>No entities found</li>}
          </ul>
        </>
      )}
    </div>
  );
}

export default OCRResult;
*/

/* WORKING CODE
import { useState } from "react";

function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  // Clean Text
  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text || "");
    } catch (err) {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  // Analyze Text (NLP)
  const handleAnalyzeText = async () => {
    const textToAnalyze = cleanedText || ocrText;
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToAnalyze }),
      });
      const data = await res.json();
      setAnalysis(data || {});
    } catch (err) {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <div className="container">
      <h2>OCR Result</h2>

      <div
        style={{
          whiteSpace: "pre-wrap",
          border: "1px solid #ccc",
          padding: "10px",
          maxHeight: "300px",
          overflowY: "scroll",
        }}
      >
        {ocrText || "No OCR text available"}
      </div>

      <button onClick={handleCleanText} disabled={loadingClean}>
        {loadingClean ? "Cleaning..." : "Clean Text"}
      </button>

      {cleanedText && (
        <>
          <h3>Cleaned Text</h3>
          <div
            style={{
              whiteSpace: "pre-wrap",
              border: "1px solid green",
              padding: "10px",
            }}
          >
            {cleanedText}
          </div>

          <button
            onClick={handleAnalyzeText}
            disabled={loadingAnalyze}
            style={{ marginTop: "10px" }}
          >
            {loadingAnalyze ? "Analyzing..." : "Analyze Text"}
          </button>
        </>
      )}

      {analysis && (
        <>
          
          <h3>Named Entities</h3>
          <ul>
            {analysis.entities && analysis.entities.length > 0 ? (
              analysis.entities.map((e, i) => (
                <li key={i}>
                  {e.text} — {e.label}
                </li>
              ))
            ) : (
              <li>No entities found</li>
            )}
          </ul>

       
          {analysis?.relations && analysis.relations.length > 0 && (
            <>
              <h3>Herb–Disease Relationships</h3>
              <table border="1" cellPadding="8">
                <thead>
                  <tr>
                    <th>Herb</th>
                    <th>Disease</th>
                    <th>Treatment</th>
                    <th>Context</th>
                    <th>Sentence</th>
                  </tr>
                </thead>
                <tbody>
                  {analysis.relations.map((r, i) => (
                    <tr key={i}>
                      <td>{r.herb}</td>
                      <td>{r.disease}</td>
                      <td>{r.treatment || "-"}</td>
                      <td>{r.context}</td>
                      <td>{r.sentence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default OCRResult;
*/
/*
import { useState } from "react";

function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text || "");
    } catch {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  const handleAnalyzeText = async () => {
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanedText || ocrText }),
      });
      const data = await res.json();
      setAnalysis(data || {});
    } catch {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          font-family: Inter, system-ui, sans-serif;
        }

        .ocr-page {
          background: linear-gradient(135deg, #f5f7fa, #e4ecf5);
          min-height: 100vh;
          padding: 40px;
        }

        .ocr-card {
          background: #ffffff;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 24px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
        }

        h2 {
          margin-bottom: 12px;
          color: #1e293b;
        }

        h3 {
          margin-top: 20px;
          margin-bottom: 10px;
          color: #334155;
        }

        .text-box {
          background: #f8fafc;
          border-radius: 12px;
          padding: 16px;
          max-height: 280px;
          overflow-y: auto;
          white-space: pre-wrap;
          font-size: 14px;
          color: #0f172a;
          line-height: 1.6;
        }

        .text-box.success {
          background: #ecfdf5;
          border-left: 4px solid #10b981;
        }

        .actions {
          margin-top: 16px;
          display: flex;
          gap: 12px;
        }

        button {
          border: none;
          padding: 12px 20px;
          border-radius: 10px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        button.primary {
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          color: white;
        }

        button.secondary {
          background: linear-gradient(135deg, #22c55e, #16a34a);
          color: white;
        }

        button:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
        }

        .entity-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .entity-chip {
          background: #e0e7ff;
          color: #1e3a8a;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 13px;
        }

        .entity-chip small {
          margin-left: 6px;
          opacity: 0.7;
        }

        .table-wrap {
          overflow-x: auto;
          margin-top: 10px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th {
          background: #f1f5f9;
          padding: 10px;
          text-align: left;
          font-size: 13px;
        }

        td {
          padding: 10px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 13px;
        }

        tr:hover {
          background: #f8fafc;
        }

        .muted {
          color: #64748b;
          font-size: 14px;
        }
      `}</style>

      <div className="ocr-page">
        <div className="ocr-card">
          <h2>📄 OCR Extracted Text</h2>
          <div className="text-box">{ocrText || "No text detected"}</div>

          <div className="actions">
            <button
              className="primary"
              onClick={handleCleanText}
              disabled={loadingClean}
            >
              {loadingClean ? "Cleaning..." : "✨ Clean Text"}
            </button>
          </div>
        </div>

        {cleanedText && (
          <div className="ocr-card">
            <h2>🧹 Cleaned Text</h2>
            <div className="text-box success">{cleanedText}</div>

            <div className="actions">
              <button
                className="secondary"
                onClick={handleAnalyzeText}
                disabled={loadingAnalyze}
              >
                {loadingAnalyze ? "Analyzing..." : "🔍 Analyze Text"}
              </button>
            </div>
          </div>
        )}

        {analysis && (
          <div className="ocr-card">
            <h2>🧠 Analysis Results</h2>

            <h3>Named Entities</h3>
            <div className="entity-wrap">
              {analysis.entities?.length ? (
                analysis.entities.map((e, i) => (
                  <span key={i} className="entity-chip">
                    {e.text} <small>{e.label}</small>
                  </span>
                ))
              ) : (
                <p className="muted">No entities found</p>
              )}
            </div>

            {analysis.relations?.length > 0 && (
              <>
                <h3>Herb–Disease Relationships</h3>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Herb</th>
                        <th>Disease</th>
                        <th>Treatment</th>
                        <th>Context</th>
                        <th>Sentence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.relations.map((r, i) => (
                        <tr key={i}>
                          <td>{r.herb}</td>
                          <td>{r.disease}</td>
                          <td>{r.treatment || "-"}</td>
                          <td>{r.context}</td>
                          <td>{r.sentence}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default OCRResult;
*/

/*
import { useState } from "react";

function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text || "");
    } catch {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  const handleAnalyzeText = async () => {
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanedText || ocrText }),
      });
      const data = await res.json();
      setAnalysis(data || {});
    } catch {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          font-family: Inter, system-ui, sans-serif;
        }

        .ocr-page {
          background: linear-gradient(135deg, #f5f7fa, #e4ecf5);
          min-height: 100vh;
          padding: 40px;
        }

        .ocr-card {
          background: #ffffff;
          border-radius: 18px;
          padding: 28px;
          margin-bottom: 28px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.1);
        }

        h2 {
          color: #1e293b;
          margin-bottom: 14px;
        }

        h3 {
          margin-top: 26px;
          margin-bottom: 14px;
          color: #334155;
        }

        .text-box {
          background: #f9fafb;
          border-radius: 14px;
          padding: 18px;
          max-height: 280px;
          overflow-y: auto;
          white-space: pre-wrap;
          font-size: 14.5px;
          line-height: 1.7;
          color: #0f172a;
          border: 1px solid #e5e7eb;
        }

        .text-box.success {
          background: #ecfdf5;
          border-left: 5px solid #10b981;
        }

        .actions {
          margin-top: 18px;
          display: flex;
          gap: 14px;
        }

        button {
          border: none;
          padding: 13px 22px;
          border-radius: 12px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        button.primary {
          background: linear-gradient(135deg, #6366f1, #4338ca);
          color: white;
        }

        button.secondary {
          background: linear-gradient(135deg, #22c55e, #15803d);
          color: white;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(0,0,0,0.2);
        }

        // ===== NAMED ENTITY KNOWLEDGE PANEL ===== 

        .entity-panel {
          display: grid;
          gap: 20px;
          margin-top: 16px;
        }

        .entity-group {
          background: #f8fafc;
          border-radius: 16px;
          padding: 18px;
          border: 1px solid #e5e7eb;
        }

        .entity-group-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .entity-label {
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #0f172a;
        }

        .entity-count {
          background: #1e293b;
          color: white;
          padding: 4px 12px;
          border-radius: 999px;
          font-size: 12px;
        }

        .entity-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .entity-item {
          background: white;
          border: 1px solid #c7d2fe;
          color: #1e3a8a;
          padding: 8px 14px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 500;
          box-shadow: 0 2px 6px rgba(0,0,0,0.08);
        }

        // === PRIORITY COLORS === 

        .entity-group.herb {
          border-left: 6px solid #10b981;
        }

        .entity-group.disease {
          border-left: 6px solid #ef4444;
        }

        .entity-group.treatment {
          border-left: 6px solid #3b82f6;
        }

        .entity-group.herb .entity-label::before {
          content: "🌿 ";
        }

        .entity-group.disease .entity-label::before {
          content: "🦠 ";
        }

        .entity-group.treatment .entity-label::before {
          content: "💊 ";
        }

        // ===== RELATION TABLE ===== 

        .table-wrap {
          overflow-x: auto;
          margin-top: 12px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th {
          background: #f1f5f9;
          padding: 10px;
          font-size: 13px;
          text-align: left;
        }

        td {
          padding: 10px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 13px;
        }

        tr:hover {
          background: #f8fafc;
        }

        .muted {
          color: #64748b;
          font-size: 14px;
        }
      `}</style>

      <div className="ocr-page">
        <div className="ocr-card">
          <h2>📄 OCR Extracted Text</h2>
          <div className="text-box">{ocrText || "No text detected"}</div>
          <div className="actions">
            <button className="primary" onClick={handleCleanText} disabled={loadingClean}>
              {loadingClean ? "Cleaning..." : "✨ Clean Text"}
            </button>
          </div>
        </div>

        {cleanedText && (
          <div className="ocr-card">
            <h2>🧹 Cleaned Text</h2>
            <div className="text-box success">{cleanedText}</div>
            <div className="actions">
              <button className="secondary" onClick={handleAnalyzeText} disabled={loadingAnalyze}>
                {loadingAnalyze ? "Analyzing..." : "🔍 Analyze Text"}
              </button>
            </div>
          </div>
        )}

        {analysis && (
          <div className="ocr-card">
            <h2>🧠 Analysis Results</h2>

            <h3>🔎 Named Entity Recognition (NER)</h3>

            {analysis.entities?.length ? (
              <div className="entity-panel">
                {Object.entries(
                  analysis.entities.reduce((acc, e) => {
                    const label = (e.label || "OTHER").toLowerCase();
                    acc[label] = acc[label] || new Set();
                    acc[label].add(e.text);
                    return acc;
                  }, {})
                ).map(([label, values], i) => (
                  <div key={i} className={`entity-group ${label}`}>
                    <div className="entity-group-header">
                      <span className="entity-label">{label}</span>
                      <span className="entity-count">{values.size}</span>
                    </div>

                    <div className="entity-list">
                      {[...values].map((val, idx) => (
                        <span key={idx} className="entity-item">{val}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="muted">No entities found</p>
            )}

            {analysis.relations?.length > 0 && (
              <>
                <h3>🌿 Herb–Disease Relationships</h3>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Herb</th>
                        <th>Disease</th>
                        <th>Treatment</th>
                        <th>Context</th>
                        <th>Sentence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.relations.map((r, i) => (
                        <tr key={i}>
                          <td>{r.herb}</td>
                          <td>{r.disease}</td>
                          <td>{r.treatment || "-"}</td>
                          <td>{r.context}</td>
                          <td>{r.sentence}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default OCRResult;
*/


/*

// src/components/OcrResult.js
import { useState } from "react";

function OcrResult({ ocrText }) { // <-- use prop
  const [cleanedText, setCleanedText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCleanText = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      if (data.cleaned_text) {
        setCleanedText(data.cleaned_text);
      } else {
        alert("Cleaning failed!");
      }
    } catch (err) {
      console.error(err);
      alert("Error cleaning text");
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h2>OCR Result</h2>
      <div
        style={{
          whiteSpace: "pre-wrap",
          maxHeight: "300px",
          overflowY: "scroll",
          border: "1px solid #ccc",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        {ocrText}
      </div>

      <button
        onClick={handleCleanText}
        disabled={loading}
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {loading ? "Cleaning..." : "Clean Text"}
      </button>

      {cleanedText && (
        <div style={{ marginTop: "20px" }}>
          <h2>Cleaned Text</h2>
          <div
            style={{
              whiteSpace: "pre-wrap",
              border: "1px solid green",
              padding: "10px",
            }}
          >
            {cleanedText}
          </div>
        </div>
      )}
    </div>
  );
}

export default OcrResult;
*/

/*
import { useState } from "react";

function OcrResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  // Clean Text
  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text);
    } catch (err) {
      console.error(err);
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  // NLP Analyze Text
  const handleAnalyzeText = async () => {
    const textToAnalyze = cleanedText || ocrText; // Use cleaned if available
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToAnalyze }),
      });
      const data = await res.json();
      setAnalysis(data);
    } catch (err) {
      console.error(err);
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <div className="container">
      <h2>OCR Result</h2>
      <div style={{ whiteSpace: "pre-wrap", border: "1px solid #ccc", padding: "10px", marginBottom: "10px", maxHeight: "300px", overflowY: "scroll" }}>
        {ocrText}
      </div>

      <button onClick={handleCleanText} disabled={loadingClean}>
        {loadingClean ? "Cleaning..." : "Clean Text"}
      </button>

      {cleanedText && (
        <div style={{ marginTop: "10px" }}>
          <h3>Cleaned Text:</h3>
          <div style={{ whiteSpace: "pre-wrap", border: "1px solid green", padding: "10px" }}>{cleanedText}</div>
          <button onClick={handleAnalyzeText} disabled={loadingAnalyze} style={{ marginTop: "10px" }}>
            {loadingAnalyze ? "Analyzing..." : "Analyze Text"}
          </button>
        </div>
      )}

      {analysis && (
        <div style={{ marginTop: "20px" }}>
          <h3>Named Entities:</h3>
          <ul>
            {analysis.entities.length > 0 ? (
              analysis.entities.map((e, idx) => <li key={idx}>{e.text} — {e.label}</li>)
            ) : (
              <li>No entities found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default OcrResult;
*/

/*
// src/components/OCRResult.js
import { useState } from "react";

function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  // Clean Text
  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text);
    } catch (err) {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  // Analyze Text (NLP)
  const handleAnalyzeText = async () => {
    const textToAnalyze = cleanedText || ocrText;
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToAnalyze }),
      });
      const data = await res.json();
      setAnalysis(data);
    } catch (err) {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <div className="container">
      <h2>OCR Result</h2>

      <div style={{
        whiteSpace: "pre-wrap",
        border: "1px solid #ccc",
        padding: "10px",
        maxHeight: "300px",
        overflowY: "scroll"
      }}>
        {ocrText}
      </div>

      <button onClick={handleCleanText} disabled={loadingClean}>
        {loadingClean ? "Cleaning..." : "Clean Text"}
      </button>

      {cleanedText && (
        <>
          <h3>Cleaned Text</h3>
          <div style={{
            whiteSpace: "pre-wrap",
            border: "1px solid green",
            padding: "10px"
          }}>
            {cleanedText}
          </div>

          <button
            onClick={handleAnalyzeText}
            disabled={loadingAnalyze}
            style={{ marginTop: "10px" }}
          >
            {loadingAnalyze ? "Analyzing..." : "Analyze Text"}
          </button>
        </>
      )}

      {analysis && (
        <>
          <h3>Named Entities</h3>
          <ul>
            {analysis.entities.length > 0
              ? analysis.entities.map((e, i) => (
                  <li key={i}>{e.text} — {e.label}</li>
                ))
              : <li>No entities found</li>}
          </ul>
        </>
      )}
    </div>
  );
}

export default OCRResult;
*/

/* WORKING CODE

import { useState } from "react";

function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  // Clean Text
  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text || ""); // fallback to empty string
    } catch (err) {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  // Analyze Text (NLP)
  const handleAnalyzeText = async () => {
    const textToAnalyze = cleanedText || ocrText;
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToAnalyze }),
      });
      const data = await res.json();
      setAnalysis(data || {}); // fallback to empty object
    } catch (err) {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <div className="container">
      <h2>OCR Result</h2>

      <div style={{
        whiteSpace: "pre-wrap",
        border: "1px solid #ccc",
        padding: "10px",
        maxHeight: "300px",
        overflowY: "scroll"
      }}>
        {ocrText || "No OCR text available"}
      </div>

      <button onClick={handleCleanText} disabled={loadingClean}>
        {loadingClean ? "Cleaning..." : "Clean Text"}
      </button>

      {cleanedText && (
        <>
          <h3>Cleaned Text</h3>
          <div style={{
            whiteSpace: "pre-wrap",
            border: "1px solid green",
            padding: "10px"
          }}>
            {cleanedText}
          </div>

          <button
            onClick={handleAnalyzeText}
            disabled={loadingAnalyze}
            style={{ marginTop: "10px" }}
          >
            {loadingAnalyze ? "Analyzing..." : "Analyze Text"}
          </button>
        </>
      )}

      {analysis && (
        <>
          <h3>Named Entities</h3>
          <ul>
            {analysis.entities && analysis.entities.length > 0
              ? analysis.entities.map((e, i) => (
                  <li key={i}>{e.text} — {e.label}</li>
                ))
              : <li>No entities found</li>}
          </ul>
        </>
      )}
    </div>
  );
}

export default OCRResult;
*/

/* WORKING CODE
import { useState } from "react";

function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  // Clean Text
  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text || "");
    } catch (err) {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  // Analyze Text (NLP)
  const handleAnalyzeText = async () => {
    const textToAnalyze = cleanedText || ocrText;
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToAnalyze }),
      });
      const data = await res.json();
      setAnalysis(data || {});
    } catch (err) {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <div className="container">
      <h2>OCR Result</h2>

      <div
        style={{
          whiteSpace: "pre-wrap",
          border: "1px solid #ccc",
          padding: "10px",
          maxHeight: "300px",
          overflowY: "scroll",
        }}
      >
        {ocrText || "No OCR text available"}
      </div>

      <button onClick={handleCleanText} disabled={loadingClean}>
        {loadingClean ? "Cleaning..." : "Clean Text"}
      </button>

      {cleanedText && (
        <>
          <h3>Cleaned Text</h3>
          <div
            style={{
              whiteSpace: "pre-wrap",
              border: "1px solid green",
              padding: "10px",
            }}
          >
            {cleanedText}
          </div>

          <button
            onClick={handleAnalyzeText}
            disabled={loadingAnalyze}
            style={{ marginTop: "10px" }}
          >
            {loadingAnalyze ? "Analyzing..." : "Analyze Text"}
          </button>
        </>
      )}

      {analysis && (
        <>
          
          <h3>Named Entities</h3>
          <ul>
            {analysis.entities && analysis.entities.length > 0 ? (
              analysis.entities.map((e, i) => (
                <li key={i}>
                  {e.text} — {e.label}
                </li>
              ))
            ) : (
              <li>No entities found</li>
            )}
          </ul>

       
          {analysis?.relations && analysis.relations.length > 0 && (
            <>
              <h3>Herb–Disease Relationships</h3>
              <table border="1" cellPadding="8">
                <thead>
                  <tr>
                    <th>Herb</th>
                    <th>Disease</th>
                    <th>Treatment</th>
                    <th>Context</th>
                    <th>Sentence</th>
                  </tr>
                </thead>
                <tbody>
                  {analysis.relations.map((r, i) => (
                    <tr key={i}>
                      <td>{r.herb}</td>
                      <td>{r.disease}</td>
                      <td>{r.treatment || "-"}</td>
                      <td>{r.context}</td>
                      <td>{r.sentence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default OCRResult;
*/
/*
import { useState } from "react";

function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text || "");
    } catch {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  const handleAnalyzeText = async () => {
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanedText || ocrText }),
      });
      const data = await res.json();
      setAnalysis(data || {});
    } catch {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          font-family: Inter, system-ui, sans-serif;
        }

        .ocr-page {
          background: linear-gradient(135deg, #f5f7fa, #e4ecf5);
          min-height: 100vh;
          padding: 40px;
        }

        .ocr-card {
          background: #ffffff;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 24px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
        }

        h2 {
          margin-bottom: 12px;
          color: #1e293b;
        }

        h3 {
          margin-top: 20px;
          margin-bottom: 10px;
          color: #334155;
        }

        .text-box {
          background: #f8fafc;
          border-radius: 12px;
          padding: 16px;
          max-height: 280px;
          overflow-y: auto;
          white-space: pre-wrap;
          font-size: 14px;
          color: #0f172a;
          line-height: 1.6;
        }

        .text-box.success {
          background: #ecfdf5;
          border-left: 4px solid #10b981;
        }

        .actions {
          margin-top: 16px;
          display: flex;
          gap: 12px;
        }

        button {
          border: none;
          padding: 12px 20px;
          border-radius: 10px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        button.primary {
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          color: white;
        }

        button.secondary {
          background: linear-gradient(135deg, #22c55e, #16a34a);
          color: white;
        }

        button:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
        }

        .entity-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .entity-chip {
          background: #e0e7ff;
          color: #1e3a8a;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 13px;
        }

        .entity-chip small {
          margin-left: 6px;
          opacity: 0.7;
        }

        .table-wrap {
          overflow-x: auto;
          margin-top: 10px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th {
          background: #f1f5f9;
          padding: 10px;
          text-align: left;
          font-size: 13px;
        }

        td {
          padding: 10px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 13px;
        }

        tr:hover {
          background: #f8fafc;
        }

        .muted {
          color: #64748b;
          font-size: 14px;
        }
      `}</style>

      <div className="ocr-page">
        <div className="ocr-card">
          <h2>📄 OCR Extracted Text</h2>
          <div className="text-box">{ocrText || "No text detected"}</div>

          <div className="actions">
            <button
              className="primary"
              onClick={handleCleanText}
              disabled={loadingClean}
            >
              {loadingClean ? "Cleaning..." : "✨ Clean Text"}
            </button>
          </div>
        </div>

        {cleanedText && (
          <div className="ocr-card">
            <h2>🧹 Cleaned Text</h2>
            <div className="text-box success">{cleanedText}</div>

            <div className="actions">
              <button
                className="secondary"
                onClick={handleAnalyzeText}
                disabled={loadingAnalyze}
              >
                {loadingAnalyze ? "Analyzing..." : "🔍 Analyze Text"}
              </button>
            </div>
          </div>
        )}

        {analysis && (
          <div className="ocr-card">
            <h2>🧠 Analysis Results</h2>

            <h3>Named Entities</h3>
            <div className="entity-wrap">
              {analysis.entities?.length ? (
                analysis.entities.map((e, i) => (
                  <span key={i} className="entity-chip">
                    {e.text} <small>{e.label}</small>
                  </span>
                ))
              ) : (
                <p className="muted">No entities found</p>
              )}
            </div>

            {analysis.relations?.length > 0 && (
              <>
                <h3>Herb–Disease Relationships</h3>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Herb</th>
                        <th>Disease</th>
                        <th>Treatment</th>
                        <th>Context</th>
                        <th>Sentence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.relations.map((r, i) => (
                        <tr key={i}>
                          <td>{r.herb}</td>
                          <td>{r.disease}</td>
                          <td>{r.treatment || "-"}</td>
                          <td>{r.context}</td>
                          <td>{r.sentence}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default OCRResult;
*/

/* WORKING CODE 
import { useState } from "react";

function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text || "");
    } catch {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  const handleAnalyzeText = async () => {
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanedText || ocrText }),
      });
      const data = await res.json();
      setAnalysis(data || {});
    } catch {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          font-family: Inter, system-ui, sans-serif;
        }

        .ocr-page {
          background: linear-gradient(135deg, #f5f7fa, #e4ecf5);
          min-height: 100vh;
          padding: 40px;
        }

        .ocr-card {
          background: #ffffff;
          border-radius: 18px;
          padding: 28px;
          margin-bottom: 28px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.1);
        }

        h2 {
          color: #1e293b;
          margin-bottom: 14px;
        }

        h3 {
          margin-top: 26px;
          margin-bottom: 14px;
          color: #334155;
        }

        .text-box {
          background: #f9fafb;
          border-radius: 14px;
          padding: 18px;
          max-height: 280px;
          overflow-y: auto;
          white-space: pre-wrap;
          font-size: 14.5px;
          line-height: 1.7;
          color: #0f172a;
          border: 1px solid #e5e7eb;
        }

        .text-box.success {
          background: #ecfdf5;
          border-left: 5px solid #10b981;
        }

        .actions {
          margin-top: 18px;
          display: flex;
          gap: 14px;
        }

        button {
          border: none;
          padding: 13px 22px;
          border-radius: 12px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        button.primary {
          background: linear-gradient(135deg, #6366f1, #4338ca);
          color: white;
        }

        button.secondary {
          background: linear-gradient(135deg, #22c55e, #15803d);
          color: white;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(0,0,0,0.2);
        }

        // ===== NAMED ENTITY KNOWLEDGE PANEL ===== 

        .entity-panel {
          display: grid;
          gap: 20px;
          margin-top: 16px;
        }

        .entity-group {
          background: #f8fafc;
          border-radius: 16px;
          padding: 18px;
          border: 1px solid #e5e7eb;
        }

        .entity-group-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .entity-label {
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #0f172a;
        }

        .entity-count {
          background: #1e293b;
          color: white;
          padding: 4px 12px;
          border-radius: 999px;
          font-size: 12px;
        }

        .entity-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .entity-item {
          background: white;
          border: 1px solid #c7d2fe;
          color: #1e3a8a;
          padding: 8px 14px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 500;
          box-shadow: 0 2px 6px rgba(0,0,0,0.08);
        }

        // === PRIORITY COLORS === //

        .entity-group.herb {
          border-left: 6px solid #10b981;
        }

        .entity-group.disease {
          border-left: 6px solid #ef4444;
        }

        .entity-group.treatment {
          border-left: 6px solid #3b82f6;
        }

        .entity-group.herb .entity-label::before {
          content: "🌿 ";
        }

        .entity-group.disease .entity-label::before {
          content: "🦠 ";
        }

        .entity-group.treatment .entity-label::before {
          content: "💊 ";
        }

        // ===== RELATION TABLE ===== //

        .table-wrap {
          overflow-x: auto;
          margin-top: 12px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th {
          background: #f1f5f9;
          padding: 10px;
          font-size: 13px;
          text-align: left;
        }

        td {
          padding: 10px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 13px;
        }

        tr:hover {
          background: #f8fafc;
        }

        .muted {
          color: #64748b;
          font-size: 14px;
        }
      `}</style>

      <div className="ocr-page">
        <div className="ocr-card">
          <h2>📄 OCR Extracted Text</h2>
          <div className="text-box">{ocrText || "No text detected"}</div>
          <div className="actions">
            <button className="primary" onClick={handleCleanText} disabled={loadingClean}>
              {loadingClean ? "Cleaning..." : "✨ Clean Text"}
            </button>
          </div>
        </div>

        {cleanedText && (
          <div className="ocr-card">
            <h2>🧹 Cleaned Text</h2>
            <div className="text-box success">{cleanedText}</div>
            <div className="actions">
              <button className="secondary" onClick={handleAnalyzeText} disabled={loadingAnalyze}>
                {loadingAnalyze ? "Analyzing..." : "🔍 Analyze Text"}
              </button>
            </div>
          </div>
        )}

        {analysis && (
          <div className="ocr-card">
            <h2>🧠 Analysis Results</h2>

            <h3>🔎 Named Entity Recognition (NER)</h3>

            {analysis.entities?.length ? (
              <div className="entity-panel">
                {Object.entries(
                  analysis.entities.reduce((acc, e) => {
                    const label = (e.label || "OTHER").toLowerCase();
                    acc[label] = acc[label] || new Set();
                    acc[label].add(e.text);
                    return acc;
                  }, {})
                ).map(([label, values], i) => (
                  <div key={i} className={`entity-group ${label}`}>
                    <div className="entity-group-header">
                      <span className="entity-label">{label}</span>
                      <span className="entity-count">{values.size}</span>
                    </div>

                    <div className="entity-list">
                      {[...values].map((val, idx) => (
                        <span key={idx} className="entity-item">{val}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="muted">No entities found</p>
            )}

            {analysis.relations?.length > 0 && (
              <>
                <h3>🌿 Herb–Disease Relationships</h3>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Herb</th>
                        <th>Disease</th>
                        <th>Treatment</th>
                        <th>Context</th>
                        <th>Sentence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.relations.map((r, i) => (
                        <tr key={i}>
                          <td>{r.herb}</td>
                          <td>{r.disease}</td>
                          <td>{r.treatment || "-"}</td>
                          <td>{r.context}</td>
                          <td>{r.sentence}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default OCRResult;
*/

import { useState } from "react";
import KnowledgeGraph from "./KnowledgeGraph";
import { useNavigate } from "react-router-dom";



function OCRResult({ ocrText }) {
  const [cleanedText, setCleanedText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [translatedEntities, setTranslatedEntities] = useState({});
  const [loadingClean, setLoadingClean] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);
  const [graphData, setGraphData] = useState(null);
  const navigate = useNavigate();



  const handleCleanText = async () => {
    setLoadingClean(true);
    try {
      const res = await fetch("http://localhost:5000/clean_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ocrText }),
      });
      const data = await res.json();
      setCleanedText(data.cleaned_text || "");
    } catch {
      alert("Error cleaning text");
    }
    setLoadingClean(false);
  };

  const translateEntities = async (entities) => {
    try {
      const res = await fetch("http://localhost:5000/translate_entities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entities }),
      });

      const data = await res.json();

      const translationMap = {};
      data.results.forEach((item) => {
        translationMap[item.original] = item.english;
      });

      setTranslatedEntities(translationMap);
    } catch (error) {
      console.error("Translation error:", error);
    }
  };

  const handleAnalyzeText = async () => {
    setLoadingAnalyze(true);
    try {
      const res = await fetch("http://localhost:5000/analyze_text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanedText || ocrText }),
      });

      const data = await res.json();
      setAnalysis(data || {});

      // Extract unique entity texts
      const uniqueEntities = [
        ...new Set((data.entities || []).map((e) => e.text)),
      ];

      if (uniqueEntities.length > 0) {
        await translateEntities(uniqueEntities);
      }
    } catch {
      alert("Error analyzing text");
    }
    setLoadingAnalyze(false);
  };

  const generateGraph = async () => {
    console.log("ANALYSIS OBJECT:", analysis);
    console.log("RELATIONS:", analysis?.relations);

    try {
      const res = await fetch("http://localhost:5000/generate_graph", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ relations: analysis.relations }),
      });

      const data = await res.json();
      console.log("GRAPH DATA RETURNED:", data);

      setGraphData(data); 
    } catch (error) {
      alert("Error generating graph");
    }
  };



  return (
    <>
      <style>{`
        * { box-sizing: border-box; font-family: Inter, system-ui, sans-serif; }
        .ocr-page { background: linear-gradient(135deg, #f5f7fa, #e4ecf5); min-height: 100vh; padding: 40px; }
        .ocr-card { background: #ffffff; border-radius: 18px; padding: 28px; margin-bottom: 28px; box-shadow: 0 15px 40px rgba(0,0,0,0.1); }
        h2 { color: #1e293b; margin-bottom: 14px; }
        h3 { margin-top: 26px; margin-bottom: 14px; color: #334155; }
        .text-box { background: #f9fafb; border-radius: 14px; padding: 18px; max-height: 280px; overflow-y: auto; white-space: pre-wrap; font-size: 14.5px; line-height: 1.7; color: #0f172a; border: 1px solid #e5e7eb; }
        .text-box.success { background: #ecfdf5; border-left: 5px solid #10b981; }
        .actions { margin-top: 18px; display: flex; gap: 14px; }
        button { border: none; padding: 13px 22px; border-radius: 12px; font-size: 14px; cursor: pointer; transition: all 0.25s ease; }
        button.primary { background: linear-gradient(135deg, #6366f1, #4338ca); color: white; }
        button.secondary { background: linear-gradient(135deg, #22c55e, #15803d); color: white; }
        button:disabled { opacity: 0.6; cursor: not-allowed; }
        button:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 10px 22px rgba(0,0,0,0.2); }

        .entity-panel { display: grid; gap: 20px; margin-top: 16px; }
        .entity-group { background: #f8fafc; border-radius: 16px; padding: 18px; border: 1px solid #e5e7eb; }
        .entity-group-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
        .entity-label { font-weight: 700; font-size: 13px; letter-spacing: 0.05em; text-transform: uppercase; color: #0f172a; }
        .entity-count { background: #1e293b; color: white; padding: 4px 12px; border-radius: 999px; font-size: 12px; }
        .entity-list { display: flex; flex-wrap: wrap; gap: 10px; }
        .entity-item { background: white; border: 1px solid #c7d2fe; color: #1e3a8a; padding: 8px 14px; border-radius: 12px; font-size: 14px; font-weight: 500; box-shadow: 0 2px 6px rgba(0,0,0,0.08); }

        .entity-group.herb { border-left: 6px solid #10b981; }
        .entity-group.disease { border-left: 6px solid #ef4444; }
        .entity-group.treatment { border-left: 6px solid #3b82f6; }

        .entity-group.herb .entity-label::before { content: "🌿 "; }
        .entity-group.disease .entity-label::before { content: "🦠 "; }
        .entity-group.treatment .entity-label::before { content: "💊 "; }

        .table-wrap { overflow-x: auto; margin-top: 12px; }
        table { width: 100%; border-collapse: collapse; }
        th { background: #f1f5f9; padding: 10px; font-size: 13px; text-align: left; }
        td { padding: 10px; border-bottom: 1px solid #e5e7eb; font-size: 13px; }
        tr:hover { background: #f8fafc; }
        .muted { color: #64748b; font-size: 14px; }
        .translation { color: #64748b; margin-left: 6px; font-size: 13px; }
      `}</style>

      <div className="ocr-page">
        <div className="ocr-card">
          <h2>📄 OCR Extracted Text</h2>
          <div className="text-box">{ocrText || "No text detected"}</div>
          <div className="actions">
            <button className="primary" onClick={handleCleanText} disabled={loadingClean}>
              {loadingClean ? "Cleaning..." : "✨ Clean Text"}
            </button>
          </div>
        </div>

        {cleanedText && (
          <div className="ocr-card">
            <h2>🧹 Cleaned Text</h2>
            <div className="text-box success">{cleanedText}</div>
            <div className="actions">
              <button className="secondary" onClick={handleAnalyzeText} disabled={loadingAnalyze}>
                {loadingAnalyze ? "Analyzing..." : "🔍 Analyze Text"}
              </button>
            </div>
          </div>
        )}

        {analysis && (
          <div className="ocr-card">
            <h2>🧠 Analysis Results</h2>
            <h3>🔎 Named Entity Recognition (NER)</h3>

            {analysis.entities?.length ? (
              <div className="entity-panel">
                {Object.entries(
                  analysis.entities.reduce((acc, e) => {
                    const label = (e.label || "OTHER").toLowerCase();
                    acc[label] = acc[label] || new Set();
                    acc[label].add(e.text);
                    return acc;
                  }, {})
                ).map(([label, values], i) => (
                  <div key={i} className={`entity-group ${label}`}>
                    <div className="entity-group-header">
                      <span className="entity-label">{label}</span>
                      <span className="entity-count">{values.size}</span>
                    </div>
                    <div className="entity-list">
                      {[...values].map((val, idx) => (
                        <span key={idx} className="entity-item">
                          {val}
                          {translatedEntities[val] &&
                            translatedEntities[val] !== val && (
                              <span className="translation">
                                → {translatedEntities[val]}
                              </span>
                            )}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="muted">No entities found</p>
            )}

            {analysis.relations?.length > 0 && (
              <>
                <h3>🌿 Herb–Disease Relationships</h3>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Herb</th>
                        <th>Disease</th>
                        <th>Treatment</th>
                        <th>Context</th>
                        <th>Sentence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.relations.map((r, i) => (
                        <tr key={i}>
                          <td>
                            {r.herb}
                            {translatedEntities[r.herb] &&
                              ` → ${translatedEntities[r.herb]}`}
                          </td>
                          <td>
                            {r.disease}
                            {translatedEntities[r.disease] &&
                              ` → ${translatedEntities[r.disease]}`}
                          </td>
                          <td>{r.treatment || "-"}</td>
                          <td>{r.context}</td>
                          <td>{r.sentence}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
            <button onClick={generateGraph}>
              Generate Knowledge Graph
            </button>
            {graphData && (
            <div style={{ marginTop: "40px" }}>
              <h2>Knowledge Graph</h2>
              <KnowledgeGraph graphData={graphData} />
            </div>
            )}
            <div
  style={{
    marginTop: "25px",
    display: "flex",
    gap: "15px"
  }}
>
  <button onClick={() => navigate("/recommendation")}>
    AI Recommendation Engine
  </button>

  <button
    onClick={() =>
      navigate("/dashboard", {
  state: {
    ocrText,
    analysis,
    graphData,
    translatedEntities
  }
})
    }
  >
    Open Dashboard
  </button>
</div>

          </div>
          
        )}
      </div>
    </>
  );
}

export default OCRResult;



