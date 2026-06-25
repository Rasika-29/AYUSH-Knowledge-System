// src/components/UploadPage.js
/*
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function UploadPage() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setMessage("");
    } else {
      setFile(null);
      setMessage("Please select a valid PDF file.");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("No file selected.");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    //formData.append("pdf", file);
    formData.append("file", file); // key must be 'file'

    //const response = await axios.post("http://127.0.0.1:5000/upload", formData);


    try {
        formData.append("file", file); // key must be 'file'

        const response = await axios.post("http://127.0.0.1:5000/upload", formData);


        setLoading(false);
        navigate("/result", { state: { text: response.data.ocr_text } });

        //navigate("/result", { state: { text: response.data.cleaned_text } }); // pass text to result page
        // After successful upload
        //navigate("/result", { state: { ocrText: response.data.cleaned_text } });

    } catch (error) {
      console.error(error);
      setLoading(false);
      setMessage("Error uploading file. Make sure backend is running.");
    }
  };

  return (
    <div className="container">
      <h1>Upload PDF</h1>
      <input type="file" accept="application/pdf" onChange={handleFileChange} />
      <br />
      <button onClick={handleUpload}>{loading ? "Processing..." : "Upload and Process"}</button>
      {file && <p>Selected file: {file.name}</p>}
      {message && <p style={{ color: "red" }}>{message}</p>}
    </div>
  );
}

export default UploadPage;
*/

/*
// src/components/UploadPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUpload, FaFilePdf, FaSpinner } from "react-icons/fa";

function UploadPage() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setMessage("");
    } else {
      setFile(null);
      setMessage("⚠️ Please select a valid PDF file.");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("⚠️ No file selected.");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://127.0.0.1:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setLoading(false);
      navigate("/result", { state: { text: response.data.ocr_text } });
    } catch (error) {
      console.error(error);
      setLoading(false);
      setMessage("❌ Error uploading file. Make sure backend is running.");
    }
  };

  // Drag & drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === "application/pdf") {
      setFile(droppedFile);
      setMessage("");
    } else {
      setMessage("⚠️ Please drop a valid PDF file.");
    }
  };

  return (
    <div style={styles.pageContainer}>
      <style>
        {`
          .spin {
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .hover-zoom:hover {
            transform: scale(1.05);
            box-shadow: 0 12px 25px rgba(0,0,0,0.2);
          }
        `}
      </style>

      <div style={styles.container}>
        <h1 style={styles.heading}>📄 AYUSH PDF Analyzer</h1>
        <p style={styles.subtitle}>
          Upload Ayurveda, Unani, or herbal medicine PDFs and discover herbs, diseases, and treatments using AI.
        </p>

        
        <input
          id="fileInput"
          type="file"
          accept="application/pdf"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        
        <div
          style={{
            ...styles.dropZone,
            borderColor: dragActive ? "#4CAF50" : "#ccc",
            backgroundColor: dragActive ? "#f0fff0" : "#f9f9f9",
          }}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById("fileInput").click()}
          className="hover-zoom"
        >
          {file ? (
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <FaFilePdf size={35} color="#FF5722" />
              <span style={{ fontWeight: "bold", fontSize: "1.1rem" }}>{file.name}</span>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <FaUpload size={40} color="#4CAF50" />
              <span style={{ fontSize: "1.1rem", fontWeight: "500" }}>
                Drag & Drop PDF Here or Click to Select
              </span>
            </div>
          )}
        </div>

        
        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            ...styles.uploadButton,
            opacity: loading ? 0.7 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? (
            <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <FaSpinner className="spin" /> Processing...
            </span>
          ) : (
            "Upload & Analyze"
          )}
        </button>

        {message && <p style={styles.message}>{message}</p>}
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e0f7fa, #f0fff4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  container: {
    maxWidth: "650px",
    width: "100%",
    padding: "50px 40px",
    borderRadius: "20px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
    backgroundColor: "#ffffff",
    textAlign: "center",
  },
  heading: {
    fontSize: "2.5rem",
    color: "#4CAF50",
    marginBottom: "15px",
  },
  subtitle: {
    fontSize: "1.15rem",
    color: "#555",
    marginBottom: "35px",
    lineHeight: "1.5",
  },
  dropZone: {
    padding: "55px",
    border: "3px dashed #ccc",
    borderRadius: "20px",
    marginBottom: "30px",
    cursor: "pointer",
    transition: "all 0.3s",
    color: "#777",
    fontSize: "1.15rem",
  },
  uploadButton: {
    padding: "15px 35px",
    background: "linear-gradient(90deg, #4CAF50, #388E3C)",
    color: "#fff",
    fontSize: "1.1rem",
    border: "none",
    borderRadius: "12px",
    transition: "all 0.3s",
  },
  message: {
    marginTop: "18px",
    color: "red",
    fontWeight: "bold",
  },
};

export default UploadPage;
*/

