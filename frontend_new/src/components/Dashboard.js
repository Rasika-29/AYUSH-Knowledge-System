import React from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import KnowledgeGraph from "./KnowledgeGraph";
import { useState } from "react";
import jsPDF from "jspdf";
import { FaFilePdf } from "react-icons/fa";
import { FaCog } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaRobot } from "react-icons/fa";
import { FaFolderOpen } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import {
  FaTachometerAlt,
  FaUpload,
  FaMagic
} from "react-icons/fa";
import {
  PieChart,
  Pie,
  Tooltip
} from "recharts";
import { Cell, Legend } from "recharts";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import {
  FaProjectDiagram,
  FaBrain
} from "react-icons/fa";
import SearchKnowledge from "./SearchKnowledge";


function Dashboard() {
    
    const COLORS = [
  "#22c55e",
  "#ef4444"
];
    
   const exportReport = () => {
  const doc = new jsPDF();

  doc.text("AYUSH Analysis Report", 20, 20);

  doc.text(`Herbs: ${herbCount}`, 20, 40);
  doc.text(`Diseases: ${diseaseCount}`, 20, 50);
doc.text(`Knowledge Nodes: ${nodeCount}`, 20, 60);
 doc.text(`Relationships: ${relationshipCount}`, 20, 70);

  doc.save("AYUSH_Report.pdf");
};
const deleteDocument = (id) => {
  const updatedDocs = documents.filter(
    (doc) => doc.id !== id
  );

  setDocuments(updatedDocs);

  localStorage.setItem(
    "ayushDocuments",
    JSON.stringify(updatedDocs)
  );
};
    const [searchTerm, setSearchTerm] = useState("");
    const [activeModule, setActiveModule] = useState("dashboard");
    const [documents, setDocuments] = useState(
  JSON.parse(localStorage.getItem("ayushDocuments")) || []
);
const [selectedDoc, setSelectedDoc] =
  useState(null);
  const [favoriteDocs, setFavoriteDocs] = useState(
  JSON.parse(localStorage.getItem("favoriteDocs")) || []
);
const [docSearch, setDocSearch] = useState("");
const [reports, setReports] = useState(
  JSON.parse(localStorage.getItem("ayushReports")) || []
);

const [reportSearch, setReportSearch] = useState("");
const [selectedReport, setSelectedReport] =
  useState("Full AYUSH Report");

const [settings, setSettings] = useState(() => {
  return (
    JSON.parse(
      localStorage.getItem("ayushSettings")
    ) || {
      notifications: true,
      autoSaveReports: true,
      defaultReport:
        "Full AYUSH Report",
      exportFormat: "PDF"
    }
  );
});
const toggleAutoSave = () => {
  updateSettings({
    ...settings,
    autoSaveReports:
      !settings.autoSaveReports
  });
};
const updateSettings = (newSettings) => {
  setSettings(newSettings);
  localStorage.setItem("ayushSettings", JSON.stringify(newSettings));
};
const toggleNotifications = () => {
  updateSettings({
    ...settings,
    notifications: !settings.notifications
  });
};

const location = useLocation();
const graphData = location.state?.graphData || {};
const analysis = location.state?.analysis || {};
const entities = analysis?.entities || [];
const relations = analysis?.relations || [];
const herbCount = entities.filter(
    (e) => e.label?.toLowerCase() === "herb"
  ).length;

  const diseaseCount = entities.filter(
    (e) => e.label?.toLowerCase() === "disease"
  ).length;

  const treatmentCount = entities.filter(
    (e) => e.label?.toLowerCase() === "treatment"
  ).length;

  const relationshipCount = relations.length;
   const nodeCount = graphData.nodes?.length || 0;
  const edgeCount = graphData.links?.length || 0;

  
useEffect(() => {
  if (
    settings.autoSaveReports &&
    (herbCount > 0 || diseaseCount > 0)
  ) {
    const autoReport = {
      id: Date.now(),
      documentName:
        localStorage.getItem("lastUploadedDoc") ||
        "AYUSH Document",
      generatedOn:
        new Date().toLocaleString(),
      herbs: herbCount,
      diseases: diseaseCount,
      relationships: relationshipCount,
      nodes: nodeCount
    };

    const existingReports =
      JSON.parse(
        localStorage.getItem("ayushReports")
      ) || [];

    const alreadyExists =
      existingReports.some(
        (report) =>
          report.documentName ===
            autoReport.documentName &&
          report.herbs === autoReport.herbs &&
          report.diseases === autoReport.diseases
      );

    if (!alreadyExists) {
      const updatedReports = [
        autoReport,
        ...existingReports
      ];

      localStorage.setItem(
        "ayushReports",
        JSON.stringify(updatedReports)
      );

      setReports(updatedReports);
    }
  }
}, [
  herbCount,
  diseaseCount,
  relationshipCount,
  nodeCount
]);


  const navigate = useNavigate();
  

const ocrText = location.state?.ocrText || "";  
  
  const translatedEntities = location.state?.translatedEntities || {};
  console.log("TRANSLATED ENTITIES:", translatedEntities);
  console.log("TRANSLATED ENTITIES:", translatedEntities);
console.log("KEYS:", Object.keys(translatedEntities));
  
const [historyData, setHistoryData] = useState(
  JSON.parse(localStorage.getItem("ayushHistory")) || []
);
  
  const herbs = [
    ...new Set(
      entities
        .filter((e) => e.label?.toLowerCase() === "herb")
        .map((e) => e.text)
    )
  ];
const diseases = [
  ...new Set(
    entities
      .filter((e) => e.label?.toLowerCase() === "disease")
      .map((e) => e.text)
  )
];
const topHerb =
  herbs.length > 0 ? herbs[0] : "N/A";

const topDisease =
  diseases.length > 0 ? diseases[0] : "N/A";
  
  
  const chartData = [
  {
    name: "Herbs",
    value: herbCount
  },
  {
    name: "Diseases",
    value: diseaseCount
  }
];
const analyticsData = [
  {
    name: "Herbs",
    count: herbCount
  },
  {
    name: "Diseases",
    count: diseaseCount
  },
  {
    name: "Relations",
    count: relationshipCount
  }
];

 
  // Safety check
  if (!ocrText && entities.length === 0) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2>No Analysis Data Available</h2>
        <p>Please upload and analyze a PDF first.</p>

        <button
          style={{
            padding: "12px 24px",
            background: "#065f46",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer"
          }}
          onClick={() => navigate("/upload")}
        >
          Upload PDF
        </button>
      </div>
    );
  }

  const stats = [
    {
      title: "Herbs Extracted",
      value: herbCount,
      color: "#22c55e"
    },
    {
      title: "Diseases Extracted",
      value: diseaseCount,
      color: "#ef4444"
    },
    {
  title: "Knowledge Nodes",
  value: nodeCount,
  color: "#3b82f6"
},
    {
      title: "Relationships Found",
      value: relationshipCount,
      color: "#f59e0b"
    }
  ];
  const toggleFavorite = (doc) => {
  let updatedFavorites;

  if (
    favoriteDocs.some(
      (fav) => fav.id === doc.id
    )
  ) {
    updatedFavorites = favoriteDocs.filter(
      (fav) => fav.id !== doc.id
    );
  } else {
    updatedFavorites = [
      ...favoriteDocs,
      doc
    ];
  }

  setFavoriteDocs(updatedFavorites);

  localStorage.setItem(
    "favoriteDocs",
    JSON.stringify(updatedFavorites)
  );
};
const generateReport = () => {
  const newReport = {
    id: Date.now(),
    documentName:
      localStorage.getItem("lastUploadedDoc") ||
      "AYUSH Document",

    generatedOn:
      new Date().toLocaleString(),

    herbs: herbCount,
    diseases: diseaseCount,
    relationships: relationshipCount,
    nodes: nodeCount
  };

  const updatedReports = [
    ...reports,
    newReport
  ];

  setReports(updatedReports);

  localStorage.setItem(
    "ayushReports",
    JSON.stringify(updatedReports)
  );
  saveToHistory(); 
  if (settings.notifications) {
  alert("Report Generated Successfully!");
}
};
const downloadReport = (report) => {
  const reportContent = `
AYUSH Analysis Report

Document:
${report.documentName}

Generated:
${report.generatedOn}

Herbs:
${report.herbs}

Diseases:
${report.diseases}

Relationships:
${report.relationships}

Knowledge Nodes:
${report.nodes}
`;

  const blob = new Blob(
    [reportContent],
    { type: "text/plain" }
  );

  const url =
    window.URL.createObjectURL(blob);

  const a =
    document.createElement("a");

  a.href = url;

  a.download =
    report.documentName +
    "_Report.txt";

  a.click();
};
const filteredReports =
  reports.filter((report) =>
    report.documentName
      .toLowerCase()
      .includes(
        reportSearch.toLowerCase()
      )
  );
  const generateResearchReport = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text(selectedReport, 20, 20);

  doc.setFontSize(12);

  if (selectedReport === "Herb Analysis Report") {
    doc.text("Detected Herbs:", 20, 40);

    if (selectedReport === "Herb Analysis Report") {

  doc.text("Detected Herbs:", 20, 40);

  let y = 55;

  herbs.forEach((herb, index) => {

    doc.text(
      `${index + 1}. ${herb}`,
      20,
      y
    );

    y += 10;

    if (y > 270) {
      doc.addPage();
      y = 20;
    }
  });
}
  }

 else if (
  selectedReport ===
  "Disease Analysis Report"
) {

  doc.text("Detected Diseases:", 20, 40);

  let y = 55;

  diseases.forEach((disease, index) => {

    doc.text(
      `${index + 1}. ${disease}`,
      20,
      y
    );

    y += 10;

    if (y > 270) {
      doc.addPage();
      y = 20;
    }
  });
}
  else {
    doc.text(
      `Herbs: ${herbCount}`,
      20,
      40
    );

    doc.text(
      `Diseases: ${diseaseCount}`,
      20,
      55
    );

    doc.text(
      `Nodes: ${nodeCount}`,
      20,
      70
    );

    doc.text(
      `Relationships: ${relationshipCount}`,
      20,
      85
    );
  }

  doc.save(
    selectedReport.replaceAll(" ", "_") +
      ".pdf"
  );
};
const totalDocuments = documents.length;

