import { NodeResizer, useReactFlow } from "@xyflow/react";
import type { OnResize } from "@xyflow/react";

interface SwimLaneTableNodeProps {
  id: string;
  data: { width?: number; height?: number };
  selected: boolean;
}

const SwimLaneTableNode = ({ id, data, selected }: SwimLaneTableNodeProps) => {
  const width = data.width || 800;
  const height = data.height || 150;
  const { setNodes } = useReactFlow();

 

const onResize: OnResize = (_, { width, height }) => {
  setNodes((nds) =>
    nds.map((node) =>
      node.id === id
        ? { ...node, data: { ...node.data, width, height } }
        : node
    )
  );
};

//TODO: Add a way to add and remove lanes
  const lanes = ["Lane 1", "Lane 2", "Lane 3"];

  return (
    <div style={{ width, height, position: "relative" }}>
      <NodeResizer
        color="#888"
        isVisible={selected}
        minWidth={200}
        minHeight={60}
        onResize={onResize}
      />
      <table style={{ width: "100%", height: "100%", borderCollapse: "collapse" }}>
        <tbody>
          {lanes.map((label, index) => (
            <tr key={index}>
              <td
                style={{
                  border: "1px solid gray",
                  height: `${100 / lanes.length}%`,
                  position: "relative",
                }}
              >
                <LaneLabel label={label} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SwimLaneTableNode;

/** Extracted LaneLabel as a subcomponent */
const LaneLabel = ({ label }: { label: string }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      top: "50%",
      transform: "translateY(-50%) rotate(-90deg)",
      transformOrigin: "left top",
      color: "#000",
      padding: "4px 0",
      fontWeight: "bold",
      fontSize: "14px",
      textAlign: "center",
      whiteSpace: "nowrap",
      borderBottom: "2px solid #000",
      display: "inline-block",
    }}
  >
    {label}
  </div>
);
