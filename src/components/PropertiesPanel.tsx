import React from 'react';
import { TemplateElement, TextElement, ImageElement } from '../types';

interface Props {
  element: TemplateElement;
  onChange: (el: TemplateElement) => void;
}

const FONTS = ['Noto Serif SC', 'Noto Sans SC', 'Zhi Mang Xing', 'Ma Shan Zheng', 'ZCOOL XiaoWei', 'Long Cang', 'Inter', 'Playfair Display'];

export function PropertiesPanel({ element, onChange }: Props) {
  
  const update = (updates: Partial<TemplateElement>) => {
    onChange({ ...element, ...updates } as TemplateElement);
  };

  return (
    <div className="flex flex-col gap-6">
      {element.type === 'text' && (
        <>
          <section>
            <label className="text-[11px] font-bold text-slate-500 mb-2 block">文本内容</label>
            <textarea 
              className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm bg-slate-50 outline-none focus:border-indigo-400 transition-colors"
              rows={4}
              value={(element as TextElement).content}
              onChange={(e) => update({ content: e.target.value })}
            />
          </section>
          
          <section>
            <label className="text-[11px] font-bold text-slate-500 mb-2 block">字体排版</label>
            <div className="space-y-3">
              <select 
                className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm bg-slate-50 outline-none focus:border-indigo-400 transition-colors"
                value={(element as TextElement).fontFamily}
                onChange={(e) => update({ fontFamily: e.target.value })}
              >
                <option value="Noto Serif SC">思源宋体 (Noto Serif SC)</option>
                <option value="Noto Sans SC">思源黑体 (Noto Sans SC)</option>
                <option value="Zhi Mang Xing">草书 (Zhi Mang Xing)</option>
                <option value="Ma Shan Zheng">行书 (Ma Shan Zheng)</option>
                <option value="ZCOOL XiaoWei">小魏碑 (ZCOOL XiaoWei)</option>
                <option value="Long Cang">龙藏体 (Long Cang)</option>
                <option value="Inter">现代无衬线 (Inter)</option>
                <option value="Playfair Display">优雅衬线 (Playfair)</option>
              </select>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="text-[10px] text-slate-400 mb-1">字号</div>
                  <input 
                    type="number" 
                    className="w-full border border-slate-200 rounded-md px-3 py-1.5 text-sm bg-slate-50 outline-none focus:border-indigo-400 transition-colors"
                    value={(element as TextElement).fontSize}
                    onChange={(e) => update({ fontSize: Number(e.target.value) })}
                  />
                </div>
                <div>
                   <div className="text-[10px] text-slate-400 mb-1">颜色</div>
                   <div className="flex items-center gap-1 border border-slate-200 rounded-md p-1 bg-slate-50 focus-within:border-indigo-400 transition-colors h-[34px]">
                     <input 
                        type="color" 
                        className="w-6 h-6 rounded cursor-pointer border-0 p-0"
                        value={(element as TextElement).color}
                        onChange={(e) => update({ color: e.target.value })}
                      />
                      <input 
                        type="text" 
                        className="w-full bg-transparent text-sm outline-none px-1 uppercase text-slate-700"
                        value={(element as TextElement).color}
                        onChange={(e) => update({ color: e.target.value })}
                      />
                   </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <label className="text-[11px] font-bold text-slate-500 mb-2 block">对齐方式</label>
            <div className="flex rounded-md border border-slate-200 overflow-hidden text-sm">
              {[
                { value: 'left', label: '左对齐' },
                { value: 'center', label: '居中' },
                { value: 'right', label: '右对齐' }
              ].map(align => (
                <button
                  key={align.value}
                  className={`flex-1 py-1.5 font-medium transition-colors ${ (element as TextElement).textAlign === align.value ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-50 hover:bg-slate-100 text-slate-600' }`}
                  onClick={() => update({ textAlign: align.value as any })}
                >
                  <span className="capitalize">{align.label}</span>
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      {element.type === 'image' && (
        <>
          <section>
            <label className="text-[11px] font-bold text-slate-500 mb-2 block">图片链接</label>
            <input 
              type="text" 
              className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm bg-slate-50 outline-none focus:border-indigo-400 transition-colors"
              value={(element as ImageElement).url}
              onChange={(e) => update({ url: e.target.value })}
              placeholder="https://..."
            />
          </section>
          
          <section>
            <label className="text-[11px] font-bold text-slate-500 mb-2 block">外观设置</label>
            <div>
              <div className="text-[10px] text-slate-400 mb-1">圆角弧度</div>
              <input 
                type="number" 
                className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm bg-slate-50 outline-none focus:border-indigo-400 transition-colors"
                value={(element as ImageElement).borderRadius || 0}
                onChange={(e) => update({ borderRadius: Number(e.target.value) })}
              />
            </div>
          </section>
        </>
      )}

      {element.type === 'shape' && (
        <section>
          <label className="text-[11px] font-bold text-slate-500 mb-2 block">图形样式</label>
          <div className="space-y-3">
            <div>
              <div className="text-[10px] text-slate-400 mb-1">填充颜色</div>
              <div className="flex items-center gap-1 border border-slate-200 rounded-md p-1 bg-slate-50 focus-within:border-indigo-400 transition-colors h-[34px]">
                <input 
                  type="color" 
                  className="w-6 h-6 rounded cursor-pointer border-0 p-0"
                  value={(element as any).backgroundColor || '#000000'}
                  onChange={(e) => update({ backgroundColor: e.target.value })}
                />
                <input 
                  type="text" 
                  className="w-full bg-transparent text-sm outline-none px-1 uppercase text-slate-700"
                  value={(element as any).backgroundColor || '#000000'}
                  onChange={(e) => update({ backgroundColor: e.target.value })}
                />
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 mb-1">圆角弧度</div>
              <input 
                type="number" 
                className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm bg-slate-50 outline-none focus:border-indigo-400 transition-colors"
                value={(element as any).borderRadius || 0}
                onChange={(e) => update({ borderRadius: Number(e.target.value) })}
              />
            </div>
          </div>
        </section>
      )}
      
      <hr className="border-slate-200" />
      
      <section>
        <label className="text-[11px] font-bold text-slate-500 mb-2 block">元素动画</label>
        <div className="space-y-3">
          <select 
            className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm bg-slate-50 outline-none focus:border-indigo-400 transition-colors"
            value={element.animation}
            onChange={(e) => update({ animation: e.target.value as any })}
          >
            <option value="fade-in">渐显 (Fade In)</option>
            <option value="slide-up">上浮 (Slide Up)</option>
            <option value="slide-down">下落 (Slide Down)</option>
            <option value="slide-in-left">左滑 (Slide In Left)</option>
            <option value="slide-in-right">右滑 (Slide In Right)</option>
            <option value="scale-in">缩放 (Scale In)</option>
          </select>
          
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 border border-slate-200 rounded-md bg-slate-50 text-slate-700 flex flex-col">
              <span className="text-[10px] text-slate-400 mb-1">延迟(秒)</span>
              <input 
                type="number" 
                step="0.1"
                className="w-full bg-transparent outline-none text-sm"
                value={element.animationDelay}
                onChange={(e) => update({ animationDelay: Number(e.target.value) })}
              />
            </div>
          </div>
        </div>
      </section>
      
      <section>
        <label className="text-[11px] font-bold text-slate-500 mb-2 block">布局与位置</label>
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2 border border-slate-200 rounded-md bg-slate-50 flex flex-col">
            <span className="text-[10px] text-slate-400 mb-1">X</span>
            <input 
              type="number" 
              className="w-full bg-transparent outline-none text-sm"
              value={Math.round(element.left)}
              onChange={(e) => update({ left: Number(e.target.value) })}
            />
          </div>
          <div className="p-2 border border-slate-200 rounded-md bg-slate-50 flex flex-col">
            <span className="text-[10px] text-slate-400 mb-1">Y</span>
            <input 
              type="number" 
              className="w-full bg-transparent outline-none text-sm"
              value={Math.round(element.top)}
              onChange={(e) => update({ top: Number(e.target.value) })}
            />
          </div>
          <div className="p-2 border border-slate-200 rounded-md bg-slate-50 flex flex-col">
            <span className="text-[10px] text-slate-400 mb-1">W</span>
            <input 
              type="number" 
              className="w-full bg-transparent outline-none text-sm"
              value={Math.round(element.width || 0)}
              onChange={(e) => update({ width: Number(e.target.value) })}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
