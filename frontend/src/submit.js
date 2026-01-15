// src/submit.js
import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [modalData, setModalData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nodes, edges }),
            });

            const data = await response.json();
            setModalData(data); // Open Modal with Data
        } catch (error) {
            console.error(error);
            alert("Error: Could not connect to backend.");
        } finally {
            setIsLoading(false);
        }
    };

    const closeModal = () => setModalData(null);

    return (
        <>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                borderTop: '1px solid var(--border-color)',
                background: 'var(--surface-color)'
            }}>
                <button type="button" onClick={handleSubmit} disabled={isLoading}>
                    {isLoading ? 'Submitting...' : 'Submit'}
                </button>
            </div>

            {modalData && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        background: 'var(--surface-color)',
                        padding: '25px',
                        borderRadius: '12px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                        minWidth: '300px',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-color)'
                    }}>
                        <h2 style={{ marginTop: 0, color: 'var(--primary-color)' }}>Pipeline Analysis</h2>
                        
                        <div style={{ margin: '15px 0', lineHeight: '1.6' }}>
                            <div><strong>Number of Nodes:</strong> {modalData.num_nodes}</div>
                            <div><strong>Number of Edges:</strong> {modalData.num_edges}</div>
                            <div style={{ 
                                marginTop: '10px',
                                padding: '8px', 
                                background: modalData.is_dag ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                color: modalData.is_dag ? '#10b981' : '#ef4444',
                                borderRadius: '4px',
                                fontWeight: 'bold'
                            }}>
                                {modalData.is_dag ? '✅ Pipeline is a DAG' : '❌ Pipeline contains a cycle'}
                            </div>
                        </div>

                        <button onClick={closeModal} style={{ width: '100%', marginTop: '10px' }}>
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}