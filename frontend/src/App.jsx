import { PipelineToolbar, PipelineUI } from './components/layout';
import { Toaster } from 'sonner';

function App() {
  return (
    <div className="pipeline-container">
      <PipelineToolbar />
      <PipelineUI />
      <Toaster position="bottom-right" richColors closeButton expand/>
    </div>
  );
}

export default App;
