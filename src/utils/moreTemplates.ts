import { Template, TemplateElement } from '../types';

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

export function generateMoreTemplates(): Template[] {
  return [
T('tpl-ext-1', '水墨竖排', '全屏影像', '#111', [
      img('e1-1', 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format&fit=crop', 0, 0, 360, 640, 'fade-in', 0.1, 1, { filter: 'brightness(0.6)' }),
      text('e1-2', `其实地上本没有路 走的人多了 也便成了路`, 250, 30, 300, 24, '#ffffff', 'Noto Serif SC', '700', 'center', 'slide-up', 0.4, 5, { textShadow: '0 2px 4px rgba(0,0,0,0.5)', lineHeight: 1.5 }),
      shape('e1-3', '#fff', 330, 160, 40, 2, 'slide-in-left', 0.5, 5),
      text('e1-4', `—— 鲁迅`, 350, 30, 300, 14, '#e0e0e0', 'Noto Sans SC', '400', 'center', 'fade-in', 0.6, 5),
      text('e1-5', '01', 30, 30, 40, 36, '#fff', 'Inter', '700', 'left', 'slide-down', 0.2, 5)
    ]),
T('tpl-ext-2', '瑞士极简', '文字排版', '#ffffff', [
      shape('e2-1', '#111', 40, 30, 300, 4, 'slide-in-left', 0.2, 1),
      text('e2-2', 'ISSUE 02', 20, 30, 100, 12, '#111', 'Inter', '700', 'left', 'fade-in', 0.3, 2, { letterSpacing: '0.1em' }),
      img('e2-3', 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800&auto=format&fit=crop', 80, 30, 300, 260, 'slide-down', 0.4, 3),
      text('e2-4', `无穷的远方，
无数的人们，
都和我有关。`, 380, 30, 300, 24, '#111', 'Noto Sans SC', '900', 'left', 'slide-up', 0.6, 4, { lineHeight: 1.6 }),
      shape('e2-5', '#c94132', 460, 30, 8, 8, 'scale-in', 0.8, 5, { borderRadius: 4 }),
      text('e2-6', `—— 鲁迅`, 455, 50, 280, 14, '#6e6962', 'Noto Sans SC', '400', 'left', 'fade-in', 1.0, 6)
    ]),
T('tpl-ext-3', '包豪斯', '复古怀旧', '#d1ccc0', [
      shape('e3-1', '#ffffff', 80, 40, 280, 340, 'slide-up', 0.2, 1, { boxShadow: '0 15px 30px rgba(0,0,0,0.1)', transform: 'rotate(3deg)' }),
      img('e3-2', 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=800&auto=format&fit=crop', 100, 60, 240, 240, 'fade-in', 0.4, 2, { transform: 'rotate(3deg)', filter: 'sepia(0.3) contrast(1.1)' }),
      text('e3-3', `死是一个必然 会降临的节日`, 360, 50, 260, 18, '#302d29', 'Long Cang', '400', 'center', 'fade-in', 0.6, 3, { transform: 'rotate(3deg)' }),
      shape('e3-4', 'rgba(219,214,204,0.7)', 60, 140, 80, 20, 'scale-in', 0.8, 4, { transform: 'rotate(-5deg)' }),
      text('e3-5', '#3', 580, 0, 360, 16, '#a8a296', 'Inter', '700', 'center', 'fade-in', 1.0, 5, { letterSpacing: '0.2em' })
    ]),
T('tpl-ext-4', '装饰艺术', '图形拼贴', '#ffd23f', [
      shape('e4-0', 'transparent', 40, 180, 220, 220, 'scale-in', 0.1, 1, { border: '4px solid #141414', borderRadius: 110 }),
      img('e4-1', 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=800&auto=format&fit=crop', 50, 190, 200, 200, 'scale-in', 0.2, 2, { borderRadius: 100, filter: 'contrast(1.3)' }),
      text('e4-2', `黄金时代
我想爱 想吃`, 320, 30, 300, 28, '#141414', 'ZCOOL XiaoWei', '900', 'left', 'slide-up', 0.4, 3, { textShadow: '4px 4px 0 #e03131' }),
      text('e4-3', `— 王小波`, 480, 30, 300, 16, '#141414', 'Inter', '700', 'right', 'fade-in', 0.6, 3),
      text('e4-4', 'NO.4', 60, 30, 100, 48, '#e03131', 'Playfair Display', '900', 'left', 'slide-down', 0.3, 3)
    ]),
T('tpl-ext-5', '霓虹夜行', '文字排版', '#050805', [
      shape('e5-1', 'transparent', 40, 20, 320, 560, 'fade-in', 0.1, 1, { border: '2px solid rgba(74,240,138,0.5)' }),
      text('e5-2', '> INIT...', 60, 40, 280, 14, '#4af08a', 'Inter', '500', 'left', 'fade-in', 0.2, 2),
      text('e5-3', `人的一切痛苦
本质上都是对自己
无能的愤怒`, 120, 40, 280, 22, '#c8ffdd', 'Noto Sans SC', '700', 'left', 'slide-in-left', 0.4, 2, { lineHeight: 1.8 }),
      shape('e5-4', '#4af08a', 260, 40, 12, 20, 'fade-in', 0.6, 2, { animation: 'blink' }),
      text('e5-5', `[ AUTHOR: 王小波 ]`, 540, 40, 280, 12, '#4af08a', 'Inter', '500', 'left', 'slide-up', 0.8, 2, { opacity: 0.6 }),
      img('e5-6', 'https://images.unsplash.com/photo-1445905595283-21f8ae8a33d2?q=80&w=800&auto=format&fit=crop', 320, 40, 280, 160, 'scale-in', 0.6, 2, { filter: 'grayscale(1) contrast(1.5)', opacity: 0.8 })
    ]),
T('tpl-ext-6', '牛皮手账', '极简', '#e8e4da', [
      img('e6-1', 'https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?q=80&w=800&auto=format&fit=crop', 60, 60, 240, 240, 'slide-down', 0.1, 1, { borderRadius: 120 }),
      text('e6-2', `从明天起
做一个幸福的人
喂马 劈柴`, 340, 40, 280, 24, '#101418', 'Noto Serif SC', '600', 'center', 'slide-up', 0.3, 2, { lineHeight: 1.6 }),
      shape('e6-3', '#101418', 460, 160, 40, 1, 'scale-in', 0.4, 2),
      text('e6-4', `海子`, 480, 40, 280, 14, '#101418', 'Noto Sans SC', '400', 'center', 'fade-in', 0.5, 2),
      text('e6-5', 'NO.6', 600, 40, 280, 12, '#101418', 'Inter', '400', 'center', 'fade-in', 0.6, 2, { letterSpacing: '0.2em', opacity: 0.5 })
    ]),
T('tpl-ext-7', '胶片暗房', '文字排版', '#f4efe2', [
      shape('e7-1', 'rgba(32,36,43,.16)', 120, -100, 500, 500, 'scale-in', 0.2, 1, { borderRadius: 250, filter: 'blur(6px)' }),
      text('e7-2', `人是为活着本身而活着
而不是为了活着之外的任何事物`, 150, 80, 100, 36, '#20242b', 'Noto Serif SC', '600', 'left', 'slide-down', 0.4, 5, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      img('e7-3', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', 150, 180, 160, 240, 'scale-in', 0.5, 3, { filter: 'grayscale(.5) contrast(1.05)' }),
      text('e7-4', `—— 余华`, 420, 80, 40, 14, '#20242b', 'Noto Sans SC', '400', 'left', 'fade-in', 0.6, 5, { writingMode: 'vertical-rl' }),
      text('e7-5', '07', 50, 300, 40, 24, '#b5382c', 'Inter', '700', 'left', 'fade-in', 0.2, 5)
    ]),
T('tpl-ext-8', '杂志封面', '全屏影像', '#111', [
      img('e8-1', 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=800&auto=format&fit=crop', 0, 0, 360, 640, 'fade-in', 0.1, 1, { filter: 'brightness(0.6)' }),
      text('e8-2', `婚姻是一座围城`, 250, 30, 300, 24, '#ffffff', 'Noto Serif SC', '700', 'center', 'slide-up', 0.4, 5, { textShadow: '0 2px 4px rgba(0,0,0,0.5)', lineHeight: 1.5 }),
      shape('e8-3', '#fff', 330, 160, 40, 2, 'slide-in-left', 0.5, 5),
      text('e8-4', `—— 钱锺书`, 350, 30, 300, 14, '#e0e0e0', 'Noto Sans SC', '400', 'center', 'fade-in', 0.6, 5),
      text('e8-5', '08', 30, 30, 40, 36, '#fff', 'Inter', '700', 'left', 'slide-down', 0.2, 5)
    ]),
T('tpl-ext-9', '终端绿', '文字排版', '#ffffff', [
      shape('e9-1', '#111', 40, 30, 300, 4, 'slide-in-left', 0.2, 1),
      text('e9-2', 'ISSUE 09', 20, 30, 100, 12, '#111', 'Inter', '700', 'left', 'fade-in', 0.3, 2, { letterSpacing: '0.1em' }),
      img('e9-3', 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800&auto=format&fit=crop', 80, 30, 300, 260, 'slide-down', 0.4, 3),
      text('e9-4', `生命是一袭华美的袍
爬满了虱子`, 380, 30, 300, 24, '#111', 'Noto Sans SC', '900', 'left', 'slide-up', 0.6, 4, { lineHeight: 1.6 }),
      shape('e9-5', '#c94132', 460, 30, 8, 8, 'scale-in', 0.8, 5, { borderRadius: 4 }),
      text('e9-6', `—— 张爱玲`, 455, 50, 280, 14, '#6e6962', 'Noto Sans SC', '400', 'left', 'fade-in', 1.0, 6)
    ]),
T('tpl-ext-10', '黑板粉笔', '复古怀旧', '#d1ccc0', [
      shape('e10-1', '#ffffff', 80, 40, 280, 340, 'slide-up', 0.2, 1, { boxShadow: '0 15px 30px rgba(0,0,0,0.1)', transform: 'rotate(3deg)' }),
      img('e10-2', 'https://images.unsplash.com/photo-1506744626753-eda818c9c748?q=80&w=800&auto=format&fit=crop', 100, 60, 240, 240, 'fade-in', 0.4, 2, { transform: 'rotate(3deg)', filter: 'sepia(0.3) contrast(1.1)' }),
      text('e10-3', `因为懂得 所以慈悲`, 360, 50, 260, 18, '#302d29', 'Long Cang', '400', 'center', 'fade-in', 0.6, 3, { transform: 'rotate(3deg)' }),
      shape('e10-4', 'rgba(219,214,204,0.7)', 60, 140, 80, 20, 'scale-in', 0.8, 4, { transform: 'rotate(-5deg)' }),
      text('e10-5', '#10', 580, 0, 360, 16, '#a8a296', 'Inter', '700', 'center', 'fade-in', 1.0, 5, { letterSpacing: '0.2em' })
    ]),
T('tpl-ext-11', '朱印方章', '图形拼贴', '#ffd23f', [
      shape('e11-0', 'transparent', 40, 180, 220, 220, 'scale-in', 0.1, 1, { border: '4px solid #141414', borderRadius: 110 }),
      img('e11-1', 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?q=80&w=800&auto=format&fit=crop', 50, 190, 200, 200, 'scale-in', 0.2, 2, { borderRadius: 100, filter: 'contrast(1.3)' }),
      text('e11-2', `车马邮件都慢
一生只够爱一个人`, 320, 30, 300, 28, '#141414', 'ZCOOL XiaoWei', '900', 'left', 'slide-up', 0.4, 3, { textShadow: '4px 4px 0 #e03131' }),
      text('e11-3', `— 木心`, 480, 30, 300, 16, '#141414', 'Inter', '700', 'right', 'fade-in', 0.6, 3),
      text('e11-4', 'NO.11', 60, 30, 100, 48, '#e03131', 'Playfair Display', '900', 'left', 'slide-down', 0.3, 3)
    ]),
T('tpl-ext-12', '敦煌矿彩', '文字排版', '#050805', [
      shape('e12-1', 'transparent', 40, 20, 320, 560, 'fade-in', 0.1, 1, { border: '2px solid rgba(74,240,138,0.5)' }),
      text('e12-2', '> INIT...', 60, 40, 280, 14, '#4af08a', 'Inter', '500', 'left', 'fade-in', 0.2, 2),
      text('e12-3', `心若没有栖息的地方
到哪里都是流浪`, 120, 40, 280, 22, '#c8ffdd', 'Noto Sans SC', '700', 'left', 'slide-in-left', 0.4, 2, { lineHeight: 1.8 }),
      shape('e12-4', '#4af08a', 260, 40, 12, 20, 'fade-in', 0.6, 2, { animation: 'blink' }),
      text('e12-5', `[ AUTHOR: 三毛 ]`, 540, 40, 280, 12, '#4af08a', 'Inter', '500', 'left', 'slide-up', 0.8, 2, { opacity: 0.6 }),
      img('e12-6', 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format&fit=crop', 320, 40, 280, 160, 'scale-in', 0.6, 2, { filter: 'grayscale(1) contrast(1.5)', opacity: 0.8 })
    ]),
T('tpl-ext-13', '宋瓷青釉', '极简', '#e8e4da', [
      img('e13-1', 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800&auto=format&fit=crop', 60, 60, 240, 240, 'slide-down', 0.1, 1, { borderRadius: 120 }),
      text('e13-2', `读书和旅行
身体和灵魂
必须有一个在路上`, 340, 40, 280, 24, '#101418', 'Noto Serif SC', '600', 'center', 'slide-up', 0.3, 2, { lineHeight: 1.6 }),
      shape('e13-3', '#101418', 460, 160, 40, 1, 'scale-in', 0.4, 2),
      text('e13-4', `周国平`, 480, 40, 280, 14, '#101418', 'Noto Sans SC', '400', 'center', 'fade-in', 0.5, 2),
      text('e13-5', 'NO.13', 600, 40, 280, 12, '#101418', 'Inter', '400', 'center', 'fade-in', 0.6, 2, { letterSpacing: '0.2em', opacity: 0.5 })
    ]),
T('tpl-ext-14', '错版印刷', '文字排版', '#f4efe2', [
      shape('e14-1', 'rgba(32,36,43,.16)', 120, -100, 500, 500, 'scale-in', 0.2, 1, { borderRadius: 250, filter: 'blur(6px)' }),
      text('e14-2', `昨夜西风凋碧树
独上高楼望尽天涯路`, 150, 80, 100, 36, '#20242b', 'Noto Serif SC', '600', 'left', 'slide-down', 0.4, 5, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      img('e14-3', 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=800&auto=format&fit=crop', 150, 180, 160, 240, 'scale-in', 0.5, 3, { filter: 'grayscale(.5) contrast(1.05)' }),
      text('e14-4', `—— 王国维`, 420, 80, 40, 14, '#20242b', 'Noto Sans SC', '400', 'left', 'fade-in', 0.6, 5, { writingMode: 'vertical-rl' }),
      text('e14-5', '14', 50, 300, 40, 24, '#b5382c', 'Inter', '700', 'left', 'fade-in', 0.2, 5)
    ]),
T('tpl-ext-15', '孟菲斯', '全屏影像', '#111', [
      img('e15-1', 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=800&auto=format&fit=crop', 0, 0, 360, 640, 'fade-in', 0.1, 1, { filter: 'brightness(0.6)' }),
      text('e15-2', `一蓑烟雨 任平生`, 250, 30, 300, 24, '#ffffff', 'Noto Serif SC', '700', 'center', 'slide-up', 0.4, 5, { textShadow: '0 2px 4px rgba(0,0,0,0.5)', lineHeight: 1.5 }),
      shape('e15-3', '#fff', 330, 160, 40, 2, 'slide-in-left', 0.5, 5),
      text('e15-4', `—— 苏轼`, 350, 30, 300, 14, '#e0e0e0', 'Noto Sans SC', '400', 'center', 'fade-in', 0.6, 5),
      text('e15-5', '15', 30, 30, 40, 36, '#fff', 'Inter', '700', 'left', 'slide-down', 0.2, 5)
    ]),
T('tpl-ext-16', '黑金烫印', '文字排版', '#ffffff', [
      shape('e16-1', '#111', 40, 30, 300, 4, 'slide-in-left', 0.2, 1),
      text('e16-2', 'ISSUE 16', 20, 30, 100, 12, '#111', 'Inter', '700', 'left', 'fade-in', 0.3, 2, { letterSpacing: '0.1em' }),
      img('e16-3', 'https://images.unsplash.com/photo-1445905595283-21f8ae8a33d2?q=80&w=800&auto=format&fit=crop', 80, 30, 300, 260, 'slide-down', 0.4, 3),
      text('e16-4', `但愿人长久
千里共婵娟`, 380, 30, 300, 24, '#111', 'Noto Sans SC', '900', 'left', 'slide-up', 0.6, 4, { lineHeight: 1.6 }),
      shape('e16-5', '#c94132', 460, 30, 8, 8, 'scale-in', 0.8, 5, { borderRadius: 4 }),
      text('e16-6', `—— 苏轼`, 455, 50, 280, 14, '#6e6962', 'Noto Sans SC', '400', 'left', 'fade-in', 1.0, 6)
    ]),
T('tpl-ext-17', '工程蓝图', '复古怀旧', '#d1ccc0', [
      shape('e17-1', '#ffffff', 80, 40, 280, 340, 'slide-up', 0.2, 1, { boxShadow: '0 15px 30px rgba(0,0,0,0.1)', transform: 'rotate(3deg)' }),
      img('e17-2', 'https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?q=80&w=800&auto=format&fit=crop', 100, 60, 240, 240, 'fade-in', 0.4, 2, { transform: 'rotate(3deg)', filter: 'sepia(0.3) contrast(1.1)' }),
      text('e17-3', `天生我材 必有用`, 360, 50, 260, 18, '#302d29', 'Long Cang', '400', 'center', 'fade-in', 0.6, 3, { transform: 'rotate(3deg)' }),
      shape('e17-4', 'rgba(219,214,204,0.7)', 60, 140, 80, 20, 'scale-in', 0.8, 4, { transform: 'rotate(-5deg)' }),
      text('e17-5', '#17', 580, 0, 360, 16, '#a8a296', 'Inter', '700', 'center', 'fade-in', 1.0, 5, { letterSpacing: '0.2em' })
    ]),
T('tpl-ext-18', '星图', '图形拼贴', '#ffd23f', [
      shape('e18-0', 'transparent', 40, 180, 220, 220, 'scale-in', 0.1, 1, { border: '4px solid #141414', borderRadius: 110 }),
      img('e18-1', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', 50, 190, 200, 200, 'scale-in', 0.2, 2, { borderRadius: 100, filter: 'contrast(1.3)' }),
      text('e18-2', `天堂应该是
图书馆的模样`, 320, 30, 300, 28, '#141414', 'ZCOOL XiaoWei', '900', 'left', 'slide-up', 0.4, 3, { textShadow: '4px 4px 0 #e03131' }),
      text('e18-3', `— 博尔赫斯`, 480, 30, 300, 16, '#141414', 'Inter', '700', 'right', 'fade-in', 0.6, 3),
      text('e18-4', 'NO.18', 60, 30, 100, 48, '#e03131', 'Playfair Display', '900', 'left', 'slide-down', 0.3, 3)
    ]),
T('tpl-ext-19', '植物图鉴', '文字排版', '#050805', [
      shape('e19-1', 'transparent', 40, 20, 320, 560, 'fade-in', 0.1, 1, { border: '2px solid rgba(74,240,138,0.5)' }),
      text('e19-2', '> INIT...', 60, 40, 280, 14, '#4af08a', 'Inter', '500', 'left', 'fade-in', 0.2, 2),
      text('e19-3', `采菊东篱下
悠然见南山`, 120, 40, 280, 22, '#c8ffdd', 'Noto Sans SC', '700', 'left', 'slide-in-left', 0.4, 2, { lineHeight: 1.8 }),
      shape('e19-4', '#4af08a', 260, 40, 12, 20, 'fade-in', 0.6, 2, { animation: 'blink' }),
      text('e19-5', `[ AUTHOR: 陶渊明 ]`, 540, 40, 280, 12, '#4af08a', 'Inter', '500', 'left', 'slide-up', 0.8, 2, { opacity: 0.6 }),
      img('e19-6', 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=800&auto=format&fit=crop', 320, 40, 280, 160, 'scale-in', 0.6, 2, { filter: 'grayscale(1) contrast(1.5)', opacity: 0.8 })
    ]),
T('tpl-ext-20', '浮世绘浪', '极简', '#e8e4da', [
      img('e20-1', 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800&auto=format&fit=crop', 60, 60, 240, 240, 'slide-down', 0.1, 1, { borderRadius: 120 }),
      text('e20-2', `穿过县界长长的隧道
便是雪国`, 340, 40, 280, 24, '#101418', 'Noto Serif SC', '600', 'center', 'slide-up', 0.3, 2, { lineHeight: 1.6 }),
      shape('e20-3', '#101418', 460, 160, 40, 1, 'scale-in', 0.4, 2),
      text('e20-4', `川端康成`, 480, 40, 280, 14, '#101418', 'Noto Sans SC', '400', 'center', 'fade-in', 0.5, 2),
      text('e20-5', 'NO.20', 600, 40, 280, 12, '#101418', 'Inter', '400', 'center', 'fade-in', 0.6, 2, { letterSpacing: '0.2em', opacity: 0.5 })
    ]),
T('tpl-ext-21', '粗野水泥', '文字排版', '#f4efe2', [
      shape('e21-1', 'rgba(32,36,43,.16)', 120, -100, 500, 500, 'scale-in', 0.2, 1, { borderRadius: 250, filter: 'blur(6px)' }),
      text('e21-2', `世界击垮每一个人
许多人在被击垮处变强`, 150, 80, 100, 36, '#20242b', 'Noto Serif SC', '600', 'left', 'slide-down', 0.4, 5, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      img('e21-3', 'https://images.unsplash.com/photo-1506744626753-eda818c9c748?q=80&w=800&auto=format&fit=crop', 150, 180, 160, 240, 'scale-in', 0.5, 3, { filter: 'grayscale(.5) contrast(1.05)' }),
      text('e21-4', `—— 海明威`, 420, 80, 40, 14, '#20242b', 'Noto Sans SC', '400', 'left', 'fade-in', 0.6, 5, { writingMode: 'vertical-rl' }),
      text('e21-5', '21', 50, 300, 40, 24, '#b5382c', 'Inter', '700', 'left', 'fade-in', 0.2, 5)
    ]),
T('tpl-ext-22', '一张船票', '全屏影像', '#111', [
      img('e22-1', 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?q=80&w=800&auto=format&fit=crop', 0, 0, 360, 640, 'fade-in', 0.1, 1, { filter: 'brightness(0.6)' }),
      text('e22-2', `我们都生活在阴沟里 但仍有人仰望星空`, 250, 30, 300, 24, '#ffffff', 'Noto Serif SC', '700', 'center', 'slide-up', 0.4, 5, { textShadow: '0 2px 4px rgba(0,0,0,0.5)', lineHeight: 1.5 }),
      shape('e22-3', '#fff', 330, 160, 40, 2, 'slide-in-left', 0.5, 5),
      text('e22-4', `—— 王尔德`, 350, 30, 300, 14, '#e0e0e0', 'Noto Sans SC', '400', 'center', 'fade-in', 0.6, 5),
      text('e22-5', '22', 30, 30, 40, 36, '#fff', 'Inter', '700', 'left', 'slide-down', 0.2, 5)
    ]),
T('tpl-ext-23', '拍立得', '文字排版', '#ffffff', [
      shape('e23-1', '#111', 40, 30, 300, 4, 'slide-in-left', 0.2, 1),
      text('e23-2', 'ISSUE 23', 20, 30, 100, 12, '#111', 'Inter', '700', 'left', 'fade-in', 0.3, 2, { letterSpacing: '0.1em' }),
      img('e23-3', 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format&fit=crop', 80, 30, 300, 260, 'slide-down', 0.4, 3),
      text('e23-4', `真正重要的东西
用眼睛是看不见的`, 380, 30, 300, 24, '#111', 'Noto Sans SC', '900', 'left', 'slide-up', 0.6, 4, { lineHeight: 1.6 }),
      shape('e23-5', '#c94132', 460, 30, 8, 8, 'scale-in', 0.8, 5, { borderRadius: 4 }),
      text('e23-6', `—— 圣埃克苏佩里`, 455, 50, 280, 14, '#6e6962', 'Noto Sans SC', '400', 'left', 'fade-in', 1.0, 6)
    ]),
T('tpl-ext-24', '号外', '复古怀旧', '#d1ccc0', [
      shape('e24-1', '#ffffff', 80, 40, 280, 340, 'slide-up', 0.2, 1, { boxShadow: '0 15px 30px rgba(0,0,0,0.1)', transform: 'rotate(3deg)' }),
      img('e24-2', 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800&auto=format&fit=crop', 100, 60, 240, 240, 'fade-in', 0.4, 2, { transform: 'rotate(3deg)', filter: 'sepia(0.3) contrast(1.1)' }),
      text('e24-3', `世界以痛吻我 要我报之以歌`, 360, 50, 260, 18, '#302d29', 'Long Cang', '400', 'center', 'fade-in', 0.6, 3, { transform: 'rotate(3deg)' }),
      shape('e24-4', 'rgba(219,214,204,0.7)', 60, 140, 80, 20, 'scale-in', 0.8, 4, { transform: 'rotate(-5deg)' }),
      text('e24-5', '#24', 580, 0, 360, 16, '#a8a296', 'Inter', '700', 'center', 'fade-in', 1.0, 5, { letterSpacing: '0.2em' })
    ]),
T('tpl-ext-25', '落日渐变', '图形拼贴', '#ffd23f', [
      shape('e25-0', 'transparent', 40, 180, 220, 220, 'scale-in', 0.1, 1, { border: '4px solid #141414', borderRadius: 110 }),
      img('e25-1', 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=800&auto=format&fit=crop', 50, 190, 200, 200, 'scale-in', 0.2, 2, { borderRadius: 100, filter: 'contrast(1.3)' }),
      text('e25-2', `当你穿过了暴风雨
你就不再是原来那个人`, 320, 30, 300, 28, '#141414', 'ZCOOL XiaoWei', '900', 'left', 'slide-up', 0.4, 3, { textShadow: '4px 4px 0 #e03131' }),
      text('e25-3', `— 村上春树`, 480, 30, 300, 16, '#141414', 'Inter', '700', 'right', 'fade-in', 0.6, 3),
      text('e25-4', 'NO.25', 60, 30, 100, 48, '#e03131', 'Playfair Display', '900', 'left', 'slide-down', 0.3, 3)
    ]),
T('tpl-ext-26', '拱窗', '文字排版', '#050805', [
      shape('e26-1', 'transparent', 40, 20, 320, 560, 'fade-in', 0.1, 1, { border: '2px solid rgba(74,240,138,0.5)' }),
      text('e26-2', '> INIT...', 60, 40, 280, 14, '#4af08a', 'Inter', '500', 'left', 'fade-in', 0.2, 2),
      text('e26-3', `人是为了
爱和革命而诞生的`, 120, 40, 280, 22, '#c8ffdd', 'Noto Sans SC', '700', 'left', 'slide-in-left', 0.4, 2, { lineHeight: 1.8 }),
      shape('e26-4', '#4af08a', 260, 40, 12, 20, 'fade-in', 0.6, 2, { animation: 'blink' }),
      text('e26-5', `[ AUTHOR: 太宰治 ]`, 540, 40, 280, 12, '#4af08a', 'Inter', '500', 'left', 'slide-up', 0.8, 2, { opacity: 0.6 }),
      img('e26-6', 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=800&auto=format&fit=crop', 320, 40, 280, 160, 'scale-in', 0.6, 2, { filter: 'grayscale(1) contrast(1.5)', opacity: 0.8 })
    ]),
T('tpl-ext-27', '对角分割', '极简', '#e8e4da', [
      img('e27-1', 'https://images.unsplash.com/photo-1445905595283-21f8ae8a33d2?q=80&w=800&auto=format&fit=crop', 60, 60, 240, 240, 'slide-down', 0.1, 1, { borderRadius: 120 }),
      text('e27-2', `我辽阔博大
我包罗万象`, 340, 40, 280, 24, '#101418', 'Noto Serif SC', '600', 'center', 'slide-up', 0.3, 2, { lineHeight: 1.6 }),
      shape('e27-3', '#101418', 460, 160, 40, 1, 'scale-in', 0.4, 2),
      text('e27-4', `惠特曼`, 480, 40, 280, 14, '#101418', 'Noto Sans SC', '400', 'center', 'fade-in', 0.5, 2),
      text('e27-5', 'NO.27', 600, 40, 280, 12, '#101418', 'Inter', '400', 'center', 'fade-in', 0.6, 2, { letterSpacing: '0.2em', opacity: 0.5 })
    ]),
T('tpl-ext-28', '阶梯诗', '文字排版', '#f4efe2', [
      shape('e28-1', 'rgba(32,36,43,.16)', 120, -100, 500, 500, 'scale-in', 0.2, 1, { borderRadius: 250, filter: 'blur(6px)' }),
      text('e28-2', `真正的发现之旅
不在于寻找新风景
而在于新的眼睛`, 150, 80, 100, 36, '#20242b', 'Noto Serif SC', '600', 'left', 'slide-down', 0.4, 5, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      img('e28-3', 'https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?q=80&w=800&auto=format&fit=crop', 150, 180, 160, 240, 'scale-in', 0.5, 3, { filter: 'grayscale(.5) contrast(1.05)' }),
      text('e28-4', `—— 普鲁斯特`, 420, 80, 40, 14, '#20242b', 'Noto Sans SC', '400', 'left', 'fade-in', 0.6, 5, { writingMode: 'vertical-rl' }),
      text('e28-5', '28', 50, 300, 40, 24, '#b5382c', 'Inter', '700', 'left', 'fade-in', 0.2, 5)
    ]),
T('tpl-ext-29', '跑马灯', '全屏影像', '#111', [
      img('e29-1', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', 0, 0, 360, 640, 'fade-in', 0.1, 1, { filter: 'brightness(0.6)' }),
      text('e29-2', `我们遭受的痛苦， 多半来自想象，而非现实。`, 250, 30, 300, 24, '#ffffff', 'Noto Serif SC', '700', 'center', 'slide-up', 0.4, 5, { textShadow: '0 2px 4px rgba(0,0,0,0.5)', lineHeight: 1.5 }),
      shape('e29-3', '#fff', 330, 160, 40, 2, 'slide-in-left', 0.5, 5),
      text('e29-4', `—— 塞涅卡`, 350, 30, 300, 14, '#e0e0e0', 'Noto Sans SC', '400', 'center', 'fade-in', 0.6, 5),
      text('e29-5', '29', 30, 30, 40, 36, '#fff', 'Inter', '700', 'left', 'slide-down', 0.2, 5)
    ]),
T('tpl-ext-30', '旋转徽章', '文字排版', '#ffffff', [
      shape('e30-1', '#111', 40, 30, 300, 4, 'slide-in-left', 0.2, 1),
      text('e30-2', 'ISSUE 30', 20, 30, 100, 12, '#111', 'Inter', '700', 'left', 'fade-in', 0.3, 2, { letterSpacing: '0.1em' }),
      img('e30-3', 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=800&auto=format&fit=crop', 80, 30, 300, 260, 'slide-down', 0.4, 3),
      text('e30-4', `我步入丛林
因为我希望活得从容`, 380, 30, 300, 24, '#111', 'Noto Sans SC', '900', 'left', 'slide-up', 0.6, 4, { lineHeight: 1.6 }),
      shape('e30-5', '#c94132', 460, 30, 8, 8, 'scale-in', 0.8, 5, { borderRadius: 4 }),
      text('e30-6', `—— 梭罗`, 455, 50, 280, 14, '#6e6962', 'Noto Sans SC', '400', 'left', 'fade-in', 1.0, 6)
    ]),
T('tpl-ext-31', '双色满版', '复古怀旧', '#d1ccc0', [
      shape('e31-1', '#ffffff', 80, 40, 280, 340, 'slide-up', 0.2, 1, { boxShadow: '0 15px 30px rgba(0,0,0,0.1)', transform: 'rotate(3deg)' }),
      img('e31-2', 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800&auto=format&fit=crop', 100, 60, 240, 240, 'fade-in', 0.4, 2, { transform: 'rotate(3deg)', filter: 'sepia(0.3) contrast(1.1)' }),
      text('e31-3', `一片树林里分出两条路 而我选了人迹更少的一条`, 360, 50, 260, 18, '#302d29', 'Long Cang', '400', 'center', 'fade-in', 0.6, 3, { transform: 'rotate(3deg)' }),
      shape('e31-4', 'rgba(219,214,204,0.7)', 60, 140, 80, 20, 'scale-in', 0.8, 4, { transform: 'rotate(-5deg)' }),
      text('e31-5', '#31', 580, 0, 360, 16, '#a8a296', 'Inter', '700', 'center', 'fade-in', 1.0, 5, { letterSpacing: '0.2em' })
    ]),
T('tpl-ext-32', '波普网点', '图形拼贴', '#ffd23f', [
      shape('e32-0', 'transparent', 40, 180, 220, 220, 'scale-in', 0.1, 1, { border: '4px solid #141414', borderRadius: 110 }),
      img('e32-1', 'https://images.unsplash.com/photo-1506744626753-eda818c9c748?q=80&w=800&auto=format&fit=crop', 50, 190, 200, 200, 'scale-in', 0.2, 2, { borderRadius: 100, filter: 'contrast(1.3)' }),
      text('e32-2', `正因为 不会再来
生命才如此甜蜜`, 320, 30, 300, 28, '#141414', 'ZCOOL XiaoWei', '900', 'left', 'slide-up', 0.4, 3, { textShadow: '4px 4px 0 #e03131' }),
      text('e32-3', `— 狄金森`, 480, 30, 300, 16, '#141414', 'Inter', '700', 'right', 'fade-in', 0.6, 3),
      text('e32-4', 'NO.32', 60, 30, 100, 48, '#e03131', 'Playfair Display', '900', 'left', 'slide-down', 0.3, 3)
    ]),
T('tpl-ext-33', '凸版压印', '文字排版', '#050805', [
      shape('e33-1', 'transparent', 40, 20, 320, 560, 'fade-in', 0.1, 1, { border: '2px solid rgba(74,240,138,0.5)' }),
      text('e33-2', '> INIT...', 60, 40, 280, 14, '#4af08a', 'Inter', '500', 'left', 'fade-in', 0.2, 2),
      text('e33-3', `你能控制的是自己的心
而非外界
明白这一点 便是力量`, 120, 40, 280, 22, '#c8ffdd', 'Noto Sans SC', '700', 'left', 'slide-in-left', 0.4, 2, { lineHeight: 1.8 }),
      shape('e33-4', '#4af08a', 260, 40, 12, 20, 'fade-in', 0.6, 2, { animation: 'blink' }),
      text('e33-5', `[ AUTHOR: 马可·奥勒留 ]`, 540, 40, 280, 12, '#4af08a', 'Inter', '500', 'left', 'slide-up', 0.8, 2, { opacity: 0.6 }),
      img('e33-6', 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?q=80&w=800&auto=format&fit=crop', 320, 40, 280, 160, 'scale-in', 0.6, 2, { filter: 'grayscale(1) contrast(1.5)', opacity: 0.8 })
    ]),
T('tpl-ext-34', '留白至简', '极简', '#e8e4da', [
      img('e34-1', 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format&fit=crop', 60, 60, 240, 240, 'slide-down', 0.1, 1, { borderRadius: 120 }),
      text('e34-2', `行到水穷处
坐看云起时`, 340, 40, 280, 24, '#101418', 'Noto Serif SC', '600', 'center', 'slide-up', 0.3, 2, { lineHeight: 1.6 }),
      shape('e34-3', '#101418', 460, 160, 40, 1, 'scale-in', 0.4, 2),
      text('e34-4', `王维`, 480, 40, 280, 14, '#101418', 'Noto Sans SC', '400', 'center', 'fade-in', 0.5, 2),
      text('e34-5', 'NO.34', 600, 40, 280, 12, '#101418', 'Inter', '400', 'center', 'fade-in', 0.6, 2, { letterSpacing: '0.2em', opacity: 0.5 })
    ]),
T('tpl-ext-35', '夜城电影', '文字排版', '#f4efe2', [
      shape('e35-1', 'rgba(32,36,43,.16)', 120, -100, 500, 500, 'scale-in', 0.2, 1, { borderRadius: 250, filter: 'blur(6px)' }),
      text('e35-2', `滚滚长江东逝水
浪花淘尽英雄`, 150, 80, 100, 36, '#20242b', 'Noto Serif SC', '600', 'left', 'slide-down', 0.4, 5, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      img('e35-3', 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800&auto=format&fit=crop', 150, 180, 160, 240, 'scale-in', 0.5, 3, { filter: 'grayscale(.5) contrast(1.05)' }),
      text('e35-4', `—— 杨慎`, 420, 80, 40, 14, '#20242b', 'Noto Sans SC', '400', 'left', 'fade-in', 0.6, 5, { writingMode: 'vertical-rl' }),
      text('e35-5', '35', 50, 300, 40, 24, '#b5382c', 'Inter', '700', 'left', 'fade-in', 0.2, 5)
    ]),
T('tpl-ext-36', '山雾', '全屏影像', '#111', [
      img('e36-1', 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=800&auto=format&fit=crop', 0, 0, 360, 640, 'fade-in', 0.1, 1, { filter: 'brightness(0.6)' }),
      text('e36-2', `山重水复疑无路 柳暗花明又一村`, 250, 30, 300, 24, '#ffffff', 'Noto Serif SC', '700', 'center', 'slide-up', 0.4, 5, { textShadow: '0 2px 4px rgba(0,0,0,0.5)', lineHeight: 1.5 }),
      shape('e36-3', '#fff', 330, 160, 40, 2, 'slide-in-left', 0.5, 5),
      text('e36-4', `—— 陆游`, 350, 30, 300, 14, '#e0e0e0', 'Noto Sans SC', '400', 'center', 'fade-in', 0.6, 5),
      text('e36-5', '36', 30, 30, 40, 36, '#fff', 'Inter', '700', 'left', 'slide-down', 0.2, 5)
    ]),
T('tpl-ext-37', '沙漠孤行', '文字排版', '#ffffff', [
      shape('e37-1', '#111', 40, 30, 300, 4, 'slide-in-left', 0.2, 1),
      text('e37-2', 'ISSUE 37', 20, 30, 100, 12, '#111', 'Inter', '700', 'left', 'fade-in', 0.3, 2, { letterSpacing: '0.1em' }),
      img('e37-3', 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=800&auto=format&fit=crop', 80, 30, 300, 260, 'slide-down', 0.4, 3),
      text('e37-4', `落红不是无情物
化作春泥更护花`, 380, 30, 300, 24, '#111', 'Noto Sans SC', '900', 'left', 'slide-up', 0.6, 4, { lineHeight: 1.6 }),
      shape('e37-5', '#c94132', 460, 30, 8, 8, 'scale-in', 0.8, 5, { borderRadius: 4 }),
      text('e37-6', `—— 龚自珍`, 455, 50, 280, 14, '#6e6962', 'Noto Sans SC', '400', 'left', 'fade-in', 1.0, 6)
    ]),
T('tpl-ext-38', '北欧一线', '复古怀旧', '#d1ccc0', [
      shape('e38-1', '#ffffff', 80, 40, 280, 340, 'slide-up', 0.2, 1, { boxShadow: '0 15px 30px rgba(0,0,0,0.1)', transform: 'rotate(3deg)' }),
      img('e38-2', 'https://images.unsplash.com/photo-1445905595283-21f8ae8a33d2?q=80&w=800&auto=format&fit=crop', 100, 60, 240, 240, 'fade-in', 0.4, 2, { transform: 'rotate(3deg)', filter: 'sepia(0.3) contrast(1.1)' }),
      text('e38-3', `千磨万击还坚劲 任尔东西南北风`, 360, 50, 260, 18, '#302d29', 'Long Cang', '400', 'center', 'fade-in', 0.6, 3, { transform: 'rotate(3deg)' }),
      shape('e38-4', 'rgba(219,214,204,0.7)', 60, 140, 80, 20, 'scale-in', 0.8, 4, { transform: 'rotate(-5deg)' }),
      text('e38-5', '#38', 580, 0, 360, 16, '#a8a296', 'Inter', '700', 'center', 'fade-in', 1.0, 5, { letterSpacing: '0.2em' })
    ]),
T('tpl-ext-39', '深夜咖啡馆', '图形拼贴', '#ffd23f', [
      shape('e39-0', 'transparent', 40, 180, 220, 220, 'scale-in', 0.1, 1, { border: '4px solid #141414', borderRadius: 110 }),
      img('e39-1', 'https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?q=80&w=800&auto=format&fit=crop', 50, 190, 200, 200, 'scale-in', 0.2, 2, { borderRadius: 100, filter: 'contrast(1.3)' }),
      text('e39-2', `海内存知己
天涯若比邻`, 320, 30, 300, 28, '#141414', 'ZCOOL XiaoWei', '900', 'left', 'slide-up', 0.4, 3, { textShadow: '4px 4px 0 #e03131' }),
      text('e39-3', `— 王勃`, 480, 30, 300, 16, '#141414', 'Inter', '700', 'right', 'fade-in', 0.6, 3),
      text('e39-4', 'NO.39', 60, 30, 100, 48, '#e03131', 'Playfair Display', '900', 'left', 'slide-down', 0.3, 3)
    ]),
T('tpl-ext-40', 'Y2K 镀铬', '文字排版', '#050805', [
      shape('e40-1', 'transparent', 40, 20, 320, 560, 'fade-in', 0.1, 1, { border: '2px solid rgba(74,240,138,0.5)' }),
      text('e40-2', '> INIT...', 60, 40, 280, 14, '#4af08a', 'Inter', '500', 'left', 'fade-in', 0.2, 2),
      text('e40-3', `路漫漫其修远兮
吾将上下而求索`, 120, 40, 280, 22, '#c8ffdd', 'Noto Sans SC', '700', 'left', 'slide-in-left', 0.4, 2, { lineHeight: 1.8 }),
      shape('e40-4', '#4af08a', 260, 40, 12, 20, 'fade-in', 0.6, 2, { animation: 'blink' }),
      text('e40-5', `[ AUTHOR: 屈原 ]`, 540, 40, 280, 12, '#4af08a', 'Inter', '500', 'left', 'slide-up', 0.8, 2, { opacity: 0.6 }),
      img('e40-6', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', 320, 40, 280, 160, 'scale-in', 0.6, 2, { filter: 'grayscale(1) contrast(1.5)', opacity: 0.8 })
    ]),
T('tpl-ext-41', '剪纸层山', '极简', '#e8e4da', [
      img('e41-1', 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=800&auto=format&fit=crop', 60, 60, 240, 240, 'slide-down', 0.1, 1, { borderRadius: 120 }),
      text('e41-2', `问君能有几多愁
恰似一江春水向东流`, 340, 40, 280, 24, '#101418', 'Noto Serif SC', '600', 'center', 'slide-up', 0.3, 2, { lineHeight: 1.6 }),
      shape('e41-3', '#101418', 460, 160, 40, 1, 'scale-in', 0.4, 2),
      text('e41-4', `李煜`, 480, 40, 280, 14, '#101418', 'Noto Sans SC', '400', 'center', 'fade-in', 0.5, 2),
      text('e41-5', 'NO.41', 600, 40, 280, 12, '#101418', 'Inter', '400', 'center', 'fade-in', 0.6, 2, { letterSpacing: '0.2em', opacity: 0.5 })
    ]),
T('tpl-ext-42', '宫墙月门', '文字排版', '#f4efe2', [
      shape('e42-1', 'rgba(32,36,43,.16)', 120, -100, 500, 500, 'scale-in', 0.2, 1, { borderRadius: 250, filter: 'blur(6px)' }),
      text('e42-2', `竹杖芒鞋轻胜马
一蓑烟雨任平生`, 150, 80, 100, 36, '#20242b', 'Noto Serif SC', '600', 'left', 'slide-down', 0.4, 5, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      img('e42-3', 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800&auto=format&fit=crop', 150, 180, 160, 240, 'scale-in', 0.5, 3, { filter: 'grayscale(.5) contrast(1.05)' }),
      text('e42-4', `—— 苏轼`, 420, 80, 40, 14, '#20242b', 'Noto Sans SC', '400', 'left', 'fade-in', 0.6, 5, { writingMode: 'vertical-rl' }),
      text('e42-5', '42', 50, 300, 40, 24, '#b5382c', 'Inter', '700', 'left', 'fade-in', 0.2, 5)
    ]),
T('tpl-ext-43', '复古电视', '全屏影像', '#111', [
      img('e43-1', 'https://images.unsplash.com/photo-1506744626753-eda818c9c748?q=80&w=800&auto=format&fit=crop', 0, 0, 360, 640, 'fade-in', 0.1, 1, { filter: 'brightness(0.6)' }),
      text('e43-2', `天生我材必有用 千金散尽还复来`, 250, 30, 300, 24, '#ffffff', 'Noto Serif SC', '700', 'center', 'slide-up', 0.4, 5, { textShadow: '0 2px 4px rgba(0,0,0,0.5)', lineHeight: 1.5 }),
      shape('e43-3', '#fff', 330, 160, 40, 2, 'slide-in-left', 0.5, 5),
      text('e43-4', `—— 李白`, 350, 30, 300, 14, '#e0e0e0', 'Noto Sans SC', '400', 'center', 'fade-in', 0.6, 5),
      text('e43-5', '43', 30, 30, 40, 36, '#fff', 'Inter', '700', 'left', 'slide-down', 0.2, 5)
    ]),
T('tpl-ext-44', '信号电波', '文字排版', '#ffffff', [
      shape('e44-1', '#111', 40, 30, 300, 4, 'slide-in-left', 0.2, 1),
      text('e44-2', 'ISSUE 44', 20, 30, 100, 12, '#111', 'Inter', '700', 'left', 'fade-in', 0.3, 2, { letterSpacing: '0.1em' }),
      img('e44-3', 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?q=80&w=800&auto=format&fit=crop', 80, 30, 300, 260, 'slide-down', 0.4, 3),
      text('e44-4', `一本书必须是把斧子
劈开内心冰封的海洋`, 380, 30, 300, 24, '#111', 'Noto Sans SC', '900', 'left', 'slide-up', 0.6, 4, { lineHeight: 1.6 }),
      shape('e44-5', '#c94132', 460, 30, 8, 8, 'scale-in', 0.8, 5, { borderRadius: 4 }),
      text('e44-6', `—— 卡夫卡`, 455, 50, 280, 14, '#6e6962', 'Noto Sans SC', '400', 'left', 'fade-in', 1.0, 6)
    ]),
T('tpl-ext-45', '像素棋盘', '复古怀旧', '#d1ccc0', [
      shape('e45-1', '#ffffff', 80, 40, 280, 340, 'slide-up', 0.2, 1, { boxShadow: '0 15px 30px rgba(0,0,0,0.1)', transform: 'rotate(3deg)' }),
      img('e45-2', 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format&fit=crop', 100, 60, 240, 240, 'fade-in', 0.4, 2, { transform: 'rotate(3deg)', filter: 'sepia(0.3) contrast(1.1)' }),
      text('e45-3', `国破山河在 城春草木深`, 360, 50, 260, 18, '#302d29', 'Long Cang', '400', 'center', 'fade-in', 0.6, 3, { transform: 'rotate(3deg)' }),
      shape('e45-4', 'rgba(219,214,204,0.7)', 60, 140, 80, 20, 'scale-in', 0.8, 4, { transform: 'rotate(-5deg)' }),
      text('e45-5', '#45', 580, 0, 360, 16, '#a8a296', 'Inter', '700', 'center', 'fade-in', 1.0, 5, { letterSpacing: '0.2em' })
    ]),
T('tpl-ext-46', '盛夏树影', '图形拼贴', '#ffd23f', [
      shape('e46-0', 'transparent', 40, 180, 220, 220, 'scale-in', 0.1, 1, { border: '4px solid #141414', borderRadius: 110 }),
      img('e46-1', 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800&auto=format&fit=crop', 50, 190, 200, 200, 'scale-in', 0.2, 2, { borderRadius: 100, filter: 'contrast(1.3)' }),
      text('e46-2', `众里寻他千百度
蓦然回首 那人却在灯火阑珊处`, 320, 30, 300, 28, '#141414', 'ZCOOL XiaoWei', '900', 'left', 'slide-up', 0.4, 3, { textShadow: '4px 4px 0 #e03131' }),
      text('e46-3', `— 辛弃疾`, 480, 30, 300, 16, '#141414', 'Inter', '700', 'right', 'fade-in', 0.6, 3),
      text('e46-4', 'NO.46', 60, 30, 100, 48, '#e03131', 'Playfair Display', '900', 'left', 'slide-down', 0.3, 3)
    ]),
T('tpl-ext-47', '海上地平线', '文字排版', '#050805', [
      shape('e47-1', 'transparent', 40, 20, 320, 560, 'fade-in', 0.1, 1, { border: '2px solid rgba(74,240,138,0.5)' }),
      text('e47-2', '> INIT...', 60, 40, 280, 14, '#4af08a', 'Inter', '500', 'left', 'fade-in', 0.2, 2),
      text('e47-3', `但愿人长久
千里共婵娟`, 120, 40, 280, 22, '#c8ffdd', 'Noto Sans SC', '700', 'left', 'slide-in-left', 0.4, 2, { lineHeight: 1.8 }),
      shape('e47-4', '#4af08a', 260, 40, 12, 20, 'fade-in', 0.6, 2, { animation: 'blink' }),
      text('e47-5', `[ AUTHOR: 苏轼 ]`, 540, 40, 280, 12, '#4af08a', 'Inter', '500', 'left', 'slide-up', 0.8, 2, { opacity: 0.6 }),
      img('e47-6', 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=800&auto=format&fit=crop', 320, 40, 280, 160, 'scale-in', 0.6, 2, { filter: 'grayscale(1) contrast(1.5)', opacity: 0.8 })
    ]),
T('tpl-ext-48', '雨窗', '极简', '#e8e4da', [
      img('e48-1', 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=800&auto=format&fit=crop', 60, 60, 240, 240, 'slide-down', 0.1, 1, { borderRadius: 120 }),
      text('e48-2', `何当共剪西窗烛
却话巴山夜雨时`, 340, 40, 280, 24, '#101418', 'Noto Serif SC', '600', 'center', 'slide-up', 0.3, 2, { lineHeight: 1.6 }),
      shape('e48-3', '#101418', 460, 160, 40, 1, 'scale-in', 0.4, 2),
      text('e48-4', `李商隐`, 480, 40, 280, 14, '#101418', 'Noto Sans SC', '400', 'center', 'fade-in', 0.5, 2),
      text('e48-5', 'NO.48', 600, 40, 280, 12, '#101418', 'Inter', '400', 'center', 'fade-in', 0.6, 2, { letterSpacing: '0.2em', opacity: 0.5 })
    ]),
T('tpl-ext-49', '地铁目的地', '文字排版', '#f4efe2', [
      shape('e49-1', 'rgba(32,36,43,.16)', 120, -100, 500, 500, 'scale-in', 0.2, 1, { borderRadius: 250, filter: 'blur(6px)' }),
      text('e49-2', `从明天起 做一个幸福的人
喂马 劈柴 周游世界`, 150, 80, 100, 36, '#20242b', 'Noto Serif SC', '600', 'left', 'slide-down', 0.4, 5, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      img('e49-3', 'https://images.unsplash.com/photo-1445905595283-21f8ae8a33d2?q=80&w=800&auto=format&fit=crop', 150, 180, 160, 240, 'scale-in', 0.5, 3, { filter: 'grayscale(.5) contrast(1.05)' }),
      text('e49-4', `—— 海子`, 420, 80, 40, 14, '#20242b', 'Noto Sans SC', '400', 'left', 'fade-in', 0.6, 5, { writingMode: 'vertical-rl' }),
      text('e49-5', '49', 50, 300, 40, 24, '#b5382c', 'Inter', '700', 'left', 'fade-in', 0.2, 5)
    ]),
T('tpl-ext-50', '破晓', '全屏影像', '#111', [
      img('e50-1', 'https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?q=80&w=800&auto=format&fit=crop', 0, 0, 360, 640, 'fade-in', 0.1, 1, { filter: 'brightness(0.6)' }),
      text('e50-2', `在隆冬 我终于知道 我身上有一个不可战胜的夏天`, 250, 30, 300, 24, '#ffffff', 'Noto Serif SC', '700', 'center', 'slide-up', 0.4, 5, { textShadow: '0 2px 4px rgba(0,0,0,0.5)', lineHeight: 1.5 }),
      shape('e50-3', '#fff', 330, 160, 40, 2, 'slide-in-left', 0.5, 5),
      text('e50-4', `—— 加缪`, 350, 30, 300, 14, '#e0e0e0', 'Noto Sans SC', '400', 'center', 'fade-in', 0.6, 5),
      text('e50-5', '50', 30, 30, 40, 36, '#fff', 'Inter', '700', 'left', 'slide-down', 0.2, 5)
    ])  ];
}
