// src/configPanel.js
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  selectedNodeID: state.selectedNodeID,
  nodes: state.nodes,
  updateNodeField: state.updateNodeField,
});

export const NodeConfigPanel = () => {
  const { selectedNodeID, nodes, updateNodeField } = useStore(selector, shallow);

  if (!selectedNodeID) {
    return null;
  }

  const selectedNode = nodes.find((node) => node.id === selectedNodeID);
  if (!selectedNode) return null;

  const { data, type } = selectedNode;

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <h3 style={styles.title}>Configuration</h3>
        {/* Optional: Close button */}
        <button 
            onClick={() => useStore.getState().setSelectedNode(null)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}
        >
            ✕
        </button>
      </div>
      
      <div style={styles.field}>
        <label style={styles.label}>Node Name:</label>
        <input 
          type="text"
          value={data.label || ''}
          onChange={(e) => updateNodeField(selectedNodeID, 'label', e.target.value)}
          style={styles.input}
        />
      </div>

      {/* Description */}
      <div style={styles.field}>
        <label style={styles.label}>Description:</label>
        <textarea 
          value={data.description || ''}
          onChange={(e) => updateNodeField(selectedNodeID, 'description', e.target.value)}
          style={{...styles.input, height: '60px', resize: 'none'}}
        />
      </div>

      {/* LLM Parameters */}
      {type === 'llm' && (
        <>
          <div style={styles.divider} />
          <h4 style={styles.subtitle}>LLM Parameters</h4>
          <div style={styles.field}>
            <label style={styles.label}>Model:</label>
            <select 
              value={data.model || 'gpt-4'}
              onChange={(e) => updateNodeField(selectedNodeID, 'model', e.target.value)}
              style={styles.input}
            >
              <option value="gpt-4">GPT-4</option>
              <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
              <option value="claude-2">Claude 2</option>
            </select>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Temperature: {data.temperature || 0.7}</label>
            <input 
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={data.temperature !== undefined ? data.temperature : 0.7}
              onChange={(e) => updateNodeField(selectedNodeID, 'temperature', parseFloat(e.target.value))}
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Max Tokens:</label>
            <input 
              type="number"
              value={data.maxTokens || 2048}
              onChange={(e) => updateNodeField(selectedNodeID, 'maxTokens', parseInt(e.target.value))}
              style={styles.input}
            />
          </div>
        </>
      )}

      {/* Input Parameters */}
      {type === 'customInput' && (
        <div style={styles.field}>
          <label style={styles.label}>Input Type:</label>
          <select 
            value={data.inputType || 'Text'}
            onChange={(e) => updateNodeField(selectedNodeID, 'inputType', e.target.value)}
            style={styles.input}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      )}
    </div>
  );
};

const styles = {
  panel: {
    width: '300px',
    background: 'var(--surface-color)',
    borderLeft: '1px solid var(--border-color)',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    overflowY: 'auto',
    
    height: '100%',
    boxSizing: 'border-box',
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
  title: { margin: 0, fontSize: '18px', fontWeight: '600', color: 'var(--text-primary)' },
  subtitle: { margin: '0 0 10px 0', fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)' },
  field: { display: 'flex', flexDirection: 'column', gap: '5px' },
  label: { fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)' },
  input: {
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-color)',
    color: 'var(--text-primary)',
    fontSize: '14px',
  },
  divider: { height: '1px', background: 'var(--border-color)', margin: '10px 0' },
};