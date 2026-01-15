import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const RouterNode = ({ id, data }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'in' },
    { type: 'source', position: Position.Right, id: 'true', style: { top: '35%' } },
    { type: 'source', position: Position.Right, id: 'false', style: { top: '65%' } },
  ];
  return (
    <BaseNode id={id} label={data.label || 'Router'} handles={handles} style={{ height: 100 }}>
      <div style={{ fontSize: '12px', textAlign: 'center', marginTop: '10px' }}>
        Route logic
      </div>
    </BaseNode>
  );
};