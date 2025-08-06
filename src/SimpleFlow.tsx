import {
    useCallback,
    useState,
    useEffect,
    useRef,
    type ChangeEventHandler,
} from "react";
import {
    // NodeResizer,
    ReactFlow,
    Controls,
    Background,
    MiniMap,
    applyNodeChanges,
    applyEdgeChanges,
    addEdge,
    Panel,
    Position,
    type ColorMode,
    type Node,
    type Edge,
    type OnNodesChange,
    type OnEdgesChange,
    type OnConnect,
    type OnEdgesDelete,
    type Edge as EdgeType,
    useReactFlow,
    Handle,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

// const SwimLaneTableNode = ({ id, data, selected }: { id: string, data: { width: number, height: number }, selected: boolean }) => {
//   const width = data.width || 800;
//   const height = data.height || 150;
//   const { setNodes } = useReactFlow();

//   const onResize = (_: any, { width, height }: { width: number, height: number }) => {
//     setNodes((nds) =>
//       nds.map((node) =>
//         node.id === id
//           ? { ...node, data: { ...node.data, width, height } }
//           : node
//       )
//     );
//   };

//   return (
//     <div style={{ width, height, position: "relative" }}>
//       <NodeResizer
//         color="#888"
//         isVisible={selected}
//         minWidth={200}
//         minHeight={60}
//         onResize={onResize}
//       />
//       <table style={{ width: "100%", height: "100%", borderCollapse: "collapse" }}>
//         <tbody>
//           <tr><td style={{ border: "1px solid gray", height: "50px" }}>Lane 1</td></tr>
//           <tr><td style={{ border: "1px solid gray", height: "50px" }}>Lane 2</td></tr>
//           <tr><td style={{ border: "1px solid gray", height: "50px" }}>Lane 3</td></tr>
//         </tbody>
//       </table>
//     </div>
//   );
// };

// Custom node component with dynamic icon
const DynamicIconNode = ({
    data,
    id,
}: {
    data: {
        label: string;
        icon: React.ReactNode;
        shape?: "circle" | "rectangle";
    };
    id: string;
}) => {
    const isCircle = data.shape === "circle";
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(data.label);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleDoubleClick = () => {
        setIsEditing(true);
        setEditText(data.label);
        setTimeout(() => inputRef.current?.focus(), 0);
    };

    const handleSave = () => {
        if (editText.trim()) {
            // Update the node data through React Flow's setNodes
            const reactFlowInstance = useReactFlow();
            reactFlowInstance.setNodes((nds) =>
                nds.map((node) =>
                    node.id === id
                        ? {
                              ...node,
                              data: { ...node.data, label: editText.trim() },
                          }
                        : node
                )
            );
        }
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditText(data.label);
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleSave();
        } else if (e.key === "Escape") {
            handleCancel();
        }
    };

    return (
        <div
            style={{
                padding: "10px",
                width: isCircle ? "40px" : "100px",
                height: isCircle ? "40px" : "80px",
                fontSize: "12px",
                fontFamily:
                    '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif',
                fontWeight: "500",
                textAlign: "center",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #3c3c3c",
                borderRadius: isCircle ? "50%" : "8px",
                background: "#1e1e1e",
                color: "#f8f8f8",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                transition: "box-shadow 0.2s ease-in-out",
                cursor: "pointer",
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 4px 12px #ffffff14";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.15)";
            }}
            onDoubleClick={handleDoubleClick}
        >
            {/* Dynamic icon in top left - only render if icon exists */}
            {data.icon && (
                <div
                    style={{
                        position: "absolute",
                        top: "6px",
                        left: "6px",
                        width: "16px",
                        height: "16px",
                    }}
                >
                    {data.icon}
                </div>
            )}

            {isEditing ? (
                <input
                    ref={inputRef}
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={handleSave}
                    style={{
                        background: "transparent",
                        border: "none",
                        outline: "none",
                        color: "#f8f8f8",
                        fontSize: "12px",
                        fontFamily:
                            '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif',
                        fontWeight: "500",
                        textAlign: "center",
                        width: "100%",
                        maxWidth: "100%",
                        padding: "0",
                        margin: "0",
                    }}
                />
            ) : (
                <span
                    style={{
                        display: "block",
                        lineHeight: "1.2",
                        whiteSpace: "normal", // allow wrapping
                        wordBreak: "break-word", // break long words
                        maxWidth: "100%", // ensure it doesn't overflow the node
                    }}
                >
                    {data.label}
                </span>
            )}

            {!isCircle && (
                <Handle
                    type="target"
                    position={Position.Left}
                    style={{ background: "#bebebe" }}
                />
            )}
            <Handle
                type="source"
                position={Position.Right}
                style={{ background: "#bebebe" }}
            />
        </div>
    );
};

