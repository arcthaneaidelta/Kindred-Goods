import React from 'react';

export default function CanvasBackground() {
  return (
    <div className="canvas-container opacity-25">
      {/* Soft Green Blob */}
      <div 
        className="drift-shape-1 absolute rounded-full bg-[#3E5943] blur-[120px] md:blur-[160px]"
        style={{
          width: '60vw',
          height: '60vw',
          top: '-10%',
          left: '-10%',
        }}
      />
      {/* Soft Gold/Sand Blob */}
      <div 
        className="drift-shape-2 absolute rounded-full bg-[#A9824C] blur-[120px] md:blur-[180px]"
        style={{
          width: '50vw',
          height: '50vw',
          bottom: '10%',
          right: '-5%',
        }}
      />
      {/* Additional Subtle Forest Shape for Depth */}
      <div 
        className="drift-shape-1 absolute rounded-full bg-[#3E5943]/40 blur-[100px]"
        style={{
          width: '35vw',
          height: '35vw',
          top: '40%',
          left: '50%',
          animationDelay: '-5s'
        }}
      />
    </div>
  );
}
