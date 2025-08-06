// useAiGenerator.ts
import { BPMN_NODE_TYPES, getId } from "./flowData.tsx";
import { type Node, Position } from "@xyflow/react";

export const useAiGenerator = (setNodes: React.Dispatch<React.SetStateAction<Node[]>>) => {
  const generateFromText = async () => {
    const description = prompt("Describe your business process:");
    if (!description) return;

    // TODO: Replace with real API integration
    console.log("AI generating BPMN for:", description);

    // Example: Simple generated node (stubbed)
    const newNode: Node = {
      id: getId(),
      type: "default",
      data: { label: "AI-Generated Task", nodeType: BPMN_NODE_TYPES.USER_TASK },
      position: { x: 400, y: 200 },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
    };

    setNodes((nodes) => [...nodes, newNode]);
  };

  return { generateFromText };
};