const totalStorage = documents.reduce((sum, doc) => {
  return sum + parseFloat(doc.size || 0);
}, 0);

const largestDocument =
  documents.length > 0
    ? documents.reduce((max, doc) =>
        parseFloat(doc.size) >
        parseFloat(max.size)
          ? doc
          : max
      )
    : null;

const latestDocument =
  documents.length > 0
    ? documents[documents.length - 1]
    : null;

const analyzedDocuments =
  documents.filter(
    (doc) => doc.status === "Analysed"
  ).length;

const failedDocuments =
  documents.filter(
    (doc) => doc.status !== "Analysed"
  ).length;

const averageSize =
  totalDocuments > 0
    ? (
        totalStorage / totalDocuments
      ).toFixed(2)
    : 0;
    const healthScore =
  totalDocuments > 0
    ? Math.round(
        (analyzedDocuments /
          totalDocuments) *
          100
      )
    : 0;
    const saveToHistory = () => {
  const analyzedDoc =
  localStorage.getItem("lastUploadedDoc") ||
  "AYUSH Document";

  const exists = historyData.some(
    (item) =>
      item.documentName === analyzedDoc &&
      item.herbs === herbCount &&
      item.diseases === diseaseCount
  );

  if (exists) return;

  const newHistoryItem = {
    id: Date.now(),
    documentName: analyzedDoc,
    date: new Date().toLocaleString(),
    herbs: herbCount,
    diseases: diseaseCount,
    relationships: relationshipCount,
    nodes: nodeCount
  };

  const updatedHistory = [
    newHistoryItem,
    ...historyData
  ];

  setHistoryData(updatedHistory);

  localStorage.setItem(
    "ayushHistory",
    JSON.stringify(updatedHistory)
  );

};
  return (
  <div style={styles.page}>
    {/* Sidebar */}
    <div style={styles.sidebar}>
<div style={styles.logoContainer}>
    <h2
    style={{
      margin: 0,
      fontSize: "28px"
    }}
  >
    🌿 AYUSH
  </h2>

  <p
    style={{
      marginTop: "8px",
      fontSize: "18px",
      opacity: 0.85,
      color:"white"
    }}
  >
    Knowledge Intelligence System
  </p>
</div>
      

<button
  style={styles.menuBtn}
onClick={() => setActiveModule("dashboard")}>
  <FaTachometerAlt /> Dashboard
</button>

<button
  style={styles.menuBtn}
  onClick={() => navigate("/upload")}
>
  <FaUpload /> Upload Documents
</button>

<button
  style={styles.menuBtn}
  onClick={() => navigate("/recommendation")}
>
  <FaMagic /> Recommendations
</button>

<button
  style={styles.menuBtn}
onClick={() => setActiveModule("library")}>
  <FaFolderOpen /> Document Library
</button>

<button
  style={styles.menuBtn}
onClick={() => setActiveModule("reports")}>
  <FaFilePdf /> Insights
</button>

<button
  style={styles.menuBtn}
onClick={() => setActiveModule("history")}>
  <FaHistory /> History
</button>

<button
  style={styles.menuBtn}
onClick={() => setActiveModule("settings")}>
  <FaCog /> Settings
</button>
    </div>

    {/* Main Content */}
<div style={styles.main}>
{activeModule === "reports" && (
  <div style={styles.moduleContainer}>
    <h1>📊 Collection Insights Report</h1>
<button
  onClick={generateReport}
  style={styles.actionBtn}
>
  Generate Report
</button>
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(280px,1fr))",
        gap: "20px",
        marginTop: "25px"
      }}
    >
        
      <div style={styles.reportCard}>
        <h3>📄 Total Documents</h3>
        <h2>{totalDocuments}</h2>
      </div>

      <div style={styles.reportCard}>
        <h3>💾 Total Storage Used</h3>
        <h2>{totalStorage.toFixed(2)} MB</h2>
      </div>

      <div style={styles.reportCard}>
        <h3>📈 Average File Size</h3>
        <h2>{averageSize} MB</h2>
      </div>

      <div style={styles.reportCard}>
        <h3>✅ Documents Analysed</h3>
        <h2>{analyzedDocuments}</h2>
      </div>

      <div style={styles.reportCard}>
        <h3>❌ Failed Documents</h3>
        <h2>{failedDocuments}</h2>
      </div>

      <div style={styles.reportCard}>
        <h3>📦 Largest Document</h3>
        <p><h3>
          {largestDocument
            ? largestDocument.name
            : "N/A"}
        </h3></p>
      </div>
            <div style={styles.reportCard}>
  <h3>🏥 Collection Health Score</h3>
  <h2>{healthScore}%</h2>
