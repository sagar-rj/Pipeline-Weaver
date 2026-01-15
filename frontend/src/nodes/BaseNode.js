// src/nodes/BaseNode.js
import { Handle } from 'reactflow';

const BaseNode = ({ id, label, children, handles = [], style = {} }) => {
  return (
    <div className="custom-node" style={style}> 
      {/* Node Header */}
      <div className="custom-node__header">
        {label}
      </div>

      {/* Node Body */}
      <div className="custom-node__body">
        {children}
      </div>

      {/* Handles */}
      {handles.map((handle) => (
        <Handle
          key={`${id}-${handle.id}`}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          className="custom-node__handle"
          style={handle.style}
        />
      ))}
    </div>
  );
};

export default BaseNode;