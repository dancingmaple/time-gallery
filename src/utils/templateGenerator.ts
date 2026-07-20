import { Template, TemplateElement } from '../types';
import { generateMoreTemplates } from './moreTemplates';

export function generateTemplates(): Template[] {
  const text = (id: string, content: string, top: number, left: number, width: number, fontSize: number, color: string, fontFamily: string, fontWeight: string, textAlign: any, anim: any, animDelay: number, z: number, extra = {}): TemplateElement => ({
    id, type: 'text', content, top, left, width, fontSize, color, fontFamily, fontWeight, textAlign, animation: anim, animationDelay: animDelay, zIndex: z, ...extra
  } as TemplateElement);
  
  const img = (id: string, url: string, top: number, left: number, width: number, height: number, anim: any, animDelay: number, z: number, extra = {}): TemplateElement => ({
    id, type: 'image', url, top, left, width, height, animation: anim, animationDelay: animDelay, zIndex: z, ...extra
  } as TemplateElement);

  const shape = (id: string, bg: string, top: number, left: number, width: number, height: number, anim: any, animDelay: number, z: number, extra = {}): TemplateElement => ({
    id, type: 'shape', backgroundColor: bg, top, left, width, height, animation: anim, animationDelay: animDelay, zIndex: z, ...extra
  } as TemplateElement);
  
  const T = (id: string, name: string, category: string, background: string, elements: TemplateElement[]) => ({
    id, name, category, background, elements
  });

  return [
    T('tpl-1', '山止川行', '文字排版', '#f7f3ea', [
      text('t1-wm', '山', 80, -20, 300, 250, 'rgba(60,50,30,0.03)', 'Noto Serif SC', '900', 'left', 'fade-in', 0.2, 1),
      img('t1-i1', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop', 60, 150, 180, 180, 'scale-in', 0.4, 5, { borderRadius: 90, filter: 'sepia(0.2) contrast(0.9)', boxShadow: '0 15px 30px -10px rgba(60,50,30,0.4)' }),
      text('t1-q', '山不让尘\n川不辞盈', 200, 60, 60, 26, '#26221a', 'Noto Serif SC', '300', 'left', 'slide-down', 0.5, 10, { writingMode: 'vertical-rl', letterSpacing: '0.3em' }),
      shape('t1-l', '#c8352b', 200, 130, 2, 140, 'slide-down', 0.4, 9),
      text('t1-a', '—— 张华', 450, 60, 40, 12, '#8a8272', 'Noto Serif SC', '400', 'left', 'fade-in', 0.8, 10, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      text('t1-s', '拾\n光', 80, 50, 30, 14, '#c8352b', 'Noto Serif SC', '700', 'center', 'scale-in', 1.0, 10, { border: '2px solid #c8352b', transform: 'rotate(-4deg)', letterSpacing: '0.1em' }),
    ]),
    
    T('tpl-2', '破晓', '全屏影像', '#191b18', [
      img('t2-i1', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=800&auto=format&fit=crop', 0, 0, 360, 420, 'fade-in', 0.1, 1),
      text('t2-n', '02', 20, 20, 200, 70, 'rgba(255,255,255,0.8)', 'Playfair Display', '700', 'left', 'slide-up', 0.3, 5, { mixBlendMode: 'overlay' }),
      text('t2-t', 'DAYBREAK · 破晓', 440, 25, 300, 10, '#d97b29', 'Inter', '500', 'left', 'slide-up', 0.4, 10, { letterSpacing: '0.4em' }),
      text('t2-t2', '光，总会来', 470, 25, 300, 40, '#e9e4d6', 'Noto Serif SC', '900', 'left', 'slide-up', 0.5, 10, { letterSpacing: '0.06em' }),
      shape('t2-l', '#d97b29', 540, 25, 45, 3, 'slide-in-left', 0.7, 9),
      text('t2-q', '所有光，都曾在黑暗里赶过路。', 560, 25, 280, 18, '#8b867a', 'Noto Serif SC', '400', 'left', 'slide-up', 0.8, 10),
    ]),

    T('tpl-3', '墨', '文字排版', '#f4efe2', [
      shape('t3-c', 'transparent', 100, 80, 200, 200, 'fade-in', 0.3, 1, { borderRadius: 100, border: '10px solid #211d16', opacity: 0.1 }),
      text('t3-q', '静水流深', 130, 130, 80, 48, '#211d16', 'Ma Shan Zheng', '400', 'left', 'slide-in-right', 0.5, 10, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      img('t3-i', 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=800&auto=format&fit=crop', 400, 0, 360, 120, 'slide-in-left', 0.8, 5, { filter: 'sepia(0.2)' }),
      text('t3-t', '智者寡言 · 深水无声', 550, 0, 360, 14, '#8a8272', 'Noto Serif SC', '400', 'center', 'fade-in', 1.1, 10, { letterSpacing: '0.3em' }),
      text('t3-s', '墨', 320, 250, 40, 20, '#ffffff', 'Noto Serif SC', '700', 'center', 'scale-in', 1.2, 10, { backgroundColor: '#211d16', transform: 'rotate(10deg)' })
    ]),

    T('tpl-4', '至简', '图形拼贴', '#efede6', [
      shape('t4-s', '#e34a2b', 100, 30, 100, 100, 'slide-in-left', 0.3, 2),
      text('t4-n', '04', 50, 50, 200, 160, '#161510', 'Playfair Display', '700', 'left', 'slide-down', 0.4, 1, { letterSpacing: '-0.05em' }),
      text('t4-t', '至简', 130, 200, 130, 32, '#161510', 'Noto Serif SC', '900', 'right', 'slide-up', 0.5, 10, { letterSpacing: '0.1em' }),
      text('t4-e', 'SIMPLICITY', 180, 200, 130, 10, '#8a8272', 'Inter', '500', 'right', 'fade-in', 0.6, 10, { letterSpacing: '0.3em' }),
      text('t4-q', '简单，是终极的复杂。', 240, 130, 200, 20, '#2b2820', 'Noto Sans SC', '500', 'right', 'slide-up', 0.8, 10),
      img('t4-i', 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop', 380, 30, 120, 120, 'slide-in-left', 0.9, 5, { filter: 'grayscale(0.4)' }),
      text('t4-it', 'FIG.04 — 留白', 520, 30, 120, 10, '#8a8272', 'Noto Sans SC', '500', 'left', 'fade-in', 1.0, 10, { letterSpacing: '0.2em' }),
      shape('t4-b', '#161510', 580, 0, 360, 60, 'slide-up', 1.1, 10),
      text('t4-bt', 'LESS, BUT BETTER.', 605, 30, 300, 12, '#efede6', 'Inter', '500', 'left', 'fade-in', 1.2, 11, { letterSpacing: '0.2em' }),
    ]),

    T('tpl-5', '独白', '复古怀旧', '#0d0f0c', [
      img('t5-i', 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop', -20, -20, 400, 680, 'fade-in', 0.1, 1, { filter: 'blur(8px) brightness(0.5)' }),
      shape('t5-b1', '#080807', 0, 0, 360, 50, 'slide-down', 0.2, 5),
      shape('t5-b2', '#080807', 590, 0, 360, 50, 'slide-up', 0.2, 5),
      shape('t5-dot', '#e04b3a', 80, 120, 6, 6, 'fade-in', 0.5, 10, { borderRadius: 3 }),
      text('t5-liv', 'NOW PLAYING', 76, 136, 150, 12, '#e8e4d8', 'Inter', '500', 'left', 'fade-in', 0.5, 10, { letterSpacing: '0.3em' }),
      text('t5-q', '人生没有彩排，\n每天都是现场直播。', 280, 40, 280, 26, '#f2eee2', 'Noto Serif SC', '600', 'center', 'scale-in', 0.7, 10, { textShadow: '0 4px 12px rgba(0,0,0,0.5)' }),
      text('t5-e', 'NO REHEARSAL — EVERY DAY IS LIVE', 420, 40, 280, 10, '#b8b2a2', 'Inter', '400', 'center', 'fade-in', 1.0, 10, { letterSpacing: '0.2em' }),
    ]),

    T('tpl-6', '拼贴', '图形拼贴', '#e7e0cf', [
      shape('t6-bg', '#ffffff', 80, 30, 200, 240, 'slide-down', 0.2, 2, { boxShadow: '0 15px 25px -10px rgba(40,30,10,0.3)', transform: 'rotate(-6deg)' }),
      img('t6-i1', 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=800&auto=format&fit=crop', 90, 40, 180, 180, 'slide-down', 0.2, 3, { transform: 'rotate(-6deg)' }),
      text('t6-n1', '生活素材 · No.06', 290, 40, 180, 14, '#6b6248', 'Long Cang', '400', 'center', 'fade-in', 0.4, 4, { transform: 'rotate(-6deg)' }),
      shape('t6-tp', 'rgba(246,224,150,0.8)', 65, 80, 60, 16, 'fade-in', 0.8, 6, { transform: 'rotate(-12deg)' }),
      shape('t6-bdg', '#ff5c3d', 50, 220, 80, 80, 'scale-in', 0.9, 10, { borderRadius: 40, transform: 'rotate(10deg)' }),
      text('t6-bdg-t', '拼贴\n人生', 70, 220, 80, 18, '#ffffff', 'Noto Serif SC', '700', 'center', 'scale-in', 1.0, 11, { transform: 'rotate(10deg)' }),
      text('t6-q', '把生活，剪成自己\n喜欢的形状。', 420, 30, 300, 22, '#231f16', 'Noto Serif SC', '600', 'left', 'slide-up', 0.6, 10),
    ]),

    T('tpl-7', '加载人生', '文字排版', '#12312a', [
      text('t7-t1', '加载人生', 60, 0, 360, 26, '#efe6d0', 'ZCOOL XiaoWei', '400', 'center', 'slide-up', 0.2, 10, { letterSpacing: '0.2em' }),
      text('t7-t2', 'LOADING LIFE · 07', 100, 0, 360, 10, '#8fae9e', 'Inter', '500', 'center', 'fade-in', 0.4, 10, { letterSpacing: '0.4em' }),
      text('t7-n', '78%', 160, 0, 360, 80, '#efe6d0', 'Playfair Display', '300', 'center', 'fade-in', 0.5, 10),
      shape('t7-b1', 'rgba(239,230,208,0.16)', 300, 50, 260, 4, 'fade-in', 0.6, 5, { borderRadius: 2 }),
      shape('t7-b2', '#e8b04b', 300, 50, 200, 4, 'slide-in-left', 0.7, 6, { borderRadius: 2 }),
      text('t7-q', '别急，该加载的，都在路上。', 380, 0, 360, 20, '#efe6d0', 'Noto Serif SC', '300', 'center', 'slide-up', 0.9, 10, { letterSpacing: '0.1em' }),
      img('t7-i', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=800&auto=format&fit=crop', 460, 150, 60, 60, 'scale-in', 1.0, 10, { borderRadius: 30 }),
      shape('t7-ir', 'transparent', 450, 140, 80, 80, 'fade-in', 1.2, 9, { border: '2px dashed #e8b04b', borderRadius: 40 }),
      text('t7-e', 'EST. TIME — 一生', 560, 0, 360, 10, '#8fae9e', 'Inter', '500', 'center', 'fade-in', 1.3, 10, { letterSpacing: '0.3em' }),
    ]),

    T('tpl-8', '山海', '图形拼贴', '#edf0e9', [
      shape('t8-f', 'transparent', 80, 60, 240, 320, 'scale-in', 0.2, 1, { border: '2px solid #22302a', borderRadius: '120px 120px 0 0' }),
      shape('t8-im', '#22302a', 90, 70, 220, 300, 'fade-in', 0.3, 2, { borderRadius: '110px 110px 0 0' }),
      img('t8-i', 'https://images.unsplash.com/photo-1439853949127-fa647821eba0?q=80&w=800&auto=format&fit=crop', 90, 70, 220, 300, 'slide-up', 0.4, 3, { borderRadius: '110px 110px 0 0' }),
      shape('t8-d', '#c8352b', 120, 35, 6, 6, 'fade-in', 0.6, 5, { borderRadius: 3 }),
      text('t8-t', '山海之间', 140, 22, 30, 20, '#22302a', 'Noto Serif SC', '600', 'left', 'slide-down', 0.7, 5, { writingMode: 'vertical-rl', letterSpacing: '0.3em' }),
      text('t8-q', '山是凝固的浪，\n海是流动的山。', 440, 0, 360, 24, '#1f2a25', 'Noto Serif SC', '400', 'center', 'slide-up', 0.9, 10, { letterSpacing: '0.05em' }),
      text('t8-e', 'MOUNTAIN · SEA', 520, 0, 360, 10, '#8a948c', 'Inter', '400', 'center', 'fade-in', 1.1, 10, { letterSpacing: '0.4em' }),
    ]),

    T('tpl-9', '便签', '复古怀旧', '#c7d2ca', [
      text('t9-t1', '便 签 时 间', 50, 0, 360, 16, '#5c6b62', 'Noto Sans SC', '700', 'center', 'fade-in', 0.1, 5, { letterSpacing: '0.4em' }),
      text('t9-t2', 'MEMO TIME', 80, 0, 360, 10, '#84948a', 'Inter', '400', 'center', 'fade-in', 0.2, 5, { letterSpacing: '0.3em' }),
      shape('t9-p', '#fdf6b4', 120, 40, 280, 340, 'slide-down', 0.3, 2, { boxShadow: '0 20px 30px -15px rgba(20,30,25,0.4)', transform: 'rotate(2deg)' }),
      shape('t9-clip', '#5b616b', 100, 60, 10, 30, 'scale-in', 0.8, 5, { borderRadius: 5, transform: 'rotate(-10deg)' }),
      text('t9-d', 'MEMO · 2026.07.20 · 晴', 150, 60, 240, 12, '#6b6248', 'Noto Sans SC', '500', 'left', 'fade-in', 0.9, 6, { transform: 'rotate(2deg)' }),
      text('t9-q', '今天也要\n把开心置顶。', 220, 60, 240, 32, '#2e2a1c', 'Long Cang', '400', 'left', 'slide-up', 1.0, 6, { transform: 'rotate(2deg)' }),
      shape('t9-l', '#d0452f', 320, 60, 140, 2, 'slide-in-left', 1.2, 6, { transform: 'rotate(2deg)' }),
      shape('t9-m', '#ffffff', 360, 220, 90, 110, 'scale-in', 1.4, 7, { transform: 'rotate(6deg)', boxShadow: '0 10px 20px -10px rgba(30,40,30,0.4)' }),
      img('t9-i', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', 365, 225, 80, 60, 'scale-in', 1.5, 8, { transform: 'rotate(6deg)' }),
      text('t9-it', '开心 ↑', 440, 225, 80, 12, '#6b6248', 'Long Cang', '400', 'center', 'fade-in', 1.6, 8, { transform: 'rotate(6deg)' }),
    ]),

    T('tpl-10', '头条', '文字排版', '#f5f1e6', [
      shape('t10-l1', '#1c1a14', 40, 30, 300, 4, 'slide-in-left', 0.2, 5),
      text('t10-t1', '拾光日报', 60, 0, 360, 42, '#1c1a14', 'Noto Serif SC', '900', 'center', 'slide-up', 0.3, 5, { letterSpacing: '0.1em' }),
      text('t10-t2', '2026年7月20日 · 星期一 · 总第20期', 120, 0, 360, 10, '#6b6455', 'Noto Sans SC', '500', 'center', 'fade-in', 0.4, 5, { letterSpacing: '0.1em' }),
      shape('t10-l2', '#1c1a14', 140, 30, 300, 2, 'slide-in-right', 0.5, 5),
      text('t10-q', '慢，是快的\n另一种快。', 240, 30, 300, 36, '#1c1a14', 'Noto Serif SC', '900', 'left', 'slide-up', 0.7, 5, { lineHeight: 1.5 }),
      shape('t10-hl', '#f0cf5c', 290, 30, 160, 20, 'slide-in-left', 0.9, 1, { transform: 'skewX(-10deg)' }),
      text('t10-s', '金句版 · 第十版', 240, 320, 20, 12, '#8a8270', 'Noto Serif SC', '500', 'left', 'fade-in', 0.8, 5, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      shape('t10-b', '#ffffff', 420, 180, 150, 170, 'scale-in', 1.1, 4, { border: '1px solid #1c1a14' }),
      img('t10-i', 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800&auto=format&fit=crop', 425, 185, 140, 140, 'scale-in', 1.2, 5, { filter: 'grayscale(0.3) sepia(0.1)' }),
      text('t10-it', '本报讯 · 慢生活特刊', 572, 180, 150, 10, '#6b6455', 'Noto Sans SC', '500', 'center', 'fade-in', 1.4, 5),
      text('t10-st', '日更', 460, 40, 60, 20, '#c8352b', 'Noto Serif SC', '900', 'center', 'scale-in', 1.5, 10, { border: '3px solid #c8352b', borderRadius: 30, transform: 'rotate(-12deg)', padding: '16px 0' }),
    ]),

    T('tpl-11', '几何', '图形拼贴', '#f1ebdd', [
      shape('t11-c1', '#e4572e', -60, -60, 200, 200, 'scale-in', 0.2, 1, { borderRadius: 100 }),
      img('t11-i', 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=800&auto=format&fit=crop', 120, 160, 160, 160, 'scale-in', 0.4, 5, { borderRadius: 80, border: '4px solid #16150f' }),
      shape('t11-c2', '#274690', 440, 20, 160, 80, 'slide-up', 0.5, 2, { borderRadius: '80px 80px 0 0' }),
      shape('t11-s', '#e8a33d', 300, 40, 40, 40, 'scale-in', 0.6, 2, { transform: 'rotate(45deg)' }),
      shape('t11-lx', '#16150f', 380, 30, 300, 2, 'slide-in-left', 0.7, 5),
      shape('t11-ly', '#16150f', 100, 180, 2, 180, 'slide-down', 0.6, 4),
      text('t11-t1', '几何', 400, 30, 100, 32, '#16150f', 'Noto Sans SC', '900', 'left', 'slide-up', 0.8, 10, { letterSpacing: '0.1em' }),
      text('t11-t2', 'GEOMETRY', 412, 110, 150, 16, '#16150f', 'Inter', '700', 'left', 'fade-in', 0.9, 10, { fontStyle: 'italic', letterSpacing: '0.1em' }),
      shape('t11-dt', '#e4572e', 476, 30, 8, 8, 'scale-in', 1.0, 10, { borderRadius: 4 }),
      text('t11-q', '圆，是回到自己的方式。', 470, 50, 280, 20, '#16150f', 'Noto Sans SC', '500', 'left', 'slide-up', 1.1, 10),
    ]),
    
    T('tpl-12', '夜航', '全屏影像', '#0b1322', [
      img('t12-i', 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop', 0, 0, 360, 640, 'fade-in', 0.1, 1, { filter: 'brightness(0.5)' }),
      text('t12-t1', '夜航', 80, 0, 360, 36, '#eef4ff', 'Noto Serif SC', '300', 'center', 'slide-up', 0.3, 5, { letterSpacing: '0.2em' }),
      text('t12-t2', 'NIGHT FLIGHT', 130, 0, 360, 10, '#8fa8cc', 'Inter', '500', 'center', 'fade-in', 0.4, 5, { letterSpacing: '0.4em' }),
      shape('t12-p1', 'transparent', 220, 60, 240, 120, 'fade-in', 0.6, 5, { borderBottom: '1px dashed #bcd6ff', borderRight: '1px dashed #bcd6ff' }),
      shape('t12-d1', '#eaf3ff', 216, 56, 6, 6, 'scale-in', 0.8, 6, { borderRadius: 3 }),
      shape('t12-d2', '#eaf3ff', 336, 296, 6, 6, 'scale-in', 1.0, 6, { borderRadius: 3 }),
      shape('t12-sun', '#ffd98a', 214, 54, 10, 10, 'fade-in', 1.2, 7, { borderRadius: 5, boxShadow: '0 0 10px 4px rgba(255,217,138,0.5)' }),
      text('t12-q', '迷路，也是路的一部分。', 460, 0, 360, 24, '#f2f7ff', 'Noto Serif SC', '300', 'center', 'slide-up', 1.4, 10, { letterSpacing: '0.1em' }),
      text('t12-e', 'ALT 10,800 M · 航向 · 北', 520, 0, 360, 10, '#8fa8cc', 'Inter', '500', 'center', 'fade-in', 1.6, 10, { letterSpacing: '0.3em' }),
    ]),

    T('tpl-13', '对话', '文字排版', '#e8ecef', [
      shape('t13-h', '#ffffff', 40, 20, 320, 60, 'slide-down', 0.2, 2, { borderRadius: 16, boxShadow: '0 10px 20px -10px rgba(20,40,50,0.2)' }),
      img('t13-a', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop', 50, 36, 40, 40, 'scale-in', 0.4, 5, { borderRadius: 20 }),
      text('t13-n', '未来的我', 50, 90, 150, 16, '#22303a', 'Noto Sans SC', '700', 'left', 'fade-in', 0.5, 5),
      shape('t13-od', '#57b46b', 76, 90, 6, 6, 'fade-in', 0.6, 5, { borderRadius: 3 }),
      text('t13-s', '在线 · 正在输入…', 72, 102, 150, 12, '#7a8a94', 'Noto Sans SC', '400', 'left', 'fade-in', 0.6, 5),
      
      shape('t13-b1', '#ffffff', 160, 20, 220, 50, 'slide-in-left', 0.8, 5, { borderRadius: '4px 16px 16px 16px' }),
      text('t13-t1', '你已经很努力了，', 175, 40, 180, 16, '#22303a', 'Noto Sans SC', '500', 'left', 'fade-in', 0.9, 6),
      shape('t13-b2', '#ffffff', 220, 20, 180, 50, 'slide-in-left', 1.1, 5, { borderRadius: '4px 16px 16px 16px' }),
      text('t13-t2', '允许自己休息。', 235, 40, 140, 16, '#22303a', 'Noto Sans SC', '500', 'left', 'fade-in', 1.2, 6),
      
      text('t13-ti', '22:30', 300, 0, 360, 10, '#93a1ab', 'Inter', '500', 'center', 'fade-in', 1.4, 5),
      
      shape('t13-b3', '#7fc98f', 330, 200, 140, 50, 'slide-in-right', 1.6, 5, { borderRadius: '16px 4px 16px 16px' }),
      text('t13-t3', '好，晚安。', 345, 220, 100, 16, '#123a22', 'Noto Sans SC', '500', 'left', 'fade-in', 1.7, 6),
      text('t13-rd', '已读 ✓✓', 390, 280, 60, 10, '#57b46b', 'Noto Sans SC', '500', 'right', 'fade-in', 1.9, 5),
      
      text('t13-tag', '与 自 己 的 对 话', 580, 0, 360, 12, '#7a8a94', 'Noto Sans SC', '500', 'center', 'fade-in', 2.0, 5, { letterSpacing: '0.4em' })
    ]),

    T('tpl-14', '胶片', '复古怀旧', '#161310', [
      text('t14-t1', '胶片', 80, 0, 360, 32, '#efe7d4', 'Noto Serif SC', '700', 'center', 'slide-up', 0.2, 5, { letterSpacing: '0.2em' }),
      text('t14-t2', 'FILM · FRAME 14', 125, 0, 360, 10, '#8d8471', 'Inter', '500', 'center', 'fade-in', 0.4, 5, { letterSpacing: '0.4em' }),
      
      shape('t14-s1', '#0b0a08', 200, -20, 400, 240, 'slide-in-left', 0.5, 2, { boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }),
      shape('t14-h1', '#efe7d4', 215, 20, 320, 16, 'fade-in', 0.7, 3, { opacity: 0.8 }),
      shape('t14-h2', '#efe7d4', 409, 20, 320, 16, 'fade-in', 0.7, 3, { opacity: 0.8 }),
      
      img('t14-i', 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=800&auto=format&fit=crop', 245, 20, 320, 150, 'scale-in', 0.8, 5, { filter: 'sepia(0.4) contrast(1.1) brightness(0.9)' }),
      
      text('t14-e1', 'KODAK 400TX', 250, 20, 20, 10, '#8d8471', 'Inter', '500', 'left', 'fade-in', 1.0, 5, { writingMode: 'vertical-rl' }),
      
      text('t14-q', '每一帧，都是回不去的现场。', 520, 0, 360, 20, '#f4ecdb', 'Noto Serif SC', '300', 'center', 'slide-up', 1.2, 5),
    ]),

    T('tpl-15', '层峦', '全屏影像', 'linear-gradient(180deg, #f7e6c8 0%, #f3cd9d 52%, #e9b489 100%)', [
      shape('t15-sun', '#f2994a', 140, 140, 80, 80, 'slide-up', 0.2, 1, { borderRadius: 40, boxShadow: '0 0 30px 10px rgba(242,153,74,0.5)' }),
      shape('t15-l1', '#8a5a4c', 400, 0, 360, 240, 'slide-up', 0.4, 3, { borderRadius: '60px 20px 0 0' }),
      shape('t15-l2', '#6b4448', 460, 0, 360, 180, 'slide-up', 0.5, 4, { borderRadius: '20px 80px 0 0' }),
      shape('t15-l3', '#4a3345', 520, 0, 360, 120, 'slide-up', 0.6, 5, { borderRadius: '40px 40px 0 0' }),
      
      text('t15-t1', '层峦', 60, 40, 200, 36, '#3a2b26', 'Noto Serif SC', '700', 'left', 'slide-up', 0.8, 10, { letterSpacing: '0.2em' }),
      text('t15-t2', 'LAYERS OF HILLS', 110, 40, 200, 10, '#7a5c4c', 'Inter', '500', 'left', 'fade-in', 1.0, 10, { letterSpacing: '0.4em' }),
      
      text('t15-q', '行到水穷处\n坐看云起时', 140, 280, 60, 24, '#3a2b26', 'Noto Serif SC', '400', 'left', 'slide-down', 1.2, 10, { writingMode: 'vertical-rl', letterSpacing: '0.3em' }),
      text('t15-a', '—— 王维', 340, 300, 20, 12, '#7a5c4c', 'Noto Serif SC', '400', 'left', 'fade-in', 1.4, 10, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      
      shape('t15-s', '#ffffff', 460, 40, 120, 140, 'scale-in', 1.6, 10, { transform: 'rotate(-5deg)', boxShadow: '0 10px 20px -10px rgba(60,35,20,0.5)' }),
      img('t15-i', 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=800&auto=format&fit=crop', 465, 45, 110, 80, 'scale-in', 1.7, 11, { transform: 'rotate(-5deg)' }),
      text('t15-c', '远山 · 晨', 555, 40, 120, 12, '#6b543c', 'Long Cang', '400', 'center', 'fade-in', 1.8, 11, { transform: 'rotate(-5deg)' }),
    ]),
    ...generateMoreTemplates()
  ];
}
