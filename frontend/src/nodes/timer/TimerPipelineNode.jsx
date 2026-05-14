import { Position } from 'reactflow';
import { BaseNode } from '../../components/common/BasePipelineNode/BasePipelineNode';


export const TimerNode = ({ id, data }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'in' },
    { type: 'source', position: Position.Right, id: 'out' }
  ];

  return (
    <BaseNode id={id} label="Timer" handles={handles} color="#10b981">
      <div className="node-description">Pauses execution for a set duration.</div>
      <label className="node-input-label">
        Delay (ms):
        <input type="number" className="node-input" defaultValue={1000} />
      </label>
    </BaseNode>
  );

};
