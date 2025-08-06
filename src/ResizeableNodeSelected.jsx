import { memo } from 'react';
import { Handle, Position, NodeResizer } from '@xyflow/react';

const ResizableNodeSelected = ({ data, selected }) => {
    return (
        <>
            <NodeResizer
                color="#ff0071"
                isVisible={selected}
                minWidth={50}
                minHeight={29.5}
            />
            <Handle type="target" position={Position.Left} />
            <div style={{ padding: 10 }}>{data.label}</div>
            <Handle type="source" position={Position.Right} />
        </>
    );
};

export default memo(ResizableNodeSelected);
