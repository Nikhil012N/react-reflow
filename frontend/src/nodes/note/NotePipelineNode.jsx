import { BaseNode } from '../../components/common/BasePipelineNode/BasePipelineNode';

export const NoteNode = ({ id, data }) => {
  return (
    <BaseNode id={id} label="Note" handles={[]} color="#eab308">
      <div className="node-description">
        Internal documentation for your flow.
      </div>
      <textarea 
        className="node-textarea" 
        placeholder="Type your note here..."
        defaultValue={data?.note}
        style={{ minHeight: '80px' }}
      />
    </BaseNode>
  );

};
