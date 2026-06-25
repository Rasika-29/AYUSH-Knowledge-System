/* WORKING CODE
import React from "react";
import ForceGraph2D from "react-force-graph-2d";

function KnowledgeGraph({ graphData }) {
  return (
    <div style={{ height: "600px", background: "#f8fafc", borderRadius: "12px" }}>
      <ForceGraph2D
  graphData={graphData}
  nodeAutoColorBy="type"
  linkDirectionalArrowLength={4}
  linkDirectionalArrowRelPos={1}
  linkLabel="label"

  // 👇 ADD THESE
  d3AlphaDecay={0.02}
  d3VelocityDecay={0.3}
  nodeRelSize={8}
  linkDistance={150}
  chargeStrength={-300}

  nodeCanvasObject={(node, ctx, globalScale) => {
    const label = node.id;
    const fontSize = 14 / globalScale;
    ctx.font = `${fontSize}px Sans-Serif`;
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    ctx.fillText(label, node.x, node.y - 12);
  }}
/>

    </div>
  );
}

export default KnowledgeGraph;
*/

/*
import React from "react";
import ReactFlow, {
  Background,
  Controls
} from "reactflow";
import "reactflow/dist/style.css";

const nodes = [
  {
    id: "1",
    position: { x: 100, y: 150 },
    data: { label: "Ashwagandha" },
    style: {
      background: "#16a34a",
      color: "white",
      padding: 10,
      borderRadius: 20
    }
  },
  {
    id: "2",
    position: { x: 400, y: 80 },
    data: { label: "Stress" },
    style: {
      background: "#dc2626",
      color: "white",
      padding: 10,
      borderRadius: 20
    }
  },
  {
    id: "3",
    position: { x: 400, y: 200 },
    data: { label: "Immunity" },
    style: {
      background: "#7c3aed",
      color: "white",
      padding: 10,
      borderRadius: 20
    }
  },
  {
    id: "4",
    position: { x: 100, y: 300 },
    data: { label: "Tulsi" },
    style: {
      background: "#16a34a",
      color: "white",
      padding: 10,
      borderRadius: 20
    }
  },
  {
    id: "5",
    position: { x: 400, y: 300 },
    data: { label: "Fever" },
    style: {
      background: "#dc2626",
      color: "white",
      padding: 10,
      borderRadius: 20
    }
  }
];

const edges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    label: "relieves",
    animated: true
  },
  {
    id: "e1-3",
    source: "1",
    target: "3",
    label: "enhances"
  },
  {
    id: "e4-5",
    source: "4",
    target: "5",
    label: "treats"
  }
];

function KnowledgeGraph() {
  return (
    <div style={{ height: 600, background: "#eef2ff", borderRadius: 12 }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default KnowledgeGraph;
*/

import React, { useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MarkerType
} from "reactflow";
import "reactflow/dist/style.css";

function KnowledgeGraph({ graphData }) {
  const [selectedNode, setSelectedNode] = useState(null);
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.6);

  const { nodes, edges } = useMemo(() => {

    const herbX = 100;
    const diseaseX = 600;

    let herbY = 100;
    let diseaseY = 100;

    const filteredLinks = graphData.links.filter(
      (link) => link.confidence >= confidenceThreshold
    );

    const formattedNodes = graphData.nodes.map((node) => {
      let position;

      if (node.type === "herb") {
        position = { x: herbX, y: herbY };
        herbY += 120;
      } else {
        position = { x: diseaseX, y: diseaseY };
        diseaseY += 120;
      }

      return {
        id: node.id,
        position,
        data: { label: node.id },
        style: {
          background:
            selectedNode === node.id
              ? "#f59e0b"
              : node.type === "herb"
              ? "#16a34a"
              : "#dc2626",
          color: "white",
          padding: 12,
          borderRadius: 25,
          fontWeight: 500
        }
      };
    });

    const formattedEdges = filteredLinks.map((link, index) => {
  const isConnected =
    selectedNode &&
    (link.source === selectedNode ||
      link.target === selectedNode);

  return {
    id: `e-${index}`,
    source: link.source,
    target: link.target,

    // 🔥 SHOW CONFIDENCE HERE
    label: `${link.label} (${(link.confidence * 100).toFixed(0)}%)`,

    title: link.tooltip,

    markerEnd: {
      type: MarkerType.ArrowClosed
    },

    // 🔥 COLOR BASED ON CONFIDENCE
    style: {
      stroke: link.confidence > 0.8
        ? "#16a34a"   // green = strong
        : link.confidence > 0.6
        ? "#f59e0b"   // orange = medium
        : "#dc2626",  // red = weak

      strokeWidth: selectedNode
        ? isConnected
          ? 3 + link.confidence * 3
          : 1
        : 2,

      opacity: selectedNode
        ? isConnected
          ? 1
          : 0.2
        : 1
    },

    // 🔥 MAKE LABEL MORE VISIBLE
    labelStyle: {
      fill: "#111",
      fontWeight: "bold",
      fontSize: 12
    }
  };
});

    return { nodes: formattedNodes, edges: formattedEdges };

  }, [graphData, selectedNode, confidenceThreshold]);

  return (
    <div style={{ height: 650, background: "#eef2ff", borderRadius: 12 }}>
      
      {/* 🔥 NEW FILTER UI */}
      <div style={{ padding: 10 }}>
        <label>Confidence Filter: </label>
        <input
          type="range"
          min="0.4"
          max="0.9"
          step="0.05"
          value={confidenceThreshold}
          onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
        />
        <span> {confidenceThreshold}</span>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        onNodeClick={(event, node) => {
          setSelectedNode(node.id);
        }}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default KnowledgeGraph;

/*
import React, { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  MarkerType
} from "reactflow";
import "reactflow/dist/style.css";

function KnowledgeGraph({ graphData }) {

  const { nodes, edges } = useMemo(() => {

    const herbX = 100;
    const diseaseX = 600;

    let herbY = 100;
    let diseaseY = 100;

    const formattedNodes = graphData.nodes.map((node) => {
      let position;

      if (node.type === "herb") {
        position = { x: herbX, y: herbY };
        herbY += 120;
      } else {
        position = { x: diseaseX, y: diseaseY };
        diseaseY += 120;
      }

      return {
        id: node.id,
        position,
        data: { label: node.id },
        style: {
          background: node.type === "herb" ? "#16a34a" : "#dc2626",
          color: "white",
          padding: 12,
          borderRadius: 25,
          fontWeight: 500
        }
      };
    });

    const formattedEdges = graphData.links.map((link, index) => ({
      id: `e-${index}`,
      source: link.source,
      target: link.target,
      label: link.confidence
        ? `${link.label} (${(link.confidence * 100).toFixed(1)}%)`
        : link.label,
      markerEnd: {
        type: MarkerType.ArrowClosed
      },
      style: {
        strokeWidth: link.confidence
          ? 2 + link.confidence * 3
          : 2,
        stroke: "#555"
      }
    }));

    return { nodes: formattedNodes, edges: formattedEdges };

  }, [graphData]);

  return (
    <div style={{ height: 650, background: "#eef2ff", borderRadius: 12 }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default KnowledgeGraph;
*/