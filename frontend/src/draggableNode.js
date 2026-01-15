// src/draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        style={{ 
          cursor: 'grab', 
          minWidth: '80px', 
          height: '40px',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          flexDirection: 'column',
          backgroundColor: 'var(--surface-color)',
          border: '1px solid var(--primary-color)',
          borderRadius: '4px',
          color: 'var(--primary-color)',
          boxShadow: 'var(--shadow-md)'
        }} 
        draggable
      >
          <span style={{ color: 'var(--primary-color)' }}>{label}</span>
      </div>
    );
};