</div>
      <div style={styles.reportCard}>
        <h3>🕒 Latest Upload</h3>
        <p><h4>
          {latestDocument
            ? latestDocument.name
            : "N/A"}
        </h4></p>
      </div>
    </div>
  </div>
)}

{activeModule === "history" && (
  <div style={styles.moduleContainer}>
    <h1>🕒 Analysis Timeline</h1>

    {historyData.length === 0 ? (
      <p>No analysis history found.</p>
    ) : (
      historyData.map((item) => (
        <div
          key={item.id}
          style={styles.historyCard}
        >
          <h3>📄 {item.documentName}</h3>

          <p>📅 {item.date}</p>

          <p>
            🌿 Herbs: {item.herbs}
          </p>

          <p>
            🤒 Diseases: {item.diseases}
          </p>

          <p>
            🔗 Relationships:
            {" "}
            {item.relationships}
          </p>

          <p>
            🧩 Nodes: {item.nodes}
          </p>
        </div>
      ))
    )}
  </div>
)}
{activeModule === "settings" && (
  <div style={styles.moduleContainer}>
    <h1>⚙️ Settings</h1>

    <div style={styles.moduleCard}>
      <h3>System Preferences</h3>

      <input
      type="checkbox"
      checked={settings.notifications}
      onChange={toggleNotifications}
    />
    {" "}Enable Notifications

  <label
    style={{
      display: "block",
      marginTop: "20px"
    }}
  >
    <input
      type="checkbox"
      checked={settings.autoSaveReports}
      onChange={toggleAutoSave}
    />
    {" "}Auto Save Reports
  </label>

<br/>
      {/* Default Report */}
      <div style={{ marginBottom: "20px" }}>
        <label>
          <strong>Default Report Type</strong>
        </label>

        <br />

        <select
          value={settings.defaultReport}
          onChange={(e) =>
            updateSettings({
              ...settings,
              defaultReport: e.target.value
            })
          }
          style={{
            marginTop: "10px",
            padding: "10px",
            width: "250px",
            borderRadius: "8px"
          }}
        >
          <option>
            Full AYUSH Report
          </option>

          <option>
            Herb Analysis Report
          </option>

          <option>
            Disease Analysis Report
          </option>
        </select>
      </div>

      {/* Export Format */}
      <div style={{ marginBottom: "30px" }}>
        <label>
          <strong>Export Format</strong>
        </label>

        <br />

        <select
          value={settings.exportFormat}
          onChange={(e) =>
            updateSettings({
              ...settings,
              exportFormat: e.target.value
            })
          }
          style={{
            marginTop: "10px",
            padding: "10px",
            width: "250px",
            borderRadius: "8px"
          }}
        >
          <option>PDF</option>
          <option>TXT</option>
        </select>
      </div>

      <hr />

      <h3 style={{ marginTop: "25px" }}>
        Data Management
      </h3>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          marginTop: "20px"
        }}
      >
        <button
          onClick={() => {
            localStorage.removeItem(
              "ayushHistory"
            );
            setHistoryData([]);
          }}
          style={{
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "12px 18px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          🗑 Clear History
        </button>

        <button
          onClick={() => {
            localStorage.removeItem(
              "ayushReports"
            );
            setReports([]);
          }}
          style={{
            background: "#f97316",
            color: "white",
            border: "none",
            padding: "12px 18px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          🗑 Clear Reports
        </button>

        <button
          onClick={() => {
            localStorage.removeItem(
              "ayushDocuments"
            );
            setDocuments([]);
          }}
          style={{
            background: "#dc2626",
            color: "white",
            border: "none",
            padding: "12px 18px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          🗑 Clear Documents
        </button>
      </div>

      <hr style={{ marginTop: "30px" }} />

      <h3 style={{ marginTop: "25px" }}>
        System Information
      </h3>

      <div
        style={{
          marginTop: "15px",
          lineHeight: "2"
        }}
      >
        <p>
          <strong>Version:</strong> 1.0
        </p>

        <p>
          <strong>Documents Stored:</strong>{" "}
          {documents.length}
        </p>

        <p>
          <strong>Reports Generated:</strong>{" "}
          {reports.length}
        </p>

        <p>
          <strong>History Records:</strong>{" "}
          {historyData.length}
        </p>
      </div>
    </div>
  </div>
)}
    {activeModule === "library" && (
  <div style={{ width: "100%" }}>
    <h1 style={styles.heading}>
      📚 Document Library
    </h1>

    <div style={styles.section}>
      <input
        type="text"
        placeholder="Search Documents..."
        value={docSearch}
        onChange={(e) =>
          setDocSearch(e.target.value)
        }
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #ddd",
          marginBottom: "20px"
        }}
      />

      <h3>
        Total Documents : {documents.length}
      </h3>

      <div
  style={{
    display: "grid",
    gridTemplateColumns:
"repeat(auto-fit,minmax(400px,1fr))",
    gap: "20px",
    marginTop: "25px"
  }}
>
  {documents
    .filter((doc) =>
      doc.name
        .toLowerCase()
        .includes(docSearch.toLowerCase())
    )
    .map((doc) => (
      <div
        key={doc.id}
        style={{
          background: "white",
          borderRadius: "18px",
          padding: "20px",
          minHeight: "280px",
display: "flex",
flexDirection: "column",
justifyContent: "space-between",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.08)",
          borderLeft:
            "5px solid #065f46"
        }}
      >
     <h3
  style={{
    color: "#065f46",
    marginBottom: "15px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  }}
>
  📄 {doc.name}
</h3>

        <p>
          <strong>Size:</strong> {doc.size}
        </p>

        <p>
          <strong>Date:</strong>{" "}
          {doc.uploadDate}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          {doc.status}
        </p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "15px"
          }}
        >

  <button
    style={styles.favoriteBtn}
    onClick={() => toggleFavorite(doc)}
  >
    {favoriteDocs.some(
      (fav) => fav.id === doc.id
    )
      ? "⭐ Favorited"
      : "☆ Favorite"}
  </button>


          <button
            onClick={() =>
              deleteDocument(doc.id)
            }
            style={{
              background: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "10px 15px",
              cursor: "pointer"
            }}
          >
            Delete
          </button>
        </div>
      </div>
    ))}
</div>
    </div>
  </div>
)}
{selectedDoc && (
  <div
    style={{
      marginTop: "30px",
      background: "white",
      padding: "25px",
      borderRadius: "20px",
      boxShadow:
        "0 10px 25px rgba(0,0,0,0.08)"
    }}
  >
    <h2 style={{
    color: "#065f46",
    marginBottom: "15px",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    whiteSpace: "normal",
    lineHeight: "1.5"
  }}>
      📄 {selectedDoc.name}
    </h2>

    <p>
      <strong>Size:</strong>{" "}
      {selectedDoc.size}
    </p>

    <p>
      <strong>Upload Date:</strong>{" "}
      {selectedDoc.uploadDate}
    </p>

    <p>
      <strong>Status:</strong>{" "}
      {selectedDoc.status}
    </p>
  </div>
)}
{activeModule === "dashboard" && (
<>      <h1 style={styles.heading}>
        AYUSH Knowledge Intelligence Dashboard
      </h1>
    
      {/* Statistics */}
      <div style={styles.statsGrid}>
        {stats.map((card, index) => (
          <div
            key={index}
            style={{
              ...styles.statCard,
              borderTop: `5px solid ${card.color}`
            }}
          >
<h3
  style={{
    fontSize: "42px",
    fontWeight: "700",
    color: card.color,
    margin: "0"
  }}
>
  {card.value}
</h3>            <p
  style={{
    fontSize: "16px",
    color: "#64748b",
    marginTop: "10px",
    fontWeight: "500"
  }}
>
  {card.title}
</p>
          </div>
        ))}
      </div>

      {/* OCR Summary */}
      <div style={styles.section}>
  <h2 style={styles.sectionTitle}>📄 OCR Summary</h2>

  <div style={styles.summaryGrid}>
    <div style={styles.summaryCard}>
      <div style={styles.summaryValue}>
        {ocrText.length}
      </div>
      <div style={styles.summaryLabel}>
        Characters Extracted
      </div>
    </div>

    <div style={styles.summaryCard}>
      <div style={styles.summaryValue}>
        {ocrText.split(" ").length}
      </div>
      <div style={styles.summaryLabel}>
        Words Extracted
      </div>
    </div>

    <div style={styles.summaryCard}>
      <div style={styles.summaryValue}>
        {entities.length}
      </div>
      <div style={styles.summaryLabel}>
        Entities Detected
      </div>
    </div>

    <div style={styles.summaryCard}>
      <div style={styles.summaryValue}>
        {relations.length}
      </div>
      <div style={styles.summaryLabel}>
        Relationships Found
      </div>
    </div>
  </div>
</div>

      {/* Graph Summary */}
      <div style={styles.section}>
  <h2 style={styles.sectionTitle}>🕸️ Knowledge Graph Summary</h2>

  <div style={styles.summaryGrid}>
    <div style={styles.summaryCard} >
        
      <div style={styles.summaryValue}>
        {nodeCount}
      </div>
      <div style={styles.summaryLabel}>
        Graph Nodes
      </div>
    </div>

    <div style={styles.summaryCard}>
      <div style={styles.summaryValue}>
        {edgeCount}
      </div>
      <div style={styles.summaryLabel}>
        Graph Edges
      </div>
    </div>

    <div style={styles.summaryCard}>
      <div style={styles.summaryValue}>
        {relationshipCount}
      </div>
      <div style={styles.summaryLabel}>
        Relationships
      </div>
    </div>

    <div style={styles.summaryCard}>
      <div style={styles.summaryValue}>
        {nodeCount > 0
          ? (edgeCount / nodeCount).toFixed(2)
          : 0}
      </div>
      <div style={styles.summaryLabel}>
        Connectivity Score
      </div>
    </div>
  </div>
</div>

      {/* Quick Actions */}
      <div style={styles.section}>
        <h2>Quick Actions</h2>

        <div style={styles.actionGrid}>
            <button
  style={styles.actionBtn}
  onClick={exportReport}
>
  Export PDF Report
</button>
          <button
            style={styles.actionBtn}
            onClick={() => navigate("/upload")}
          >
            Upload PDF
          </button>

          <button
            style={styles.actionBtn}
            onClick={() => navigate("/recommendation")}
          >
            Recommendation Engine
          </button>
        </div>
      </div>
<div style={styles.section}>
  <h2>📊 Analytics Dashboard</h2>
  <div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "30px",
    alignItems: "center"
  }}
>

  <div style={styles.chartContainer}>

    <PieChart width={500} height={350}>
      <Pie
        data={chartData}
        dataKey="value"
        nameKey="name"
        outerRadius={120}
        label
      >
        {chartData.map((entry, index) => (
          <Cell
            key={index}
            fill={COLORS[index % COLORS.length]}
          />
        ))}
      </Pie>

      <Tooltip />
      <Legend />
    </PieChart>
  </div>
  <div style={{ marginTop: "40px" }}>
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={analyticsData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />

      <Bar
        dataKey="count"
        fill="#065f46"
        radius={[8, 8, 0]}
      />
    </BarChart>
  </ResponsiveContainer>
</div>
</div>
</div>
      {/* AYUSH Insights */}
<div style={styles.section}>
  <h2>🧠 AYUSH Insights</h2>

  <div
    style={{
      display:"grid",
gridTemplateColumns:"1fr 1fr",
gap:"15px",
      marginTop: "15px"
    }}
  >
    <div style={styles.insightCard}>
      ✅ <strong>{herbCount}</strong> medicinal herbs identified
    </div>

    <div style={styles.insightCard}>
      🤒 <strong>{diseaseCount}</strong> diseases detected
    </div>

    <div style={styles.insightCard}>
      🔗 <strong>{relationshipCount}</strong> herb–disease relationships extracted
    </div>

    <div style={styles.insightCard}>
      🧩 <strong>{nodeCount}</strong> knowledge graph nodes generated
    </div>

    <div style={styles.insightCard}>
      📈 <strong>{edgeCount}</strong> graph connections established
    </div>

    <div style={styles.insightCard}>
      📄 <strong>{ocrText.length}</strong> characters processed from uploaded document
    </div>
  </div>
</div>
      {/* Knowledge Graph Preview */}
      <div style={styles.section}>
  <h2>Knowledge Graph Visualization</h2>

  {nodeCount > 0 ? (
    <div
      style={{
        height: "650px",
        borderRadius: "12px",
        overflow: "hidden"
      }}
    >
      <KnowledgeGraph graphData={graphData} />
    </div>
  ) : (
    <div style={styles.previewBox}>
      No graph available.
    </div>
  )}
</div>
</>
)}
    </div>
    
  </div>
);
}


