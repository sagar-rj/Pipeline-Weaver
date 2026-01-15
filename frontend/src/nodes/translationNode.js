import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const TranslationNode = ({ id, data}) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'text' },
    { type: 'source', position: Position.Right, id: 'translated' }
  ];
  return (
    <BaseNode id={id} label={data.label || 'Translate'} handles={handles}>
       <label>
        <span style={{ fontSize: '12px' }}>Language:</span>
        <select>
          <option>English to French</option>
          <option>English to Spanish</option>
          <option>English to German</option>
        </select>
      </label>
    </BaseNode>
  );
};