/*WORKING CODE*/
/*
// src/components/UploadPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUpload, FaFilePdf, FaSpinner } from "react-icons/fa";

function UploadPage() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setMessage("");
    } else {
      setFile(null);
      setMessage("⚠️ Please select a valid PDF file.");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("⚠️ No file selected.");
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://127.0.0.1:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setLoading(false);
      navigate("/result", { state: { text: response.data.ocr_text } });
    } catch (error) {
      console.error(error);
      setLoading(false);
      setMessage("❌ Error uploading file. Ensure backend is running.");
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === "application/pdf") {
      setFile(droppedFile);
      setMessage("");
    } else {
      setMessage("⚠️ Please drop a valid PDF file.");
    }
  };

  return (
    <div className="upload-root">
      <style>{`
        * { box-sizing: border-box; font-family: 'Inter', sans-serif; }
        body { margin: 0; }

        .upload-root {
          min-height: 100vh;
          background: linear-gradient(120deg, #d0f0e8, #e0f2fe);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px 15px;
          position: relative;
          overflow-x: hidden;
        }

        .bg-shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.25;
          z-index: 0;
          animation: float 6s ease-in-out infinite alternate;
        }
        .shape1 { width: 300px; height: 300px; background: #22c55e; top: -60px; left: -60px; }
        .shape2 { width: 380px; height: 380px; background: #38bdf8; bottom: -100px; right: -100px; }
        @keyframes float {
          0% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(15px); }
          100% { transform: translateY(0px) translateX(0px); }
        }

        .container {
          max-width: 700px;
          width: 100%;
          padding: 50px 40px;
          background: #fff;
          border-radius: 25px;
          box-shadow: 0 25px 60px rgba(0,0,0,0.2);
          text-align: center;
          position: relative;
          z-index: 1;
          transition: all 0.3s ease;
        }

        .heading { font-size: 2.6rem; color: #14532d; margin-bottom: 15px; font-weight: 800; }
        .subtitle { font-size: 1.15rem; color: #475569; margin-bottom: 40px; line-height: 1.6; }

        .drop-zone {
          padding: 60px;
          border: 3px dashed #9ca3af;
          border-radius: 25px;
          margin-bottom: 30px;
          cursor: pointer;
          font-size: 1.15rem;
          color: #64748b;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 15px;
          background-color: #f9fafb;
          transition: all 0.3s ease;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
        }
        .drop-zone.active {
          border-color: #4CAF50;
          background: linear-gradient(135deg, #f0fff0, #d0f7e5);
          box-shadow: 0 15px 35px rgba(34,197,94,0.3);
        }
        .drop-zone:hover {
          transform: scale(1.03);
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }
        .drop-zone span {
          font-weight: 500;
          font-size: 1.1rem;
        }
        .drop-zone .file-icon {
          font-size: 50px;
          animation: bounce 1.5s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .upload-btn {
          padding: 16px 45px;
          font-size: 1.15rem;
          font-weight: 700;
          border-radius: 16px;
          border: none;
          cursor: pointer;
          background: linear-gradient(90deg, #22c55e, #16a34a);
          color: white;
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px rgba(34,197,94,0.4);
        }
        .upload-btn:hover {
          transform: scale(1.07);
          box-shadow: 0 15px 35px rgba(34,197,94,0.5);
        }
        .upload-btn:disabled { opacity: 0.7; cursor: not-allowed; }

        .message { margin-top: 20px; font-weight: 600; color: #ef4444; }

        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { 0% { transform: rotate(0deg);} 100% { transform: rotate(360deg);} }
      `}</style>

      <div className="bg-shape shape1"></div>
      <div className="bg-shape shape2"></div>

      <div className="container">
        <h1 className="heading">📄 AYUSH PDF Analyzer</h1>
        <p className="subtitle">
          Upload Ayurveda, Unani, or herbal medicine PDFs and discover herbs, diseases, and treatments using AI.
        </p>

        <input
          id="fileInput"
          type="file"
          accept="application/pdf"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        <div
          className={`drop-zone ${dragActive ? "active" : ""}`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById("fileInput").click()}
        >
          {file ? (
            <>
              <FaFilePdf className="file-icon" color="#FF5722" />
              <span>{file.name}</span>
            </>
          ) : (
            <>
              <FaUpload className="file-icon" color="#4CAF50" />
              <span>Drag & Drop PDF Here or Click to Select</span>
            </>
          )}
        </div>

        <button
          className="upload-btn"
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? (
            <span style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent:"center" }}>
              <FaSpinner className="spin" /> Processing...
            </span>
          ) : (
            "Upload & Analyze"
          )}
        </button>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default UploadPage;
*/

