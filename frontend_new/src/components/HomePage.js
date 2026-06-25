// src/components/HomePage.js
/*import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Welcome to AYUSH PDF Analyzer</h1>
      <p>
        Extract and preprocess text from Ayurveda and Unani PDFs for AI-powered
        analysis and knowledge graph construction.
      </p>
      <button onClick={() => navigate("/upload")}>Go to Upload Page</button>
    </div>
  );
}

export default HomePage;
*/

/* WORKING
// src/components/HomePage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaFilePdf, FaBrain, FaNetworkWired } from "react-icons/fa"; // Icons for visual appeal

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="homepage-container">
      
      <style>
        {`
          .homepage-container {
            text-align: center;
            padding: 50px 20px;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(to right, #f0fff4, #e0f7fa);
            min-height: 100vh;
          }

          .homepage-header h1 {
            font-size: 3rem;
            color: #2e7d32;
            margin-bottom: 10px;
          }

          .subtitle {
            font-size: 1.2rem;
            color: #555;
            margin-bottom: 40px;
          }

          .features-section {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 30px;
            margin-bottom: 50px;
          }

          .feature-card {
            background: #fff;
            border-radius: 15px;
            padding: 30px 20px;
            width: 250px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.1);
            transition: transform 0.3s, box-shadow 0.3s;
          }

          .feature-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 12px 25px rgba(0,0,0,0.15);
          }

          .feature-card h3 {
            margin-top: 15px;
            margin-bottom: 10px;
            color: #333;
          }

          .feature-card p {
            font-size: 0.95rem;
            color: #666;
          }

          .cta-section h2 {
            font-size: 2rem;
            color: #2e7d32;
            margin-bottom: 10px;
          }

          .cta-section p {
            color: #555;
            margin-bottom: 20px;
            font-size: 1rem;
          }

          .cta-button {
            background-color: #4CAF50;
            color: white;
            padding: 15px 30px;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            cursor: pointer;
            transition: background 0.3s;
          }

          .cta-button:hover {
            background-color: #388E3C;
          }

          @media (max-width: 800px) {
            .features-section {
              flex-direction: column;
              align-items: center;
            }
          }
        `}
      </style>

      <header className="homepage-header">
        <h1>🌿 AYUSH PDF Analyzer</h1>
        <p className="subtitle">
          Unlock knowledge from Ayurveda, Unani, and herbal medicine texts.
        </p>
      </header>

      <section className="features-section">
        <div className="feature-card">
          <FaFilePdf size={50} color="#4CAF50" />
          <h3>PDF Text Extraction</h3>
          <p>
            Upload Ayurveda and Unani PDFs and extract the text automatically using OCR.
          </p>
        </div>

        <div className="feature-card">
          <FaBrain size={50} color="#FF9800" />
          <h3>AI-Powered Analysis</h3>
          <p>
            Preprocess and analyze the extracted text to identify herbs, diseases, and treatments.
          </p>
        </div>

        <div className="feature-card">
          <FaNetworkWired size={50} color="#2196F3" />
          <h3>Knowledge Graph</h3>
          <p>
            Visualize the relationships between herbs, diseases, and treatments in a structured format.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Get Started</h2>
        <p>Click below to upload your PDF and explore the knowledge hidden in ancient texts!</p>
        <button className="cta-button" onClick={() => navigate("/upload")}>
          Upload PDF
        </button>
      </section>
    </div>
  );
}

export default HomePage;
*/

