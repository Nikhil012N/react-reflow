import { usePipelineStore } from '../../../store/pipelineStore';

export const DraggableNode = ({ type, label }) => {
    const addNode = usePipelineStore((state) => state.addNode);
    const getNodeID = usePipelineStore((state) => state.getNodeID);

    const setDraggingNode = usePipelineStore((state) => state.setDraggingNode);

    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    const onTouchStart = () => {
      setDraggingNode(type);
    };

    const handleClick = () => {

      // Check if we're on mobile/touch (simplistic check)
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      if (isTouch) {
        const nodeID = getNodeID(type);
        const newNode = {
          id: nodeID,
          type,
          position: { x: window.innerWidth / 2 - 100, y: window.innerHeight / 2 - 100 },
          data: { id: nodeID, nodeType: `${type}` },
        };
        addNode(newNode);
      }
    };
  
    return (
      <div
        className={`draggable-node ${type}`}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        onTouchStart={onTouchStart}
        onClick={handleClick}
        draggable
      >

          <span>{label}</span>
      </div>
    );
  };

  