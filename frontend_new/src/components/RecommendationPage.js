/*
import React, { useState } from "react";

function RecommendationPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSubmit = async () => {
    if (!query) return;

    const res = await fetch("/recommend", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ query })
    });

    const data = await res.json();
    setResults(data.recommendations);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>AI Recommendation Engine</h2>
      <input
        type="text"
        placeholder="Enter symptom or disease"
        value={query}
        onChange={e => setQuery(e.target.value)}
        style={{ padding: "8px", width: "300px", marginRight: "10px" }}
      />
      <button onClick={handleSubmit} style={{ padding: "8px 12px" }}>Get Recommendations</button>

      <ul style={{ marginTop: "20px" }}>
        {results.length === 0 ? (
          <li>No herbs found for this query.</li>
        ) : (
          results.map((r, idx) => (
            <li key={idx}>
              {r.herb} (Confidence: {r.confidence})
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default RecommendationPage;
*/

/*
// src/components/RecommendationPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMagic } from "react-icons/fa";

function RecommendationPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSubmit = async () => {
    if (!query) return;

    try {
      const res = await fetch("/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();
      setResults(data.recommendations);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
      setResults([]);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>

        <div>
          <h1 style={styles.heading}>
            <FaMagic style={{ marginRight: "10px" }} />
            AI Recommendation Engine
          </h1>
          <p style={styles.subtitle}>
            Type a symptom or disease and discover recommended herbs based on our AI knowledge graph.
          </p>
        </div>
      </div>

      <div style={styles.content}>
        <div style={styles.searchBox}>
          <input
            type="text"
            placeholder="Enter symptom or disease"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleSubmit} style={styles.submitButton}>
            Get Recommendations
          </button>
        </div>

        <ul style={styles.resultList}>
          {results.length === 0 ? (
            <li style={styles.emptyState}>
              ⚠️ No herbs found for this query.
            </li>
          ) : (
            results.map((r, idx) => (
              <li key={idx} style={styles.resultItem}>
                {r.herb} (Confidence: {r.confidence})
              </li>
            ))
          )}
        </ul>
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

  searchBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    flex: 1,
    padding: "10px 15px",
    borderRadius: "8px",
    border: "1px solid #cbd5e0",
    fontSize: "1rem",
  },

  submitButton: {
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2f855a",
    color: "#fff",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "background 0.3s",
  },

  resultList: {
    listStyle: "none",
    padding: 0,
    marginTop: "10px",
  },

  resultItem: {
    padding: "12px 15px",
    borderBottom: "1px solid #e2e8f0",
    fontSize: "1rem",
    color: "#1a202c",
  },

  emptyState: {
    padding: "20px",
    textAlign: "center",
    fontSize: "1.1rem",
    color: "#c53030",
    backgroundColor: "#fff5f5",
    borderRadius: "12px",
    border: "1px solid #fed7d7",
  },
};

export default RecommendationPage;
*/


