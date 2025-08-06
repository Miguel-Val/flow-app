// flowData.ts
import { Position, type Node, type Edge } from "@xyflow/react";

export const BPMN_NODE_TYPES = {
  START_EVENT: "startEvent",
  END_EVENT: "endEvent",
  USER_TASK: "userTask",
  SERVICE_TASK: "serviceTask",
  EXCLUSIVE_GATEWAY: "exclusiveGateway",
  PARALLEL_GATEWAY: "parallelGateway",
} as const;

export const initialNodes: Node[] = [
  {
    id: "start-1",
    type: "input",
    data: { label: "Start Event" },
    position: { x: 0, y: 80 },
    sourcePosition: Position.Right,
  },
  {
    id: "task-1",
    type: "ResizableNodeSelected",
    data: { label: "User Task", nodeType: BPMN_NODE_TYPES.USER_TASK },
    position: { x: 250, y: 80 },
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
  },
  {
    id: "swimlane-table",
    type: "swimLaneTable",
    data: { width: 800, height: 150 },
    position: { x: 100, y: 300 },
    draggable: true,
  },
];

export const initialEdges: Edge[] = [];

let nodeId = 1;
export const getId = () => `node-${nodeId++}`;
