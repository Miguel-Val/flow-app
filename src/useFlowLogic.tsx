// useFlowLogic.ts
import { useCallback, useState, useEffect } from "react";
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  type Node,
  type Edge,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  type OnEdgesDelete,
  type Edge as EdgeType,
  type ColorMode,
} from "@xyflow/react";
import { getId } from "./flowData.tsx";

export const useFlowLogic = (initialNodes: Node[], initialEdges: Edge[], colorMode: ColorMode) => {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const getEdgeStyle = useCallback(
    (mode: ColorMode) => ({
      stroke: mode === "dark" ? "#fff" : "#222",
      strokeWidth: 1,
    }),
    []
  );

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect: OnConnect = useCallback(
    (connection) => {
      if (!connection.source || !connection.target) return;
      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            id: `e${connection.source}-${connection.target}`,
            type: "smoothstep",
            style: getEdgeStyle(colorMode),
          },
          eds
        )
      );
    },
    [colorMode, getEdgeStyle]
  );

  const onEdgesDelete: OnEdgesDelete = useCallback(
    (edgesToDelete: EdgeType[]) => {
      setEdges((eds) => eds.filter((e) => !edgesToDelete.some((del) => del.id === e.id)));
    },
    []
  );

  useEffect(() => {
    setEdges((eds) => eds.map((edge) => ({ ...edge, style: getEdgeStyle(colorMode) })));
  }, [colorMode, getEdgeStyle]);

  return { nodes, edges, setNodes, setEdges, onNodesChange, onEdgesChange, onConnect, onEdgesDelete, getEdgeStyle };
};