const styles = {
    historyCard: {
  background: "white",
  padding: "20px",
  marginBottom: "15px",
  borderRadius: "15px",
  boxShadow:
    "0 8px 20px rgba(0,0,0,0.08)"
},
    reportCard: {
  background: "white",
  padding: "25px",
  borderRadius: "18px",
  boxShadow:
    "0 10px 25px rgba(0,0,0,0.08)",
  textAlign: "center"
},

    favoriteBtn: {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "8px",
  cursor: "pointer"
},
    moduleContainer: {
  flex: 1,
  padding: "30px",
  width: "100%"
},

moduleCard: {
  background: "white",
  padding: "30px",
  borderRadius: "20px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  marginTop: "20px",
  width: "100%",
  minHeight: "500px"
},
  page: {
    display: "flex",
    height: "100vh",   // change from minHeight
  overflow: "hidden",
 background: "linear-gradient(135deg,#f8fafc,#eef6f3)"},

  sidebar: {
  width: "280px",
   background: "linear-gradient(180deg,#064e3b,#065f46,#047857)",
  padding: "25px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
   position: "fixed",
  left: 0,
  top: 0,
  height: "100vh",
  boxShadow: "8px 0 25px rgba(0,0,0,0.15)",
  zIndex: 1000
},
  logo: {
    color: "white",
    marginBottom: "25px"
  },

 menuBtn: {
  padding: "14px",
  border: "none",
  borderRadius: "14px",
  background: "rgba(255,255,255,0.08)",
  color: "white",
  cursor: "pointer",
  textAlign: "left",
  display: "flex",
  alignItems: "center",
  gap: "12px",
  fontSize: "15px",
  fontWeight: "500",
  transition: "0.3s"
},

  main: {
    flex: 1,
  marginLeft: "330px", // sidebar width + padding
  padding: "30px",
  height: "100vh",
  overflowY: "auto",
  overflowX: "hidden"
  },

  heading: {
  fontSize: "34px",
  fontWeight: "700",
  background:
    "linear-gradient(90deg,#065f46,#10b981)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  marginBottom: "30px"
},

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "20px",
    marginBottom: "30px"
  },

 statCard: {
  background: "white",
  borderRadius: "18px",
  padding: "25px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  transition: "0.3s",
  cursor: "pointer"
},


