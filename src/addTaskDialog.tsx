interface AddTaskDialogProps {
    showDialog: boolean;
    colorMode: string;
    newNodeLabel: string;
    onChange: (val: string) => void;
    onAdd: () => void;
    onCancel: () => void;
  }
  
  const AddTaskDialog = ({
    showDialog,
    colorMode,
    newNodeLabel,
    onChange,
    onAdd,
    onCancel,
  }: AddTaskDialogProps) => {
    if (!showDialog) return null;
  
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
      <div className="nodrag" style={dialogStyle}>
        <h3 style={{ margin: "0 0 16px 0" }}>Add New Task</h3>
        <input
          type="text"
          value={newNodeLabel}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter task name"
          style={inputStyle}
          onKeyDown={(e) => e.key === "Enter" && onAdd()}
          autoFocus
        />
        <div style={{ marginTop: "16px", display: "flex", gap: "8px" }}>
          <button onClick={onAdd} disabled={!newNodeLabel.trim()}>
            Add
          </button>
          <button onClick={onCancel}>Cancel</button>
        </div>
      </div>
    );
  };
  
  export default AddTaskDialog;
  