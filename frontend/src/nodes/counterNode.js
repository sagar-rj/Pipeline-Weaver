import { useState } from 'react';
import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const CounterNode = ({ id, data }) => {
  const [count, setCount] = useState(0);
  const handles = [{ type: 'source', position: Position.Right, id: 'count' }];
  
  return (
    <BaseNode id={id} label={data.label || 'Counter'} handles={handles}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: '24px', fontWeight: 'bold' }}>{count}</span>
        <button 
           onClick={() => setCount(count + 1)}
           style={{ marginTop: '5px', padding: '5px 10px', fontSize: '10px' }}
        >
          Increment
        </button>
      </div>
    </BaseNode>
  );
};