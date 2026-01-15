// src/toolbar.js
import { DraggableNode } from './draggableNode';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
    setNodes: state.setNodes,
    setEdges: state.setEdges,
});

export const PipelineToolbar = ({ isDarkMode, onToggleTheme }) => {
    const { nodes, edges, setNodes, setEdges } = useStore(selector, shallow);


    const handleSave = () => {
        const pipelineData = { nodes, edges };
        localStorage.setItem('saved_pipeline', JSON.stringify(pipelineData));
        alert('Pipeline saved successfully!'); 
    };

    
    const handleLoad = () => {
        const savedData = localStorage.getItem('saved_pipeline');
        if (savedData) {
            const { nodes: savedNodes, edges: savedEdges } = JSON.parse(savedData);
            setNodes(savedNodes);
            setEdges(savedEdges);
        } else {
            alert('No saved pipeline found.');
        }
    };

    return (
        <div style={{ 
            padding: '10px', 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--surface-color)',
            flexWrap: 'wrap',
            gap: '10px'
        }}>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='note' label='Note' />
                <DraggableNode type='router' label='Router' />
                <DraggableNode type='slack' label='Slack Notification' />
                <DraggableNode type='translate' label='Translate' />
                <DraggableNode type='counter' label='Counter' />
            </div>

            
            <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                    onClick={handleSave}
                    style={{ 
                        background: 'transparent', 
                        border: '1px solid var(--primary-color)', 
                        color: 'var(--primary-color)' 
                    }}
                >
                    Save
                </button>
                
                <button 
                    onClick={handleLoad}
                    style={{ 
                        background: 'transparent', 
                        border: '1px solid var(--primary-color)', 
                        color: 'var(--primary-color)' 
                    }}
                >
                    Load
                </button>

                <button 
                    onClick={onToggleTheme}
                    style={{ 
                        background: 'transparent', 
                        border: '1px solid var(--border-color)', 
                        color: 'var(--text-primary)',
                        marginLeft: '10px'
                    }}
                >
                    {isDarkMode ? '☀️' : '🌙'}
                </button>
            </div>
        </div>
    );
};