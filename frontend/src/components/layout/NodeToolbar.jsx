// toolbar.js
import { DraggableNode } from '../common/DragableNodeItem/DraggableNodeItem';
import { SubmitButton } from './PipelineSubmitButton';
const typeLabelMap = {
    'customInput': 'Input',
    'llm': 'LLM',
    'customOutput': 'Output',
    'text': 'Text',
    'note': 'Note',
    'timer': 'Timer',
    'logic': 'Logic',
    'transform': 'Transform',
    'database': 'Database'
};
export const PipelineToolbar = () => {
    return (
        <div className="toolbar">
            <div className="toolbar-left">
                {
                    Object.keys(typeLabelMap).map((type) => (
                        <DraggableNode key={type} type={type} label={typeLabelMap[type]} />
                    ))
                }
            </div>
            <div className="toolbar-right">
                <SubmitButton />
            </div>
        </div>
    );
};