// src/components/UploadPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUpload, FaFilePdf, FaSpinner } from "react-icons/fa";

function UploadPage() {
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    const validFiles = selectedFiles.filter(
      (f) => f.type === "application/pdf"
    );

    if (validFiles.length > 0) {
      setFiles(validFiles);
      setMessage("");
    } else {
        setFiles([]);
        setMessage("⚠️ Please select valid PDF files.");
      }
    };

  const handleUpload = async () => {
      if (files.length === 0) {
        setMessage("⚠️ No file selected.");
        return;
      }
      setLoading(true);
      const formData = new FormData();
        files.forEach((file) => {
          formData.append("files", file);
      });
      

    try {
      const response = await axios.post("http://127.0.0.1:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const savedDocs =
  JSON.parse(
    localStorage.getItem("ayushDocuments")
  ) || [];

files.forEach((file) => {
  savedDocs.push({
    id: Date.now() + Math.random(),
    name: file.name,
    size: (
      file.size /
      (1024 * 1024)
    ).toFixed(2) + " MB",
    uploadDate:
      new Date().toLocaleDateString(),
    status: "Analysed",
    herbCount: 0,
  diseaseCount: 0,
  treatmentCount: 0,
  nodeCount: 0
  });
});
localStorage.setItem(
  "lastUploadedDoc",
  files.map(file => file.name).join(", ")
);
localStorage.setItem(
  "ayushDocuments",
  JSON.stringify(savedDocs)
);

      setLoading(false);
      navigate("/result", { state: { text: response.data.ocr_text } });
    } catch (error) {
        console.error(error);
        setLoading(false);
        setMessage("❌ Error uploading file. Ensure backend is running.");
      }
    };

    const handleDrag = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
      else if (e.type === "dragleave") setDragActive(false);
    };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = Array.from(e.dataTransfer.files);

    const validFiles = droppedFiles.filter(
      (f) => f.type === "application/pdf"
    );

    if (validFiles.length > 0) {
      setFiles(validFiles);
      setMessage("");
    } else {
        setMessage("⚠️ Please drop valid PDF files.");
    }
  };

  return (
    <div className="upload-root">
      <style>{`
        * { box-sizing: border-box; font-family: 'Inter', sans-serif; }
        body { margin: 0; }

        .upload-root {
          min-height: 100vh;
          background: linear-gradient(120deg, #d0f0e8, #e0f2fe);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px 15px;
          position: relative;
          overflow-x: hidden;
        }

        /* Floating animated shapes */
        .bg-shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.25;
          z-index: 0;
          animation: float 6s ease-in-out infinite alternate;
        }
        .shape1 { width: 300px; height: 300px; background: #22c55e; top: -60px; left: -60px; }
        .shape2 { width: 380px; height: 380px; background: #38bdf8; bottom: -100px; right: -100px; }
        @keyframes float {
          0% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(15px); }
          100% { transform: translateY(0px) translateX(0px); }
        }

        .container {
          max-width: 700px;
          width: 100%;
          padding: 50px 40px;
          background: #fff;
          border-radius: 25px;
          box-shadow: 0 25px 60px rgba(0,0,0,0.2);
          text-align: center;
          position: relative;
          z-index: 1;
          transition: all 0.3s ease;
        }

        .heading { font-size: 2.6rem; color: #14532d; margin-bottom: 15px; font-weight: 800; }
        .subtitle { font-size: 1.15rem; color: #475569; margin-bottom: 40px; line-height: 1.6; }

        .drop-zone {
          padding: 60px;
          border: 3px dashed #9ca3af;
          border-radius: 25px;
          margin-bottom: 30px;
          cursor: pointer;
          font-size: 1.15rem;
          color: #64748b;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 15px;
          background-color: #f9fafb;
          transition: all 0.3s ease;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
        }
        .drop-zone.active {
          border-color: #4CAF50;
          background: linear-gradient(135deg, #f0fff0, #d0f7e5);
          box-shadow: 0 15px 35px rgba(34,197,94,0.3);
        }
        .drop-zone:hover {
          transform: scale(1.03);
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }
        .drop-zone span {
          font-weight: 500;
          font-size: 1.1rem;
        }
        .drop-zone .file-icon {
          font-size: 50px;
          animation: bounce 1.5s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .upload-btn {
          padding: 16px 45px;
          font-size: 1.15rem;
          font-weight: 700;
          border-radius: 16px;
          border: none;
          cursor: pointer;
          background: linear-gradient(90deg, #22c55e, #16a34a);
          color: white;
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px rgba(34,197,94,0.4);
        }
        .upload-btn:hover {
          transform: scale(1.07);
          box-shadow: 0 15px 35px rgba(34,197,94,0.5);
        }
        .upload-btn:disabled { opacity: 0.7; cursor: not-allowed; }

        .message { margin-top: 20px; font-weight: 600; color: #ef4444; }

        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { 0% { transform: rotate(0deg);} 100% { transform: rotate(360deg);} }
      `}</style>

      <div className="bg-shape shape1"></div>
      <div className="bg-shape shape2"></div>

      <div className="container">
        <h1 className="heading">📄 AYUSH PDF Analyzer</h1>
        <p className="subtitle">
          Upload Ayurveda, Unani, or herbal medicine PDFs and discover herbs, diseases, and treatments using AI.
        </p>

        {/* Hidden File Input */}
        <input
          id="fileInput"
          type="file"
          accept="application/pdf"
          multiple
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        {/* Drag & Drop Zone */}
        <div
          className={`drop-zone ${dragActive ? "active" : ""}`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById("fileInput").click()}
        >
          {files.length > 0 ? (
          <>
            <FaFilePdf className="file-icon" color="#FF5722" />
            <span>{files.length} PDF(s) selected</span>
          </>
          ) : (
            <>
              <FaUpload className="file-icon" color="#4CAF50" />
              <span>Drag & Drop PDF Here or Click to Select</span>
            </>
          )}
        </div>

        {/* Upload Button */}
        <button
          className="upload-btn"
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? (
            <span style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent:"center" }}>
              <FaSpinner className="spin" /> Processing...
            </span>
          ) : (
            "Upload & Analyze"
          )}
        </button>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default UploadPage;  