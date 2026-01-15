// src/nodes/textNode.js
import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [dimensions, setDimensions] = useState({ width: 200, height: 80 });
  const [variableHandles, setVariableHandles] = useState([]);
  
  const measureRef = useRef(null);

  //Parse text for variable names
  const extractVariables = (text) => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const matches = new Set();
    let match;
    while ((match = regex.exec(text)) !== null) {
      matches.add(match[1]); 
    }
    return Array.from(matches);
  };

  useEffect(() => {
    //Variable Detection
    const variables = extractVariables(currText);
    const newHandles = variables.map((variable, index) => ({
      id: variable,
      type: 'target',
      position: Position.Left,
      style: { top: `${((index + 1) * 100) / (variables.length + 1)}%` }
    }));
    setVariableHandles(newHandles);

    //Auto Resizing
    if (measureRef.current) {
      measureRef.current.textContent = currText || ' ';
      
      
      const textWidth = measureRef.current.offsetWidth;
      const textHeight = measureRef.current.offsetHeight;

      
      const newWidth = Math.max(200, textWidth + 30);
      const newHeight = Math.max(80, textHeight + 95);

      setDimensions({ width: newWidth, height: newHeight });
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const allHandles = [
    ...variableHandles,
    { type: 'source', position: Position.Right, id: 'output' }
  ];

  return (
    <BaseNode 
      id={id} 
      label={data.label || 'Text'}
      handles={allHandles} 
      style={{ width: dimensions.width, height: dimensions.height }}
    >
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        

        <label style={{ display: 'block', height: '100%' }}>
          <span style={{ 
            display: 'block', 
            fontSize: '12px', 
            marginBottom: '4px', 
            color: '#6b7280' 
          }}>
            Text:
          </span>
          <textarea 
            value={currText} 
            onChange={handleTextChange} 
            style={{ 
              width: '100%', 
              height: 'calc(100% - 30px)', 
              fontSize: '12px', 
              resize: 'none', 
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontFamily: 'monospace',
              overflow: 'hidden',
              whiteSpace: 'pre'
            }}
          />
        </label>

            
        <div 
          ref={measureRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            visibility: 'hidden',
            pointerEvents: 'none',
            fontSize: '12px',
            fontFamily: 'monospace',
            padding: '2px', 
            
            
            width: 'max-content',
            maxWidth: 'none',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-all'
            
          }}
        />
      </div>
    </BaseNode>
  );
}