import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function SearchKnowledge() {
  const location = useLocation();

  const analysis = location.state?.analysis || {};
  const entities = analysis.entities || [];
  const relations = analysis.relations || [];

  const [searchTerm, setSearchTerm] = useState("");

  const filteredEntities = entities.filter((entity) =>
    entity.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredRelations = relations.filter(
    (relation) =>
      relation.herb?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      relation.disease?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{
        padding: "30px",
        background: "#f8fafc",
        minHeight: "100vh"
      }}
    >
      <h1
        style={{
          color: "#065f46",
          marginBottom: "20px"
        }}
      >
        🔍 Search AYUSH Knowledge Base
      </h1>

      <input
        type="text"
        placeholder="Search herb, disease, treatment..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: "100%",
          padding: "14px",
          borderRadius: "10px",
          border: "1px solid #d1d5db",
          marginBottom: "25px",
          fontSize: "15px"
        }}
      />

      {/* Entity Results */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
          marginBottom: "25px"
        }}
      >
        <h2>🌿 Entity Results</h2>

        {filteredEntities.length > 0 ? (
          filteredEntities.map((entity, index) => (
            <div
              key={index}
              style={{
                padding: "10px",
                marginTop: "10px",
                background: "#f1f5f9",
                borderRadius: "8px"
              }}
            >
              <strong>{entity.text}</strong> ({entity.label})
            </div>
          ))
        ) : (
          <p>No matching entities found.</p>
        )}
      </div>

      {/* Relationship Results */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
        }}
      >
        <h2>🔗 Herb–Disease Relationships</h2>

        {filteredRelations.length > 0 ? (
          filteredRelations.map((relation, index) => (
            <div
              key={index}
              style={{
                padding: "12px",
                marginTop: "10px",
                background: "#ecfdf5",
                borderRadius: "8px"
              }}
            >
              <strong>Herb:</strong> {relation.herb}
              <br />
              <strong>Disease:</strong> {relation.disease}
              <br />
              <strong>Treatment:</strong>{" "}
              {relation.treatment || "N/A"}
            </div>
          ))
        ) : (
          <p>No matching relationships found.</p>
        )}
      </div>
    </div>
  );
}

export default SearchKnowledge;