/*
// /src/components/HomePage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFilePdf,
  FaBrain,
  FaLeaf,
  FaNetworkWired,
  FaMicroscope,
} from "react-icons/fa";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="homepage-root">
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Inter", "Segoe UI", sans-serif;
        }

        .homepage-root {
          min-height: 100vh;
          background: linear-gradient(135deg, #f0fdf4, #e0f2fe);
          padding: 60px 20px;
        }

        
        .hero {
          max-width: 1100px;
          margin: auto;
          text-align: center;
          margin-bottom: 80px;
          animation: fadeIn 1.2s ease forwards;
        }

        .hero h1 {
          font-size: 3.2rem;
          color: #14532d;
          margin-bottom: 16px;
          font-weight: 800;
          line-height: 1.2;
        }

        .hero h1 span {
          color: #16a34a;
        }

        .hero p {
          font-size: 1.15rem;
          color: #475569;
          max-width: 800px;
          margin: auto;
          line-height: 1.8;
        }

        .hero-badges {
          margin-top: 28px;
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .badge {
          background: #ffffffcc;
          padding: 10px 18px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          color: #1e293b;
          box-shadow: 0 8px 20px rgba(0,0,0,0.12);
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .badge:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.2);
        }

        
        .about-section {
          max-width: 1100px;
          margin: auto;
          margin-bottom: 90px;
          background: white;
          border-radius: 22px;
          padding: 50px 40px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.12);
        }

        .about-section h2 {
          font-size: 2.2rem;
          color: #14532d;
          margin-bottom: 18px;
        }

        .about-section p {
          font-size: 1rem;
          color: #475569;
          line-height: 1.9;
          margin-bottom: 12px;
        }

       
        .features {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 30px;
          margin-bottom: 90px;
        }

        .feature-card {
          background: white;
          border-radius: 20px;
          padding: 34px 26px;
          text-align: center;
          box-shadow: 0 12px 30px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .feature-card:hover {
          transform: translateY(-8px) scale(1.03);
          box-shadow: 0 20px 45px rgba(0,0,0,0.18);
        }

        .feature-icon {
          font-size: 50px;
          margin-bottom: 18px;
          background: linear-gradient(135deg, #16a34a, #22c55e);
          padding: 18px;
          border-radius: 50%;
          color: white;
          box-shadow: 0 8px 20px rgba(0,0,0,0.12);
          transition: all 0.3s ease;
        }

        .feature-card:hover .feature-icon {
          transform: scale(1.1) rotate(10deg);
        }

        .feature-card h3 {
          font-size: 1.3rem;
          margin-bottom: 10px;
          color: #1e293b;
        }

        .feature-card p {
          font-size: 0.95rem;
          color: #64748b;
          line-height: 1.6;
        }

        
        .cta {
          max-width: 900px;
          margin: auto;
          background: linear-gradient(135deg, #16a34a, #14532d);
          border-radius: 26px;
          padding: 60px 30px;
          text-align: center;
          color: white;
          box-shadow: 0 25px 60px rgba(0,0,0,0.25);
          animation: fadeIn 1.2s ease forwards;
        }

        .cta h2 {
          font-size: 2.6rem;
          margin-bottom: 14px;
        }

        .cta p {
          font-size: 1.05rem;
          margin-bottom: 28px;
          opacity: 0.95;
        }

        .cta button {
          background: white;
          color: #14532d;
          border: none;
          padding: 16px 36px;
          font-size: 1rem;
          font-weight: 700;
          border-radius: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .cta button:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 14px 30px rgba(0,0,0,0.3);
        }

        
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px);}
          100% { opacity: 1; transform: translateY(0);}
        }
      `}</style>

      
      <section className="hero">
        <h1>
          🌿 AYUSH <span>Knowledge Extraction</span> & Recommendation System
        </h1>
        <p>
          Turn ancient Ayurveda, Unani, and herbal medicine PDFs into
          intelligent, searchable, and structured knowledge using AI & NLP.
        </p>

        <div className="hero-badges">
          <span className="badge">Ayurveda</span>
          <span className="badge">Unani</span>
          <span className="badge">Herbal Medicine</span>
          <span className="badge">AI + NLP</span>
        </div>
      </section>

     
      <section className="about-section">
        <h2>Why This System?</h2>
        <p>
          AYUSH literature contains centuries of medical knowledge, mostly in
          PDFs, scanned manuscripts, or ancient texts. Analyzing it manually
          is challenging.
        </p>
        <p>
          Our system extracts text, identifies herbs, diseases, and treatments,
          and structures these relationships for research, learning, and
          insight discovery.
        </p>
      </section>

      
      <section className="features">
        <div className="feature-card">
          <FaFilePdf className="feature-icon" />
          <h3>PDF & OCR Extraction</h3>
          <p>
            Extract text automatically from scanned or digital AYUSH documents
            using OCR.
          </p>
        </div>

        <div className="feature-card">
          <FaBrain className="feature-icon" style={{background:'#f59e0b'}}/>
          <h3>AI Entity Recognition</h3>
          <p>
            Detect herbs, diseases, formulations, and treatments using AI and NLP.
          </p>
        </div>

        <div className="feature-card">
          <FaNetworkWired className="feature-icon" style={{background:'#2563eb'}}/>
          <h3>Knowledge Graph</h3>
          <p>
            Visualize relationships between herbs and diseases in a structured way.
          </p>
        </div>

        <div className="feature-card">
          <FaMicroscope className="feature-icon" style={{background:'#7c3aed'}}/>
          <h3>Research-Oriented</h3>
          <p>
            Designed for students, researchers, and practitioners in AYUSH medicine.
          </p>
        </div>
      </section>

    
      <section className="cta">
        <h2>Start Exploring AYUSH Knowledge</h2>
        <p>Upload your PDFs and uncover structured insights from ancient texts.</p>
        <button onClick={() => navigate("/upload")}>Upload PDF</button>
      </section>
    </div>
  );
}

export default HomePage;
*/
/*
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFilePdf,
  FaBrain,
  FaLeaf,
  FaNetworkWired,
  FaMicroscope,
  FaProjectDiagram,
  FaDatabase,
} from "react-icons/fa";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="homepage-root">
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Inter", "Segoe UI", sans-serif;
        }

        .homepage-root {
          min-height: 100vh;
          background: radial-gradient(circle at top, #dcfce7, #e0f2fe);
          padding: 80px 20px;
          position: relative;
          overflow-x: hidden;
        }

        /
        .bg-shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.3;
        }

        .shape1 {
          width: 320px;
          height: 320px;
          background: #22c55e;
          top: -80px;
          left: -80px;
        }

        .shape2 {
          width: 380px;
          height: 380px;
          background: #38bdf8;
          bottom: -120px;
          right: -120px;
        }

        
        .hero {
          max-width: 1100px;
          margin: auto;
          text-align: center;
          margin-bottom: 110px;
          animation: fadeUp 1s ease forwards;
        }

        .hero h1 {
          font-size: 3.4rem;
          font-weight: 900;
          color: #14532d;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .hero h1 span {
          color: #16a34a;
        }

        .hero p {
          font-size: 1.15rem;
          color: #475569;
          max-width: 850px;
          margin: auto;
          line-height: 1.9;
        }

        .hero-tags {
          margin-top: 30px;
          display: flex;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .tag {
          background: white;
          padding: 10px 20px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 14px;
          box-shadow: 0 8px 22px rgba(0,0,0,0.12);
        }

        
        .flow {
          max-width: 1200px;
          margin: auto;
          margin-bottom: 120px;
        }

        .flow h2 {
          text-align: center;
          font-size: 2.4rem;
          color: #14532d;
          margin-bottom: 50px;
        }

        .flow-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 30px;
        }

        .flow-card {
          background: white;
          border-radius: 22px;
          padding: 34px;
          text-align: center;
          box-shadow: 0 16px 40px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }

        .flow-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 60px rgba(0,0,0,0.18);
        }

        .flow-icon {
          font-size: 44px;
          background: linear-gradient(135deg, #16a34a, #22c55e);
          color: white;
          padding: 18px;
          border-radius: 50%;
          margin-bottom: 18px;
        }

        .flow-card h3 {
          font-size: 1.3rem;
          margin-bottom: 10px;
          color: #1e293b;
        }

        .flow-card p {
          font-size: 0.95rem;
          color: #64748b;
          line-height: 1.7;
        }

        
        .impact {
          max-width: 1000px;
          margin: auto;
          background: white;
          border-radius: 26px;
          padding: 60px 30px;
          margin-bottom: 120px;
          box-shadow: 0 30px 70px rgba(0,0,0,0.15);
          text-align: center;
        }

        .impact h2 {
          font-size: 2.3rem;
          color: #14532d;
          margin-bottom: 40px;
        }

        .impact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 30px;
        }

        .impact-card h3 {
          font-size: 2.4rem;
          color: #16a34a;
          margin-bottom: 6px;
        }

        .impact-card p {
          color: #475569;
          font-weight: 600;
        }

       
        .cta {
          max-width: 950px;
          margin: auto;
          background: linear-gradient(135deg, #16a34a, #14532d);
          border-radius: 30px;
          padding: 70px 30px;
          text-align: center;
          color: white;
          box-shadow: 0 35px 80px rgba(0,0,0,0.3);
        }

        .cta h2 {
          font-size: 2.8rem;
          margin-bottom: 16px;
        }

        .cta p {
          font-size: 1.1rem;
          margin-bottom: 30px;
          opacity: 0.95;
        }

        .cta button {
          background: white;
          color: #14532d;
          padding: 18px 40px;
          font-size: 1.05rem;
          font-weight: 800;
          border: none;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .cta button:hover {
          transform: scale(1.08);
          box-shadow: 0 16px 35px rgba(0,0,0,0.35);
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

     
      <div className="bg-shape shape1"></div>
      <div className="bg-shape shape2"></div>

      
      <section className="hero">
        <h1>
          🌿 AYUSH <span>Knowledge Extraction</span><br />
          & Intelligent Recommendation System
        </h1>
        <p>
          Transform unstructured Ayurveda and Unani medical literature into
          structured, analyzable, and research-ready knowledge using AI,
          NLP, and entity relationship extraction.
        </p>

        <div className="hero-tags">
          <span className="tag">Ayurveda</span>
          <span className="tag">Unani</span>
          <span className="tag">Herbal Medicine</span>
          <span className="tag">AI + NLP</span>
          <span className="tag">Knowledge Graphs</span>
        </div>
      </section>

      
      <section className="flow">
        <h2>How the System Works</h2>
        <div className="flow-grid">
          <div className="flow-card">
            <FaFilePdf className="flow-icon" />
            <h3>PDF & OCR Processing</h3>
            <p>Extract text from scanned and digital AYUSH documents.</p>
          </div>

          <div className="flow-card">
            <FaBrain className="flow-icon" />
            <h3>Named Entity Recognition</h3>
            <p>Identify herbs, diseases, and treatments using NLP models.</p>
          </div>

          <div className="flow-card">
            <FaProjectDiagram className="flow-icon" />
            <h3>Relationship Extraction</h3>
            <p>Detect herb–disease–treatment associations.</p>
          </div>

          <div className="flow-card">
            <FaDatabase className="flow-icon" />
            <h3>Structured Knowledge</h3>
            <p>Convert text into research-ready structured insights.</p>
          </div>
        </div>
      </section>

      
      <section className="impact">
        <h2>Why It Matters</h2>
        <div className="impact-grid">
          <div className="impact-card">
            <h3>📚</h3>
            <p>Ancient Knowledge Digitized</p>
          </div>
          <div className="impact-card">
            <h3>🌿</h3>
            <p>Herb–Disease Insights</p>
          </div>
          <div className="impact-card">
            <h3>🧠</h3>
            <p>AI-Driven Analysis</p>
          </div>
          <div className="impact-card">
            <h3>🔬</h3>
            <p>Research & Education Ready</p>
          </div>
        </div>
      </section>

      
      <section className="cta">
        <h2>Explore AYUSH Knowledge Like Never Before</h2>
        <p>
          Upload your PDF and unlock structured medical intelligence hidden in
          centuries-old texts.
        </p>
        <button onClick={() => navigate("/upload")}>Upload AYUSH PDF</button>
      </section>
    </div>
  );
}

export default HomePage;
*/

