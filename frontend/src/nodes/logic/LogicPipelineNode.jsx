import { Position } from 'reactflow';
import { BaseNode } from '../../components/common/BasePipelineNode/BasePipelineNode';

export const LogicNode = ({ id, data }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'condition' },
    { type: 'source', position: Position.Right, id: 'true', style: { top: '30%' } },
    { type: 'source', position: Position.Right, id: 'false', style: { top: '70%' } }
  ];

  return (
    <BaseNode id={id} label="Logic (If/Else)" handles={handles} color="#3b82f6">
      <div className="node-description">Route data based on a conditional expression.</div>
      <select className="node-select">
        <option>Equals</option>
        <option>Not Equals</option>
        <option>Contains</option>
        <option>Greater Than</option>
        <option>Less Than</option>
      </select>
    </BaseNode>
  );

};
