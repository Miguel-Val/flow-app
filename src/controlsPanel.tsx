import { Panel } from "@xyflow/react";
import type { ChangeEventHandler } from "react";


interface ControlsPanelProps {
  colorMode: string;
  onAdd: () => void;
  onGenerate: () => void;
  onChange: ChangeEventHandler<HTMLSelectElement>;
}

const ControlsPanel = ({ colorMode, onAdd, onGenerate, onChange }: ControlsPanelProps) => (
  <Panel position="top-right">
    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
      <button onClick={onAdd}>Add Task</button>
      <button onClick={onGenerate}>AI Generate</button>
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
);

export default ControlsPanel;