/* WORKING CODE
// src/components/RecommendationPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMagic } from "react-icons/fa";

function RecommendationPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!query) return;

    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:5000/recommend", {  // Flask backend URL
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json();
      console.log("Recommendations:", data); // Debug log
      setResults(data.recommendations);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
      setResults([]);
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>
        <div>
          <h1 style={styles.heading}>
            <FaMagic style={{ marginRight: "10px" }} />
            AI Recommendation Engine
          </h1>
          <p style={styles.subtitle}>
            Type a symptom or disease and discover recommended herbs based on our AI knowledge graph.
          </p>
        </div>
      </div>

      <div style={styles.content}>
        <div style={styles.searchBox}>
          <input
            type="text"
            placeholder="Enter symptom or disease"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleSubmit} style={styles.submitButton}>
            {loading ? "Searching..." : "Get Recommendations"}
          </button>
        </div>

        <ul style={styles.resultList}>
          {results.length === 0 ? (
            <li style={styles.emptyState}>
              ⚠️ No herbs found for this query.
            </li>
          ) : (
              results.map((r, idx) => (
                <li key={idx} style={styles.resultItem}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{r.herb}</span>
                  <span style={styles.confidence}>
                    {(r.confidence * 100).toFixed(0)}%
                  </span>
                  </div>

                  <div style={styles.progressBarContainer}>
                  <div
                    style={{
                    ...styles.progressBar,
                    width: `${r.confidence * 100}%`
                    }}
                  />
                  </div>
                </li>
              ))
            
          )}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "linear-gradient(135deg, #f0fdf4, #e6fffa)", padding: "40px 20px", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
  header: { maxWidth: "1100px", margin: "0 auto 30px auto", padding: "25px 30px", backgroundColor: "#ffffff", borderRadius: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", gap: "20px" },
  backButton: { display: "flex", alignItems: "center", gap: "8px", padding: "10px 16px", backgroundColor: "#2f855a", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "0.95rem", transition: "background 0.3s" },
  heading: { fontSize: "1.9rem", color: "#065f46", display: "flex", alignItems: "center", marginBottom: "5px" },
  subtitle: { fontSize: "1rem", color: "#4a5568" },
  content: { maxWidth: "1100px", margin: "0 auto", padding: "30px", backgroundColor: "#ffffff", borderRadius: "18px", boxShadow: "0 12px 35px rgba(0,0,0,0.15)" },
  searchBox: { display: "flex", gap: "10px", marginBottom: "20px" },
  input: { flex: 1, padding: "10px 15px", borderRadius: "8px", border: "1px solid #cbd5e0", fontSize: "1rem" },
  submitButton: { padding: "10px 18px", borderRadius: "8px", border: "none", backgroundColor: "#2f855a", color: "#fff", cursor: "pointer", fontSize: "1rem", transition: "background 0.3s" },
  resultList: { listStyle: "none", padding: 0, marginTop: "10px" },
  resultItem: { padding: "12px 15px", borderBottom: "1px solid #e2e8f0", fontSize: "1rem", color: "#1a202c" },
  confidence: { fontWeight: "bold", color: "#2f855a" },
  emptyState: { padding: "20px", textAlign: "center", fontSize: "1.1rem", color: "#c53030", backgroundColor: "#fff5f5", borderRadius: "12px", border: "1px solid #fed7d7" },progressBarContainer: {
  width: "100%",
  height: "8px",
  backgroundColor: "#e2e8f0",
  borderRadius: "6px",
  marginTop: "6px"
},

progressBar: {
  height: "100%",
  backgroundColor: "#2f855a",
  borderRadius: "6px",
  transition: "width 0.5s ease"
},
};

export default RecommendationPage;
*/

// src/components/RecommendationPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMagic } from "react-icons/fa";

function RecommendationPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!query) return;

    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:5000/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json();

      const sorted = (data.recommendations || []).sort(
        (a, b) => b.confidence - a.confidence
      );

      setResults(sorted);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
      setResults([]);
    }
    setLoading(false);
  };

  const getMedalStyle = (index) => {
    if (index === 0) return styles.gold;
    if (index === 1) return styles.silver;
    if (index === 2) return styles.bronze;
    return styles.defaultRank;
  };

  return (
    <div style={styles.page}>
      <style>{styles.keyframes}</style>

      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>

        <div>
          <h1 style={styles.heading}>
            <FaMagic style={{ marginRight: "10px" }} />
            AI Recommendation Engine
          </h1>
          <p style={styles.subtitle}>
            Type a symptom or disease and discover recommended herbs.
          </p>
        </div>
      </div>

      <div style={styles.content}>
        <div style={styles.searchBox}>
          <input
            type="text"
            placeholder="Enter symptom or disease..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            style={styles.input}
          />
          <button onClick={handleSubmit} style={styles.submitButton}>
            {loading ? "Searching..." : "Get Recommendations"}
          </button>
        </div>

        {loading ? (
          <div style={styles.loading}>🔎 AI analyzing knowledge graph...</div>
        ) : results.length === 0 ? (
          <div style={styles.emptyState}>🌿 No recommendations found.</div>
        ) : (
          <div style={styles.cardsContainer}>
            {results.map((r, idx) => (
              <div
                key={idx}
                style={{
                  ...styles.card,
                  ...(idx === 0 ? styles.topCard : {}),
                  animationDelay: `${idx * 0.15}s`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    idx === 0 ? "scale(1.08)" : "translateY(-6px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    idx === 0 ? "scale(1.06)" : "translateY(0)";
                }}
              >
                {/* Rank Badge */}
                <div style={{ ...styles.rankBadge, ...getMedalStyle(idx) }}>
                  #{idx + 1}
                </div>

                <div style={styles.cardHeader}>
                  <h3 style={styles.herbName}>{r.herb}</h3>
                  <div style={styles.confidenceBadge}>
                    {(r.confidence * 100).toFixed(0)}%
                  </div>
                </div>

                <div style={styles.progressBarContainer}>
                  <div
                    style={{
                      ...styles.progressBar,
                      width: `${r.confidence * 100}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  keyframes: `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(25px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes glowPulse {
      0% { box-shadow: 0 0 12px rgba(34,197,94,0.3); }
      50% { box-shadow: 0 0 28px rgba(34,197,94,0.7); }
      100% { box-shadow: 0 0 12px rgba(34,197,94,0.3); }
    }

    @keyframes goldGlow {
      0% { box-shadow: 0 0 20px rgba(234,179,8,0.4); }
      50% { box-shadow: 0 0 45px rgba(234,179,8,0.9); }
      100% { box-shadow: 0 0 20px rgba(234,179,8,0.4); }
    }
  `,

  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ecfdf5, #d1fae5)",
    padding: "40px 20px",
    fontFamily: "Segoe UI"
  },

  header: {
    maxWidth: "1100px",
    margin: "0 auto 30px",
    padding: "25px",
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    display: "flex",
    gap: "20px",
    alignItems: "center"
  },

  backButton: {
    padding: "10px 16px",
    background: "#065f46",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  heading: { fontSize: "1.8rem", color: "#065f46" },
  subtitle: { color: "#4a5568" },

  content: {
  maxWidth: "1000px",   // 👈 reduced width
  margin: "0 auto",
  padding: "30px",
  background: "#fff",
  borderRadius: "20px",
  boxShadow: "0 12px 35px rgba(0,0,0,0.12)"
},

  searchBox: { display: "flex", gap: "10px", marginBottom: "30px" },

  input: {
    flex: 1,
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1px solid #cbd5e0"
  },

  submitButton: {
    padding: "12px 22px",
    background: "#065f46",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  },

  cardsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  card: {
    position: "relative",
    padding: "22px",
    borderRadius: "20px",
    background: "linear-gradient(145deg, #ffffff, #f0fff4)",
    animation: "fadeInUp 0.6s ease forwards",
    opacity: 0,
    transition: "all 0.3s ease",
    cursor: "pointer"
  },

  topCard: {
    transform: "scale(1.06)",
    background: "linear-gradient(145deg, #fffbea, #fef08a)",
    borderLeft: "6px solid #eab308",
    animation: "fadeInUp 0.6s ease forwards, goldGlow 2.5s infinite",
    zIndex: 2
  },

  rankBadge: {
    position: "absolute",
    top: "-12px",
    right: "-12px",
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "bold"
  },

  gold: {
    background: "linear-gradient(135deg, #facc15, #eab308)",
    animation: "glowPulse 2s infinite"
  },

  silver: {
    background: "linear-gradient(135deg, #d1d5db, #9ca3af)"
  },

  bronze: {
    background: "linear-gradient(135deg, #d97706, #92400e)"
  },

  defaultRank: {
    background: "#065f46"
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  herbName: {
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#065f46"
  },

  confidenceBadge: {
    background: "#22c55e",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "0.85rem"
  },

  progressBarContainer: {
    marginTop: "12px",
    height: "10px",
    background: "#e5e7eb",
    borderRadius: "10px",
    overflow: "hidden"
  },

  progressBar: {
    height: "100%",
    background: "linear-gradient(90deg, #22c55e, #065f46)",
    transition: "width 0.8s ease"
  },

  emptyState: {
    textAlign: "center",
    padding: "40px",
    color: "#065f46"
  },

  loading: {
    textAlign: "center",
    padding: "40px",
    color: "#065f46"
  }
};

export default RecommendationPage;