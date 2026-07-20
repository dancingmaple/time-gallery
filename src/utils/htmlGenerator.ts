import { Template, TextElement, ImageElement } from '../types';

const escapeHtml = (unsafe: string) => {
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;");
};

export function generateHTML(template: Template): string {
  const elementsHtml = template.elements.map(el => {
    let content = '';
    const animStyle = `animation-delay: ${el.animationDelay}s; z-index: ${el.zIndex}; left: ${el.left}px; top: ${el.top}px; width: ${el.width}px; opacity: ${el.opacity ?? 1}; mix-blend-mode: ${el.mixBlendMode || 'normal'};`;
    const transformStyle = el.transform ? `transform: ${el.transform};` : '';
    
    if (el.type === 'text') {
      const textEl = el as TextElement;
      content = `<div class="element anim-${el.animation}" style="${animStyle}">
        <div style="${transformStyle} font-size: ${textEl.fontSize}px; color: ${textEl.color}; font-family: '${textEl.fontFamily}', sans-serif; font-weight: ${textEl.fontWeight}; text-align: ${textEl.textAlign}; white-space: pre-wrap; line-height: 1.4; letter-spacing: ${textEl.letterSpacing || 'normal'}; writing-mode: ${textEl.writingMode || 'horizontal-tb'}; text-shadow: ${textEl.textShadow || 'none'}; -webkit-text-stroke: ${textEl.WebkitTextStroke || 'none'};">${escapeHtml(textEl.content)}</div>
      </div>`;
    } else if (el.type === 'image') {
      const imgEl = el as ImageElement;
      content = `<div class="element anim-${el.animation}" style="${animStyle} height: ${imgEl.height}px;">
        <div style="width: 100%; height: 100%; ${transformStyle}">
          <img src="${imgEl.url}" style="width: 100%; height: 100%; object-fit: cover; border-radius: ${imgEl.borderRadius || 0}px; filter: ${imgEl.filter || 'none'}; border: ${imgEl.border || 'none'}; box-shadow: ${imgEl.boxShadow || 'none'};" alt="" />
        </div>
      </div>`;
    } else if (el.type === 'shape') {
      const shapeEl = el as any;
      content = `<div class="element anim-${el.animation}" style="${animStyle} height: ${shapeEl.height}px;">
        <div style="width: 100%; height: 100%; ${transformStyle} background-color: ${shapeEl.backgroundColor || 'transparent'}; border-radius: ${shapeEl.borderRadius || 0}px; border: ${shapeEl.border || 'none'}; box-shadow: ${shapeEl.boxShadow || 'none'};"></div>
      </div>`;
    }
    return content;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${template.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&family=Noto+Serif+SC:wght@300;400;500;700;900&family=Zhi+Mang+Xing&family=Inter:wght@400;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
<style>
  body { margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #111; font-family: 'Noto Sans SC', 'Inter', sans-serif; }
  .canvas {
    width: 360px;
    height: 640px;
    position: relative;
    overflow: hidden;
    background: ${template.background};
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }
  .element {
    position: absolute;
    box-sizing: border-box;
    animation-fill-mode: both;
  }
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
</style>
</head>
<body>
  <div class="canvas">
    ${elementsHtml}
  </div>
</body>
</html>`;
}
