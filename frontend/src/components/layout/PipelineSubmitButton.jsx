// submit.js
import { usePipelineStore } from '../../store/pipelineStore';
import { toast } from 'sonner';

export const SubmitButton = () => {
    const { nodes, edges } = usePipelineStore((state) => ({
        nodes: state.nodes,
        edges: state.edges,
    }));

    const handleSubmit = async () => {
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                throw new Error('Failed to parse pipeline');
            }

            const data = await response.json();
            
            toast.success(
                `Pipeline Analysis: ${data.num_nodes} nodes, ${data.num_edges} edges, ${data.is_dag ? 'is a DAG' : 'is not a DAG'}`,
                {
                    description: `Nodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag ? 'Yes' : 'No'}`
                }
            );
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            toast.error('Error submitting pipeline. Is the backend running?');
        }
    };

    return (   
            <button className="submit-button" onClick={handleSubmit}>Submit</button>
    );
}
