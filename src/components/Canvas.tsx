import React, { useState, useRef, useEffect } from 'react';
import { Template, TemplateElement } from '../types';

interface CanvasProps {
  template: Template;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onChange: (el: TemplateElement) => void;
  scale?: number;
  previewMode?: boolean;
  key?: React.Key;
}

export function Canvas({ template, selectedId, onSelect, onChange, scale = 1, previewMode = false }: CanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, elX: 0, elY: 0 });
  const [isResizing, setIsResizing] = useState(false);
  
  const handleMouseDown = (e: React.MouseEvent, el: TemplateElement) => {
    if (previewMode) return;
    e.stopPropagation();
    onSelect(el.id);
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY, elX: el.left, elY: el.top });
  };
  
  const handleResizeDown = (e: React.MouseEvent, el: TemplateElement) => {
    if (previewMode) return;
    e.stopPropagation();
    onSelect(el.id);
    setIsResizing(true);
    setDragStart({ x: e.clientX, y: e.clientY, elX: el.width || 100, elY: el.height || 100 });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && selectedId) {
        const el = template.elements.find(e => e.id === selectedId);
        if (el) {
          const dx = (e.clientX - dragStart.x) / scale;
          const dy = (e.clientY - dragStart.y) / scale;
          onChange({ ...el, left: dragStart.elX + dx, top: dragStart.elY + dy });
        }
      } else if (isResizing && selectedId) {
        const el = template.elements.find(e => e.id === selectedId);
        if (el && el.type === 'image') {
          const dx = (e.clientX - dragStart.x) / scale;
          const dy = (e.clientY - dragStart.y) / scale;
          onChange({ ...el, width: Math.max(50, dragStart.elX + dx), height: Math.max(50, dragStart.elY + dy) });
        }
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragStart, selectedId, scale, template, onChange]);

  return (
    <div 
      ref={canvasRef}
      className={`relative overflow-hidden bg-white shadow-2xl rounded ${previewMode ? '' : 'cursor-crosshair'}`}
      style={{
        width: 360,
        height: 640,
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        background: template.background
      }}
      onMouseDown={() => onSelect(null)}
    >
      {template.elements.map(el => (
        <div
          key={el.id}
          className={`absolute ${previewMode ? `anim-${el.animation}` : ''} ${selectedId === el.id && !previewMode ? 'ring-2 ring-indigo-500' : 'hover:ring-1 hover:ring-indigo-300'}`}
          style={{
            top: el.top,
            left: el.left,
            width: el.width,
            height: el.type === 'text' ? 'auto' : el.height,
            zIndex: el.zIndex,
            animationDelay: previewMode ? `${el.animationDelay}s` : '0s',
            cursor: previewMode ? 'default' : 'move',
            userSelect: 'none',
            opacity: el.opacity,
            mixBlendMode: el.mixBlendMode as any,
          }}
          onMouseDown={(e) => handleMouseDown(e, el)}
          onClick={(e) => { e.stopPropagation(); }}
        >
          <div style={{ width: '100%', height: '100%', transform: el.transform }}>
            {el.type === 'text' ? (
              <div style={{
                fontSize: el.fontSize,
                color: el.color,
                fontFamily: `'${el.fontFamily}', sans-serif`,
                fontWeight: el.fontWeight,
                textAlign: el.textAlign,
                whiteSpace: 'pre-wrap',
                lineHeight: 1.4,
                letterSpacing: el.letterSpacing,
                writingMode: el.writingMode,
                textShadow: el.textShadow,
                WebkitTextStroke: el.WebkitTextStroke,
              }}>
                {el.content}
              </div>
            ) : el.type === 'image' ? (
              <>
                <img 
                  src={(el as any).url} 
                  alt="" 
                  style={{ 
                    width: '100%', height: '100%', objectFit: 'cover', 
                    borderRadius: el.borderRadius || 0,
                    filter: (el as any).filter,
                    border: (el as any).border,
                    boxShadow: (el as any).boxShadow
                  }} 
                  draggable={false}
                />
                {selectedId === el.id && !previewMode && (
                  <div 
                    className="absolute -bottom-2 -right-2 w-4 h-4 bg-white border border-indigo-600 rounded-full cursor-nwse-resize z-50"
                    onMouseDown={(e) => handleResizeDown(e, el)}
                    onClick={(e) => { e.stopPropagation(); }}
                  />
                )}
              </>
            ) : (
              <>
                <div style={{
                  width: '100%', height: '100%',
                  backgroundColor: (el as any).backgroundColor,
                  borderRadius: (el as any).borderRadius || 0,
                  border: (el as any).border,
                  boxShadow: (el as any).boxShadow
                }} />
                {selectedId === el.id && !previewMode && (
                  <div 
                    className="absolute -bottom-2 -right-2 w-4 h-4 bg-white border border-indigo-600 rounded-full cursor-nwse-resize z-50"
                    onMouseDown={(e) => handleResizeDown(e, el)}
                    onClick={(e) => { e.stopPropagation(); }}
                  />
                )}
              </>
            )}
          </div>
        </div>
      ))}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
        .anim-fade-in { animation: fadeIn 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
        .anim-slide-up { animation: slideUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
        .anim-slide-down { animation: slideDown 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
        .anim-slide-in-left { animation: slideInLeft 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
        .anim-slide-in-right { animation: slideInRight 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
        .anim-scale-in { animation: scaleIn 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
      `}</style>
    </div>
  );
}
