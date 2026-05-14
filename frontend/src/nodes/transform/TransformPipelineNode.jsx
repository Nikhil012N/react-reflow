import { Position } from 'reactflow';
import { BaseNode } from '../../components/common/BasePipelineNode/BasePipelineNode';

export const TransformNode = ({ id, data }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'input' },
    { type: 'source', position: Position.Right, id: 'output' }
  ];

  return (
    <BaseNode id={id} label="Transform" handles={handles} color="#f97316">
      <div className="node-description">Modify and format data strings.</div>
      <label className="node-input-label">
        Function:
        <select className="node-select">
          <option>Uppercase</option>
          <option>Lowercase</option>
          <option>Trim</option>
          <option>JSON Parse</option>
          <option>Regex Replace</option>
        </select>
      </label>
    </BaseNode>
  );

};
