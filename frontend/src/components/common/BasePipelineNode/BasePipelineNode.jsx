import { Handle } from 'reactflow';
import { usePipelineStore } from '../../../store/pipelineStore';
import './BasePipelineNode.css';

export const BaseNode = ({ id, label, children, handles = [], color = '#6366f1' }) => {
  const deleteNode = usePipelineStore((state) => state.deleteNode);

  return (
    <div className="base-node" style={{ '--node-color': color }}>
      <div className="node-header">
        <div className="node-header-content">
          <span className="node-label">{label}</span>
          <button 
            className="node-delete-btn" 
            onClick={() => deleteNode(id)}
            title="Delete Node"
          >
            ×
          </button>
        </div>
      </div>
      <div className="node-content">
        {children}
      </div>
      {handles.map((handle) => (
        <Handle
          key={`${id}-${handle.id || handle.type}-${handle.position}`}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{ ...handle.style, backgroundColor: color }}
          className={`node-handle ${handle.className || ''}`}
        />
      ))}
    </div>
  );
};

