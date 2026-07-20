/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { generateTemplates } from './utils/templateGenerator';
import { Canvas } from './components/Canvas';
import { PropertiesPanel } from './components/PropertiesPanel';
import { Template, TemplateElement } from './types';
import { Download, LayoutGrid } from 'lucide-react';
import { generateHTML } from './utils/htmlGenerator';

const ALL_TEMPLATES = generateTemplates();

export default function App() {
  const [activeTemplate, setActiveTemplate] = useState<Template>(ALL_TEMPLATES[0]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('全部');

  const filteredTemplates = useMemo(() => {
    return ALL_TEMPLATES.filter((tpl, i) => {
      let matchesCategory = true;
      if (activeCategory !== '全部') {
        matchesCategory = tpl.category === activeCategory;
      }
      
      if (!matchesCategory) return false;
      if (!searchTerm.trim()) return true;

      const term = searchTerm.toLowerCase();
      const indexStr = `#${i + 1}`;
      const matchesIndex = indexStr.includes(term) || String(i + 1) === term;
      
      const textElements = tpl.elements.filter(el => el.type === 'text');
      const matchesText = textElements.some(el => el.content.toLowerCase().includes(term));
      
      return matchesIndex || matchesText;
    });
  }, [searchTerm, activeCategory]);

  const handleUpdateElement = (updatedEl: TemplateElement) => {
    setActiveTemplate(prev => ({
      ...prev,
      elements: prev.elements.map(el => el.id === updatedEl.id ? updatedEl : el)
    }));
  };

  const handlePlayPreview = () => {
    setPreviewMode(true);
    setPreviewKey(k => k + 1);
    setSelectedId(null);
  };

  const exportHTML = () => {
    const html = generateHTML(activeTemplate);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `template_${activeTemplate.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans text-slate-900 select-none overflow-hidden">
      {/* Navigation Bar */}
      <nav className="h-14 border-b border-slate-200 bg-white flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold" style={{fontFamily: "'Noto Serif SC', serif"}}>字</div>
          <span className="font-semibold text-lg tracking-tight" style={{fontFamily: "'Noto Serif SC', serif"}}>拾光·画卷 Pro</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-md border border-slate-200">
            <span className="text-xs text-slate-500 font-bold tracking-wider">模板编号：</span>
            <span className="text-xs font-mono text-indigo-600">#{activeTemplate.id.split('-')[1] || activeTemplate.id}</span>
          </div>
          <button 
            onClick={() => {
              if (!previewMode) {
                handlePlayPreview();
              } else {
                setPreviewMode(false);
              }
            }}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm ${!previewMode ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-slate-200 text-slate-800 hover:bg-slate-300'}`}
          >
            {previewMode ? '编辑模式' : '预览效果'}
          </button>
          <button 
            onClick={exportHTML}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-500 transition-colors shadow-sm flex items-center gap-2"
          >
            <Download size={16} /> 导出网页
          </button>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-72 border-r border-slate-200 bg-white flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-200">
            <div className="relative">
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="在 500 款模板中寻找灵感..." 
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm outline-none focus:border-indigo-400 transition-colors" 
              />
              <LayoutGrid className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="flex gap-2 overflow-x-hidden">
              {(['全部', '文字排版', '图形拼贴', '全屏影像', '复古怀旧']).map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase transition-all ${
                    activeCategory === cat 
                      ? 'bg-indigo-100 text-indigo-700 font-bold' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {filteredTemplates.length === 0 ? (
              <div className="text-center py-12 text-xs text-slate-400" style={{fontFamily: "'Noto Serif SC', serif"}}>
                未找到符合条件的画卷模板
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {filteredTemplates.map((tpl) => {
                  const originalIndex = ALL_TEMPLATES.indexOf(tpl);
                  return (
                    <button
                      key={tpl.id}
                      onClick={() => { setActiveTemplate(tpl); setSelectedId(null); }}
                      className={`relative aspect-[9/16] rounded-md overflow-hidden border-2 transition-colors group ${activeTemplate.id === tpl.id ? 'border-indigo-500 bg-slate-900' : 'border-slate-200 hover:border-indigo-300'}`}
                      style={{ background: activeTemplate.id === tpl.id ? undefined : tpl.background }}
                      title={tpl.name}
                    >
                      <div 
                        className="absolute origin-top-left pointer-events-none"
                        style={{ transform: 'scale(0.35)', width: 360, height: 640 }}
                      >
                        {tpl.elements.map(el => (
                          <div key={el.id} style={{ position: 'absolute', top: el.top, left: el.left, width: el.width, height: el.type === 'text' ? 'auto' : el.height, zIndex: el.zIndex, opacity: el.opacity, mixBlendMode: el.mixBlendMode as any, transform: el.transform }}>
                            {el.type === 'image' && <img src={(el as any).url} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: (el as any).borderRadius, filter: (el as any).filter, border: (el as any).border, boxShadow: (el as any).boxShadow }} alt="" />}
                            {el.type === 'text' && <div style={{ fontSize: (el as any).fontSize, color: (el as any).color, fontFamily: `'${(el as any).fontFamily}', sans-serif`, fontWeight: (el as any).fontWeight, textAlign: (el as any).textAlign, writingMode: (el as any).writingMode, letterSpacing: (el as any).letterSpacing, textShadow: (el as any).textShadow, WebkitTextStroke: (el as any).WebkitTextStroke }}>{(el as any).content}</div>}
                            {el.type === 'shape' && <div style={{ width: '100%', height: '100%', backgroundColor: (el as any).backgroundColor, borderRadius: (el as any).borderRadius, border: (el as any).border, boxShadow: (el as any).boxShadow }} />}
                          </div>
                        ))}
                      </div>
                      {activeTemplate.id === tpl.id ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center bg-black/40">
                           <div className="w-full h-px bg-white/40 mb-2"></div>
                           <span className="text-[10px] font-bold text-white uppercase tracking-widest drop-shadow-md">当前选择</span>
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold bg-black/10 text-white mix-blend-difference pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                          #{originalIndex + 1}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        {/* Main Stage */}
        <main className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-200/50 relative overflow-hidden">
          <div className="relative shadow-2xl rounded shadow-slate-400">
            <Canvas 
              key={previewMode ? `preview-${previewKey}` : `edit-${activeTemplate.id}`}
              template={activeTemplate} 
              selectedId={selectedId} 
              onSelect={setSelectedId}
              onChange={handleUpdateElement}
              previewMode={previewMode}
            />
          </div>
          <div className="mt-6 flex items-center gap-6">
            <div className="text-slate-500 text-xs tracking-wider" style={{fontFamily: "'Noto Serif SC', serif"}}>点击元素编辑内容，拖拽调整位置排版</div>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="w-72 border-l border-slate-200 bg-white flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-700 tracking-wider">属性设置</h3>
            {selectedId && (
              <span className="text-[10px] px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded font-mono">
                {activeTemplate.elements.find(e => e.id === selectedId)?.type === 'text' ? '文本图层' : '图片图层'}
              </span>
            )}
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            {selectedId ? (
              <PropertiesPanel 
                element={activeTemplate.elements.find(e => e.id === selectedId)!}
                onChange={handleUpdateElement}
              />
            ) : (
              <div className="text-slate-400 text-center mt-10 text-sm">
                在画布上选择元素以调整其属性
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
