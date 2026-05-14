// textNode.js

import { useState, useEffect, useRef, useMemo } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from '../../components/common/BasePipelineNode/BasePipelineNode';
import { usePipelineStore } from '../../store/pipelineStore';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textAreaRef = useRef(null);
  const updateNodeField = usePipelineStore((state) => state.updateNodeField);
  const updateNodeInternals = useUpdateNodeInternals();

  // Extract variables synchronously during render
  const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...currText.matchAll(regex)];
    return [...new Set(matches.map(match => match[1]))];
  }, [currText]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setCurrText(newText);
    updateNodeField(id, 'text', newText);
  };

  // Handle resizing and notify React Flow
  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;
      
      const lines = currText.split('\n');
      const longestLine = Math.max(...lines.map(l => l.length));
      const newWidth = Math.max(150, longestLine * 6 + 12);
      textAreaRef.current.style.width = `${newWidth}px`;
    }
    // Notify React Flow that internals (handles/size) have changed
    updateNodeInternals(id);
  }, [currText, variables, id, updateNodeInternals]);

  const handles = useMemo(() => [
    ...variables.map((v, i) => ({
      type: 'target',
      position: Position.Left,
      id: v, 
      style: { top: `${(i + 1) * 100 / (variables.length + 1)}%` }
    })),
    { type: 'source', position: Position.Right, id: 'output' }
  ], [variables]);

  return (
    <BaseNode id={id} label="Text" handles={handles} color="#f59e0b">
      <label className="node-input-label">
        Text:
        <textarea 
          ref={textAreaRef}
          value={currText} 
          onChange={handleTextChange} 
          className="node-textarea"
          rows={1}
          placeholder="Type something or {{variable}}..."
        />
      </label>
    </BaseNode>
  );
};