// 2. Register nodeTypes
const nodeTypes = {
    dynamicIconNode: DynamicIconNode,
};

// Icon definitions
const ICONS = {
    user: (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
        >
            <path
                d="M5 21C5 17.134 8.13401 14 12 14C15.866 14 19 17.134 19 21M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    ),
    service: (
        <svg
            width="16"
            height="16"
            viewBox="0 -960 960 960"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="m234-480-12-60q-12-5-22.5-10.5T178-564l-58 18-40-68 46-40q-2-13-2-26t2-26l-46-40 40-68 58 18q11-8 21.5-13.5T222-820l12-60h80l12 60q12 5 22.5 10.5T370-796l58-18 40 68-46 40q2 13 2 26t-2 26l46 40-40 68-58-18q-11 8-21.5 13.5T326-540l-12 60h-80Zm40-120q33 0 56.5-23.5T354-680q0-33-23.5-56.5T274-760q-33 0-56.5 23.5T194-680q0 33 23.5 56.5T274-600ZM592-40l-18-84q-17-6-31.5-14.5T514-158l-80 26-56-96 64-56q-2-18-2-36t2-36l-64-56 56-96 80 26q14-11 28.5-19.5T574-516l18-84h112l18 84q17 6 31.5 14.5T782-482l80-26 56 96-64 56q2 18 2 36t-2 36l64 56-56 96-80-26q-14 11-28.5 19.5T722-124l-18 84H592Zm56-160q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35Z"
                fill="currentColor"
            />
        </svg>
    ),
    manual: (
        <svg
            width="16"
            height="16"
            viewBox="0 0 512 512"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M82.42,209.08h0c15.06-6.62,32.38,1.31,38.5,17.62L156,312h11.27V80c0-17.6,13.3-32,29.55-32h0c16.26,0,29.55,14.4,29.55,32V231.75l14.78.25V32c0-17.6,13.3-32,29.55-32h0C287,0,300.25,14.4,300.25,32V231.75L315,232V64c0-17.6,13.3-32,29.55-32h0c16.26,0,29.55,14.4,29.55,32V247.75l14.78.25V128c0-17.6,13.3-32,29.55-32h0C434.7,96,448,110.4,448,128V344c0,75.8-37.13,168-169,168-40.8,0-79.42-7-100.66-21a121.41,121.41,0,0,1-33.72-33.31,138,138,0,0,1-16-31.78L66.16,250.77C60.05,234.46,67.36,215.71,82.42,209.08Z"
                fill="currentColor"
            />
        </svg>
    ),
    default: null, // No icon for default node type
};

const initialNodes: Node[] = [
    {
        id: "start-1",
        type: "dynamicIconNode",
        position: { x: 0, y: 80 },
        data: {
            label: "Start",
            icon: null,
            shape: "circle",
        },
        sourcePosition: Position.Right,
    },
    {
        id: "task-1",
        position: { x: 250, y: 80 },
        type: "dynamicIconNode",
        data: {
            label: "Register User online order in the system",
            icon: ICONS.user,
        },
        sourcePosition: Position.Right,
        targetPosition: Position.Left,
    },
    // New node with service icon
    {
        id: "user-node",
        type: "dynamicIconNode",
        position: { x: 500, y: 80 },
        data: {
            label: "Change status in PowerClerk to 'Meter installation completed'",
            icon: ICONS.service,
        },
        sourcePosition: Position.Right,
        targetPosition: Position.Left,
    },
];

// Add the table node
// {
//     id: "swimlane-table",
//     type: "swimLaneTable",
//     position: { x: 100, y: 300 },
//     data: { width: 800, height: 150 },
//     draggable: true,
// },

const initialEdges: Edge[] = [];

// Add node id generator at the top level
let nodeId = 1; // start at a high number to avoid conflicts
const getId = () => `node-${nodeId++}`;

const SimpleFlow = () => {
    const [colorMode, setColorMode] = useState<ColorMode>("dark");
    const [nodes, setNodes] = useState<Node[]>(initialNodes);
    const [edges, setEdges] = useState<Edge[]>(initialEdges);
    const [showDialog, setShowDialog] = useState(false);
    const [newNodeLabel, setNewNodeLabel] = useState("");
    const [selectedNodeType, setSelectedNodeType] = useState<
        "user" | "service" | "manual" | "default"
    >("user");
    const [showIconPanel, setShowIconPanel] = useState(false);
    const [iconPanelPosition, setIconPanelPosition] = useState({ x: 0, y: 0 });
    const [currentConnectionState, setCurrentConnectionState] =
        useState<any>(null);
    const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
    const [editingText, setEditingText] = useState("");
    const { screenToFlowPosition } = useReactFlow(); // <-- get screenToFlowPosition

    // Close icon panel when pressing Escape key
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (showIconPanel && event.key === "Escape") {
                setShowIconPanel(false);
                setCurrentConnectionState(null);
                setSelectedNodeType("user");
            }
        };

        if (showIconPanel) {
            document.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [showIconPanel]);

    const onNodesChange: OnNodesChange = useCallback(
        (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
        []
    );

    const onEdgesChange: OnEdgesChange = useCallback(
        (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
        []
    );

    const onEdgesDelete: OnEdgesDelete = useCallback(
        (edgesToDelete: EdgeType[]) => {
            setEdges((eds) =>
                eds.filter(
                    (edge) =>
                        !edgesToDelete.some(
                            (toDelete) => toDelete.id === edge.id
                        )
                )
            );
        },
        []
    );

    const getEdgeStyle = useCallback(
        (mode: ColorMode) => ({
            stroke: mode === "dark" ? "#fff" : "#222",
            strokeWidth: 1,
        }),
        []
    );

    const onConnect: OnConnect = useCallback(
        (connection) => {
            const { source, target } = connection;
            if (!source || !target) return;

            const newEdge: Edge = {
                id: `e${source}-${target}`,
                source,
                target,
                type: "smoothstep",
                focusable: true,
                style: getEdgeStyle(colorMode),
            };

            setEdges((eds) => addEdge(newEdge, eds));
        },
        [colorMode, getEdgeStyle]
    );

    const onAdd = useCallback(() => {
        setShowDialog(true);
    }, []);

    const onChange: ChangeEventHandler<HTMLSelectElement> = (evt) => {
        const newMode = evt.target.value as ColorMode;
        setColorMode(newMode);
    };

    // Update existing edges when colorMode changes
    useEffect(() => {
        setEdges((eds) =>
            eds.map((edge) => ({
                ...edge,
                style: getEdgeStyle(colorMode),
            }))
        );
    }, [colorMode, getEdgeStyle]);
    const handleGenerateFromText = useCallback(async () => {
        // Placeholder for AI integration
        const description = prompt("Describe your business process:");
        if (!description) return;

        // TODO: Call AI API to generate BPMN from text
        console.log("Generating BPMN from:", description);
        // This is where you'd call your backend AI endpoint
    }, []);

    const handleAddNode = useCallback(() => {
        if (!newNodeLabel.trim()) return;

        const rightmostNode = nodes.reduce(
            (max, node) => (node.position.x > max.position.x ? node : max),
            nodes[0]
        );

        const newNode: Node = {
            id: `node-${crypto.randomUUID()}`,
            data: {
                label: newNodeLabel,
                icon: ICONS[selectedNodeType],
            },
            position: {
                x: (rightmostNode?.position.x || 0) + 250,
                y: rightmostNode?.position.y || 80,
            },
            type: "dynamicIconNode",
            sourcePosition: Position.Right,
            targetPosition: Position.Left,
        };

        setNodes((nds) => [...nds, newNode]);
        setShowDialog(false);
        setNewNodeLabel("");
        setSelectedNodeType("user");
    }, [nodes, newNodeLabel, selectedNodeType]);

    const onConnectEnd = useCallback(
        (event: MouseEvent | TouchEvent, connectionState: any) => {
            if (!connectionState.isValid) {
                const { clientX, clientY } =
                    "changedTouches" in event ? event.changedTouches[0] : event;

                // Store connection state and show icon panel at drop position
                setCurrentConnectionState(connectionState);
                setIconPanelPosition({ x: clientX, y: clientY });
                setShowIconPanel(true);
                setSelectedNodeType("user"); // Reset to default
            }
        },
        []
    );

    const handleIconSelection = useCallback(
        (nodeType: "user" | "service" | "manual" | "default") => {
            if (!currentConnectionState) return;

            const id = getId();
            const flowPos = screenToFlowPosition({
                x: iconPanelPosition.x,
                y: iconPanelPosition.y,
            });

            const newNode = {
                id,
                data: {
                    label: `New ${nodeType} Task`,
                    icon: ICONS[nodeType],
                },
                position: flowPos,
                type: "dynamicIconNode",
                sourcePosition: Position.Right,
                targetPosition: Position.Left,
            };

            setNodes((nds) => nds.concat(newNode));
            setEdges((eds) =>
                eds.concat({
                    id: `e${currentConnectionState.fromNode.id}-${id}`,
                    source: currentConnectionState.fromNode.id,
                    target: id,
                    type: "smoothstep",
                    style: getEdgeStyle(colorMode),
                })
            );

            // Hide panel and reset
            setShowIconPanel(false);
            setSelectedNodeType("user");
            setCurrentConnectionState(null);
        },
        [
            iconPanelPosition,
            screenToFlowPosition,
            setNodes,
            setEdges,
            getEdgeStyle,
            colorMode,
            currentConnectionState,
        ]
    );

    const handleNodeDoubleClick = useCallback(
        (nodeId: string, currentLabel: string) => {
            setEditingNodeId(nodeId);
            setEditingText(currentLabel);
        },
        []
    );

    const handleEditSave = useCallback(() => {
        if (editingNodeId && editingText.trim()) {
            setNodes((nds) =>
                nds.map((node) =>
                    node.id === editingNodeId
                        ? {
                              ...node,
                              data: { ...node.data, label: editingText.trim() },
                          }
                        : node
                )
            );
        }
        setEditingNodeId(null);
        setEditingText("");
    }, [editingNodeId, editingText]);

    const handleEditCancel = useCallback(() => {
        setEditingNodeId(null);
        setEditingText("");
    }, []);

    const dialogStyle = {
        position: "absolute" as const,
        left: "50%",
        top: "20%",
        transform: "translate(-50%, -50%)",
        padding: "20px",
        background: colorMode === "dark" ? "#1a1a1a" : "white",
        color: colorMode === "dark" ? "white" : "black",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        zIndex: 4,
        border: colorMode === "dark" ? "1px solid #333" : "1px solid #ddd",
    };

    const inputStyle = {
        marginRight: "8px",
        padding: "8px",
        borderRadius: "4px",
        border: colorMode === "dark" ? "1px solid #333" : "1px solid #ddd",
        background: colorMode === "dark" ? "#333" : "white",
        color: colorMode === "dark" ? "white" : "black",
    };

    return (
        <div style={{ width: "100vw", height: "100vh" }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onConnectEnd={onConnectEnd} // <-- add this line
                onEdgesDelete={onEdgesDelete}
                colorMode={colorMode}
                fitView
                snapToGrid={true}
                snapGrid={[16, 16]}
                nodesDraggable={true}
                nodesConnectable={true}
                elementsSelectable={true}
                deleteKeyCode={["Backspace", "Delete", "KeyX"]}
                nodeTypes={nodeTypes} // <-- pass nodeTypes
            >
                <Panel position="top-right">
                    <div
                        style={{
                            display: "flex",
                            gap: "8px",
                            alignItems: "center",
                        }}
                    >
                        <button onClick={onAdd}>Add Task</button>
                        <button
                            onClick={handleGenerateFromText}
                            // style={{ background: "#201e1eff" }}
                        >
                            AI Generate
                        </button>
                        <select
                            className="xy-theme__select"
                            onChange={onChange}
                            value={colorMode}
                            data-testid="colormode-select"
                        >
                            <option value="dark">dark</option>
                            <option value="light">light</option>
                            <option value="system">system</option>
                        </select>
                    </div>
                </Panel>
                {/* Removed ViewportPortal table overlay */}
                <MiniMap />
                <Background gap={16} size={1} color="#333" />
                <Controls />
            </ReactFlow>

            {showDialog && (
                <div className="nodrag" style={{ ...dialogStyle, width: 400 }}>
                    <h3 style={{ margin: "0 0 16px 0" }}>Add New Task</h3>

                    {/* Node Type Selection Panel */}
                    <div style={{ marginBottom: "16px" }}>
                        <label
                            style={{
                                display: "block",
                                marginBottom: "8px",
                                fontWeight: "500",
                            }}
                        >
                            Choose Task Type:
                        </label>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: "8px",
                            }}
                        >
                            {[
                                {
                                    key: "user",
                                    label: "User Task",
                                    icon: ICONS.user,
                                },
                                {
                                    key: "service",
                                    label: "Service Task",
                                    icon: ICONS.service,
                                },
                                {
                                    key: "manual",
                                    label: "Manual Task",
                                    icon: ICONS.manual,
                                },
                                {
                                    key: "default",
                                    label: "Default Task",
                                    icon: ICONS.default,
                                },
                            ].map(({ key, label, icon }) => (
                                <div
                                    key={key}
                                    onClick={() =>
                                        setSelectedNodeType(
                                            key as
                                                | "user"
                                                | "service"
                                                | "manual"
                                                | "default"
                                        )
                                    }
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        padding: "12px",
                                        border: `2px solid ${
                                            selectedNodeType === key
                                                ? "#4a9eff"
                                                : colorMode === "dark"
                                                ? "#444"
                                                : "#ddd"
                                        }`,
                                        borderRadius: "8px",
                                        background:
                                            selectedNodeType === key
                                                ? colorMode === "dark"
                                                    ? "#1a3a5f"
                                                    : "#e3f2fd"
                                                : "transparent",
                                        cursor: "pointer",
                                        transition: "all 0.2s ease",
                                        minHeight: "80px",
                                        justifyContent: "center",
                                    }}
                                    onMouseEnter={(e) => {
                                        if (selectedNodeType !== key) {
                                            e.currentTarget.style.borderColor =
                                                "#4a9eff";
                                            e.currentTarget.style.background =
                                                colorMode === "dark"
                                                    ? "#2a2a2a"
                                                    : "#f5f5f5";
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (selectedNodeType !== key) {
                                            e.currentTarget.style.borderColor =
                                                colorMode === "dark"
                                                    ? "#444"
                                                    : "#ddd";
                                            e.currentTarget.style.background =
                                                "transparent";
                                        }
                                    }}
                                >
                                    <div
                                        style={{
                                            width: "24px",
                                            height: "24px",
                                            marginBottom: "8px",
                                            color:
                                                selectedNodeType === key
                                                    ? "#4a9eff"
                                                    : "currentColor",
                                        }}
                                    >
                                        {icon || (
                                            <div
                                                style={{
                                                    width: "24px",
                                                    height: "24px",
                                                    border: "2px dashed #ccc",
                                                    borderRadius: "4px",
                                                }}
                                            />
                                        )}
                                    </div>
                                    <span
                                        style={{
                                            fontSize: "12px",
                                            textAlign: "center",
                                            color:
                                                selectedNodeType === key
                                                    ? "#4a9eff"
                                                    : "currentColor",
                                            fontWeight:
                                                selectedNodeType === key
                                                    ? "600"
                                                    : "400",
                                            fontFamily:
                                                '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif',
                                        }}
                                    >
                                        {label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Task Name Input */}
                    <div style={{ marginBottom: "16px" }}>
                        <label
                            style={{
                                display: "block",
                                marginBottom: "4px",
                                fontWeight: "500",
                            }}
                        >
                            Task Name:
                        </label>
                        <input
                            type="text"
                            value={newNodeLabel}
                            onChange={(e) => setNewNodeLabel(e.target.value)}
                            placeholder="Enter task name"
                            style={inputStyle}
                            onKeyDown={(e) =>
                                e.key === "Enter" && handleAddNode()
                            }
                            autoFocus
                        />
                    </div>

                    {/* Action Buttons */}
                    <div
                        style={{
                            display: "flex",
                            gap: "8px",
                            justifyContent: "flex-end",
                        }}
                    >
                        <button onClick={() => setShowDialog(false)}>
                            Cancel
                        </button>
                        <button
                            onClick={handleAddNode}
                            disabled={!newNodeLabel.trim()}
                            style={{
                                background: !newNodeLabel.trim()
                                    ? "#666"
                                    : "#4a9eff",
                                color: "white",
                                border: "none",
                                padding: "8px 16px",
                                borderRadius: "4px",
                                cursor: !newNodeLabel.trim()
                                    ? "not-allowed"
                                    : "pointer",
                            }}
                        >
                            Add Task
                        </button>
                    </div>
                </div>
            )}

            {/* Icon Selection Panel for Connection Drop */}
            {showIconPanel && (
                <div
                    className="nodrag"
                    data-icon-panel
                    style={{
                        position: "fixed",
                        left: iconPanelPosition.x,
                        top: iconPanelPosition.y,
                        transform: "translate(-50%, -100%)",
                        background: colorMode === "dark" ? "#1a1a1a" : "white",
                        border:
                            colorMode === "dark"
                                ? "1px solid #333"
                                : "1px solid #ddd",
                        borderRadius: "8px",
                        padding: "12px",
                        boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
                        zIndex: 1000,
                        marginBottom: "8px",
                    }}
                >
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(2, 1fr)",
                            gap: "8px",
                        }}
                    >
                        {[
                            { key: "user", label: "User", icon: ICONS.user },
                            {
                                key: "service",
                                label: "Service",
                                icon: ICONS.service,
                            },
                            {
                                key: "manual",
                                label: "Manual",
                                icon: ICONS.manual,
                            },
                            {
                                key: "default",
                                label: "Default",
                                icon: ICONS.default,
                            },
                        ].map(({ key, label, icon }) => (
                            <div
                                key={key}
                                onClick={() =>
                                    handleIconSelection(
                                        key as
                                            | "user"
                                            | "service"
                                            | "manual"
                                            | "default"
                                    )
                                }
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    padding: "8px",
                                    border: `2px solid ${
                                        colorMode === "dark" ? "#444" : "#ddd"
                                    }`,
                                    borderRadius: "6px",
                                    background: "transparent",
                                    cursor: "pointer",
                                    transition: "all 0.2s ease",
                                    minWidth: "60px",
                                    minHeight: "50px",
                                    justifyContent: "center",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor =
                                        "#4a9eff";
                                    e.currentTarget.style.background =
                                        colorMode === "dark"
                                            ? "#2a2a2a"
                                            : "#f5f5f5";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor =
                                        colorMode === "dark" ? "#444" : "#ddd";
                                    e.currentTarget.style.background =
                                        "transparent";
                                }}
                            >
                                <div
                                    style={{
                                        width: "20px",
                                        height: "20px",
                                        marginBottom: "4px",
                                        color: "white",
                                    }}
                                >
                                    {icon || (
                                        <div
                                            style={{
                                                width: "20px",
                                                height: "20px",
                                                border: "2px dashed #ccc",
                                                borderRadius: "4px",
                                            }}
                                        />
                                    )}
                                </div>
                                <span
                                    style={{
                                        fontSize: "10px",
                                        textAlign: "center",
                                        color: "white",
                                        fontFamily:
                                            '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif',
                                    }}
                                >
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SimpleFlow;
