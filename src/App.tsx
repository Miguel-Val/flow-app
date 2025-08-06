import SimpleFlow from "./SimpleFlow";
import { ReactFlowProvider } from "@xyflow/react";

export default function App() {
    return (
        <ReactFlowProvider>
            <div style={{ height: "100%", width: "100%" }}>
                <SimpleFlow />
            </div>
        </ReactFlowProvider>
    );
}
