// src/nodes/inputNode.js
import { useState } from 'react';
import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const handles = [
    { type: 'source', position: Position.Right, id: 'value' }
  ];

  return (
    <BaseNode id={id} label={data.label || 'Input'} handles={handles}>
      <label style={{ display: 'block', marginBottom: '5px' }}>
        <span style={{ fontSize: '12px', marginRight: '5px' }}>Name:</span>
        <input 
          type="text" 
          value={currName} 
          onChange={handleNameChange} 
          style={{ width: '100px', fontSize: '12px' }}
        />
      </label>
      <label style={{ display: 'block' }}>
        <span style={{ fontSize: '12px', marginRight: '5px' }}>Type:</span>
        <select 
          value={inputType} 
          onChange={handleTypeChange}
          style={{ width: '100px', fontSize: '12px' }}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
}