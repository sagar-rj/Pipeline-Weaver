// src/App.js
import { useState, useEffect } from 'react';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { NodeConfigPanel } from './configPanel'; 

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-color)' }}>
      <div style={{ borderBottom: '1px solid var(--border-color)' }}>
        <PipelineToolbar isDarkMode={isDarkMode} onToggleTheme={toggleDarkMode} />
      </div>
      
      
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
         
         
         <div style={{ flex: 1, position: 'relative' }}>
            <PipelineUI />
         </div>

         
         <NodeConfigPanel />
         
      </div>

      <SubmitButton />
    </div>
  );
}

export default App;