import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFilePdf,
  FaBrain,
  FaProjectDiagram,
  FaDatabase,
} from "react-icons/fa";

function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("isAuthenticated")) {
      navigate("/");
    }
  }, [navigate]);
  return (
    <div className="homepage-root">
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Inter", "Segoe UI", sans-serif;
        }

        .homepage-root {
          min-height: 100vh;
          background: radial-gradient(circle at top, #dcfce7, #e0f2fe);
          padding: 80px 20px;
          position: relative;
          overflow-x: hidden;
        }

        /* Floating background shapes */
        .bg-shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.3;
        }

        .shape1 { width: 320px; height: 320px; background: #22c55e; top: -80px; left: -80px; }
        .shape2 { width: 380px; height: 380px; background: #38bdf8; bottom: -120px; right: -120px; }

        /* HERO */
        .hero { max-width: 1100px; margin: auto; text-align: center; margin-bottom: 110px; animation: fadeUp 1s ease forwards; }
        .hero h1 { font-size: 3.4rem; font-weight: 900; color: #14532d; margin-bottom: 20px; line-height: 1.2; }
        .hero h1 span { color: #16a34a; }
        .hero p { font-size: 1.15rem; color: #475569; max-width: 850px; margin: auto; line-height: 1.9; }
        .hero-tags { margin-top: 30px; display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; }
        .tag { background: white; padding: 10px 20px; border-radius: 999px; font-weight: 600; font-size: 14px; box-shadow: 0 8px 22px rgba(0,0,0,0.12); }

        /* HOW IT WORKS */
        .flow { max-width: 1200px; margin: auto; margin-bottom: 120px; }
        .flow h2 { text-align: center; font-size: 2.4rem; color: #14532d; margin-bottom: 50px; }
        .flow-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 30px; }
        .flow-card { background: white; border-radius: 22px; padding: 34px; text-align: center; box-shadow: 0 16px 40px rgba(0,0,0,0.1); transition: all 0.3s ease; }
        .flow-card:hover { transform: translateY(-8px); box-shadow: 0 25px 60px rgba(0,0,0,0.18); }
        .flow-icon { font-size: 44px; background: linear-gradient(135deg, #16a34a, #22c55e); color: white; padding: 18px; border-radius: 50%; margin-bottom: 18px; }
        .flow-card h3 { font-size: 1.3rem; margin-bottom: 10px; color: #1e293b; }
        .flow-card p { font-size: 0.95rem; color: #64748b; line-height: 1.7; }

        /* IMPACT */
        .impact { max-width: 1000px; margin: auto; padding: 60px 30px; margin-bottom: 120px; text-align: center; }
        .impact h2 { font-size: 2.3rem; color: #14532d; margin-bottom: 50px; }
        .impact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 30px; }
        .impact-card { background: #f0fdf4; border-radius: 26px; padding: 40px 20px; text-align: center; box-shadow: 0 16px 35px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s; }
        .impact-card:hover { transform: translateY(-6px); box-shadow: 0 28px 60px rgba(0,0,0,0.15); }
        .impact-icon { font-size: 48px; width: 80px; height: 80px; margin: auto; margin-bottom: 12px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; box-shadow: 0 8px 20px rgba(0,0,0,0.12); transition: transform 0.3s ease; }
        .impact-card:hover .impact-icon { transform: scale(1.15) rotate(5deg); }
        .impact-card p { color: #14532d; font-weight: 600; font-size: 1rem; }

        /* CTA */
        .cta { max-width: 950px; margin: auto; background: linear-gradient(135deg, #22c55e, #16a34a); border-radius: 30px; padding: 60px 30px; text-align: center; color: white; box-shadow: 0 25px 70px rgba(0,0,0,0.2); }
        .cta h2 { font-size: 2.8rem; margin-bottom: 16px; }
        .cta p { font-size: 1.1rem; margin-bottom: 30px; opacity: 0.95; color:white}
        .cta button { background: white; color: #14532d; padding: 18px 40px; font-size: 1.05rem; font-weight: 800; border: none; border-radius: 16px; cursor: pointer; transition: all 0.3s ease; }
        .cta button:hover { transform: scale(1.08) translateY(-3px); box-shadow: 0 18px 40px rgba(0,0,0,0.35); }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Background Shapes */}
      <div className="bg-shape shape1"></div>
      <div className="bg-shape shape2"></div>

      {/* HERO */}
      <section className="hero">
        <h1>
          🌿 AYUSH <span>Knowledge Extraction</span><br />
          & Intelligent Recommendation System
        </h1>
        <p>
          Transform unstructured Ayurveda and Unani medical literature into
          structured, analyzable, and research-ready knowledge using AI, NLP,
          and entity relationship extraction.
        </p>

        <div className="hero-tags">
          <span className="tag">Ayurveda</span>
          <span className="tag">Unani</span>
          <span className="tag">Herbal Medicine</span>
          <span className="tag">AI + NLP</span>
          <span className="tag">Knowledge Graphs</span>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="flow">
        <h2>How the System Works</h2>
        <div className="flow-grid">
          <div className="flow-card">
            <FaFilePdf className="flow-icon" />
            <h3>PDF & OCR Processing</h3>
            <p>Extract text from scanned and digital AYUSH documents.</p>
          </div>

          <div className="flow-card">
            <FaBrain className="flow-icon" />
            <h3>Named Entity Recognition</h3>
            <p>Identify herbs, diseases, and treatments using NLP models.</p>
          </div>

          <div className="flow-card">
            <FaProjectDiagram className="flow-icon" />
            <h3>Relationship Extraction</h3>
            <p>Detect herb–disease–treatment associations.</p>
          </div>

          <div className="flow-card">
            <FaDatabase className="flow-icon" />
            <h3>Structured Knowledge</h3>
            <p>Convert text into research-ready structured insights.</p>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      {/* IMPACT */}
<section className="impact">
  <h2>Why It Matters</h2>

  <div className="impact-grid">
    <div className="impact-card">
      <div className="impact-icon" style={{background: "linear-gradient(135deg, #22c55e, #a7f3d0)"}}>📚</div>
      <p>Ancient Knowledge Digitized</p>
    </div>

    <div className="impact-card">
      <div className="impact-icon" style={{background: "linear-gradient(135deg, #10b981, #6ee7b7)"}}>🌿</div>
      <p>Herb–Disease Insights</p>
    </div>

    <div className="impact-card">
      <div className="impact-icon" style={{background: "linear-gradient(135deg, #3b82f6, #93c5fd)"}}>🧠</div>
      <p>AI-Driven Analysis</p>
    </div>

    <div className="impact-card">
      <div className="impact-icon" style={{background: "linear-gradient(135deg, #8b5cf6, #c4b5fd)"}}>🔬</div>
      <p>Research & Education Ready</p>
    </div>

    <div className="impact-card">
      <div className="impact-icon" style={{background: "linear-gradient(135deg, #f59e0b, #fde68a)"}}>⚡</div>
      <p>Decision-Making Support</p>
    </div>

    {/* NEW CARD INSIDE GRID */}
    <div className="impact-card">
      <div className="impact-icon" style={{background: "linear-gradient(135deg, #ec4899, #fbcfe8)"}}>🌍</div>
      <p>Multilingual Disease Recognition</p>
    </div>

  </div>
</section>


      {/* CTA */}
      <section className="cta">
        <h2>Explore AYUSH Knowledge Like Never Before</h2>
        <p>
          Upload your PDF and unlock structured medical intelligence hidden in
          centuries-old texts.
        </p>
        <button onClick={() => navigate("/upload")}>Upload AYUSH PDF</button>
        
      </section>
    </div>
  );
}

export default HomePage;
