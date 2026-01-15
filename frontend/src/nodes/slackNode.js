import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const SlackNode = ({ id, data }) => {
  const handles = [{ type: 'target', position: Position.Left, id: 'msg' }];
  return (
    <BaseNode id={id} label={data.label || 'Slack'} handles={handles}>
      <label>
        <span style={{ fontSize: '12px' }}>Channel:</span>
        <input type="text" placeholder="#general" />
      </label>
    </BaseNode>
  );
};