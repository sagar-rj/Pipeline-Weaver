import BaseNode from './BaseNode';

export const NoteNode = ({ id, data }) => (
  <BaseNode id={id} label={data.label || 'Sticky Note'} style={{ background: '#fff9c4', border: '1px solid #fbc02d' }}>
    <textarea 
      placeholder="Write a note..." 
      style={{ 
        width: '100%', 
        height: '60px', 
        border: 'none', 
        background: 'transparent', 
        resize: 'none',
        outline: 'none'
      }} 
    />
  </BaseNode>
);