section: {
  background: "rgba(255,255,255,0.95)",
  backdropFilter: "blur(12px)",
  borderRadius: "20px",
  padding: "28px",
  marginBottom: "25px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
  border: "1px solid rgba(255,255,255,0.4)"
},

  actionGrid: {
    display: "flex",
    gap: "15px"
  },

  actionBtn: {
    padding: "12px 22px",
    background: "#065f46",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  },

  previewBox: {
    padding: "40px",
    borderRadius: "12px",
    background: "#f1f5f9",
    textAlign: "center",
    color: "#64748b"
  },

  entityGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
  gap: "20px",
  marginBottom: "25px"
},
searchBox: {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ddd"
},
insightCard: {
  padding: "14px 18px",
  background: "#f8fafc",
  borderLeft: "5px solid #065f46",
  borderRadius: "10px",
  fontSize: "15px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
},
summaryGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "20px",
  marginTop: "20px"
},

summaryCard: {
  background: "linear-gradient(135deg, #ffffff, #f8fafc)",
  padding: "28px",
  borderRadius: "18px",
  textAlign: "center",
  boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
  border: "1px solid rgba(6,95,70,0.08)",
  transition: "all 0.3s ease"
},

summaryValue: {
  fontSize: "34px",
  fontWeight: "700",
  color: "#065f46",
  marginBottom: "10px"
},

summaryLabel: {
  color: "#64748b",
  fontSize: "14px"
},
chartContainer: {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  marginTop: "20px"
},
sectionTitle: {
  color: "#065f46",
  marginBottom: "20px",
  fontSize: "22px",
  fontWeight: "700"
},
logoContainer: {
  color: "white",
  marginBottom: "30px",
  borderBottom: "1px solid rgba(255,255,255,0.15)",
  paddingBottom: "20px"
},


};

export default Dashboard;