// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------
import 'reactflow/dist/style.css';

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { usePipelineStore } from '../../store/pipelineStore';
import { InputNode, LLMNode, OutputNode, TextNode, LogicNode, DatabaseNode, NoteNode, TimerNode, TransformNode } from '../../nodes';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  note: NoteNode,
  timer: TimerNode,
  logic: LogicNode,
  transform: TransformNode,
  database: DatabaseNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect
  } = usePipelineStore(selector);

  const getInitNodeData = (nodeID, type) => {
    let nodeData = { id: nodeID, nodeType: `${type}` };
    return nodeData;
  }

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      if (event?.dataTransfer?.getData('application/reactflow')) {
        const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
        const type = appData?.nodeType;

        // check if the dropped element is valid
        if (typeof type === 'undefined' || !type) {
          return;
        }

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);
        const newNode = {
          id: nodeID,
          type,
          position,
          data: getInitNodeData(nodeID, type),
        };

        addNode(newNode);
      }
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const draggingNode = usePipelineStore((state) => state.draggingNode);
  const setDraggingNode = usePipelineStore((state) => state.setDraggingNode);

  const onTouchEnd = useCallback(
    (event) => {
      if (!draggingNode || !reactFlowInstance) return;

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const touch = event.changedTouches[0];

      const position = reactFlowInstance.project({
        x: touch.clientX - reactFlowBounds.left,
        y: touch.clientY - reactFlowBounds.top,
      });

      const nodeID = getNodeID(draggingNode);
      const newNode = {
        id: nodeID,
        type: draggingNode,
        position,
        data: getInitNodeData(nodeID, draggingNode),
      };

      addNode(newNode);
      setDraggingNode(null);
    },
    [reactFlowInstance, draggingNode, getNodeID, addNode, setDraggingNode]
  );

  return (
    <>
      <div 
        ref={reactFlowWrapper} 
        style={{ flexGrow: 1, minHeight: '500px' }}
        onTouchEnd={onTouchEnd}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          proOptions={proOptions}
          snapGrid={[gridSize, gridSize]}
          connectionLineType='smoothstep'
        >
          <Background color="#aaa" gap={gridSize} />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </>
  )
}
