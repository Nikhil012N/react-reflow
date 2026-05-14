import { Position } from 'reactflow';
import { BaseNode } from '../../components/common/BasePipelineNode/BasePipelineNode';

export const DatabaseNode = ({ id, data }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'query' },
    { type: 'source', position: Position.Right, id: 'results' }
  ];

  return (
    <BaseNode id={id} label="Database" handles={handles} color="#06b6d4">
      <label className="node-input-label">
        Table:
        <input type="text" className="node-input" placeholder="users, orders..." />
      </label>
      <label className="node-input-label">
        Action:
        <select className="node-select">
          <option>Select</option>
          <option>Insert</option>
          <option>Update</option>
          <option>Delete</option>
        </select>
      </label>
    </BaseNode>
  );

};
