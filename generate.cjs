const fs = require('fs');

const items = [
  { name: '水墨竖排', q: '其实地上本没有路\n走的人多了\n也便成了路', au: '鲁迅' },
  { name: '瑞士极简', q: '无穷的远方，\n无数的人们，\n都和我有关。', au: '鲁迅' },
  { name: '包豪斯', q: '死是一个必然\n会降临的节日', au: '史铁生' },
  { name: '装饰艺术', q: '黄金时代\n我想爱 想吃', au: '王小波' },
  { name: '霓虹夜行', q: '人的一切痛苦\n本质上都是对自己\n无能的愤怒', au: '王小波' },
  { name: '牛皮手账', q: '从明天起\n做一个幸福的人\n喂马 劈柴', au: '海子' },
  { name: '胶片暗房', q: '人是为活着本身而活着\n而不是为了活着之外的任何事物', au: '余华' },
  { name: '杂志封面', q: '婚姻是一座围城', au: '钱锺书' },
  { name: '终端绿', q: '生命是一袭华美的袍\n爬满了虱子', au: '张爱玲' },
  { name: '黑板粉笔', q: '因为懂得\n所以慈悲', au: '张爱玲' },
  { name: '朱印方章', q: '车马邮件都慢\n一生只够爱一个人', au: '木心' },
  { name: '敦煌矿彩', q: '心若没有栖息的地方\n到哪里都是流浪', au: '三毛' },
  { name: '宋瓷青釉', q: '读书和旅行\n身体和灵魂\n必须有一个在路上', au: '周国平' },
  { name: '错版印刷', q: '昨夜西风凋碧树\n独上高楼望尽天涯路', au: '王国维' },
  { name: '孟菲斯', q: '一蓑烟雨\n任平生', au: '苏轼' },
  { name: '黑金烫印', q: '但愿人长久\n千里共婵娟', au: '苏轼' },
  { name: '工程蓝图', q: '天生我材\n必有用', au: '李白' },
  { name: '星图', q: '天堂应该是\n图书馆的模样', au: '博尔赫斯' },
  { name: '植物图鉴', q: '采菊东篱下\n悠然见南山', au: '陶渊明' },
  { name: '浮世绘浪', q: '穿过县界长长的隧道\n便是雪国', au: '川端康成' },
  { name: '粗野水泥', q: '世界击垮每一个人\n许多人在被击垮处变强', au: '海明威' },
  { name: '一张船票', q: '我们都生活在阴沟里\n但仍有人仰望星空', au: '王尔德' },
  { name: '拍立得', q: '真正重要的东西\n用眼睛是看不见的', au: '圣埃克苏佩里' },
  { name: '号外', q: '世界以痛吻我\n要我报之以歌', au: '泰戈尔' },
  { name: '落日渐变', q: '当你穿过了暴风雨\n你就不再是原来那个人', au: '村上春树' },
  { name: '拱窗', q: '人是为了\n爱和革命而诞生的', au: '太宰治' },
  { name: '对角分割', q: '我辽阔博大\n我包罗万象', au: '惠特曼' },
  { name: '阶梯诗', q: '真正的发现之旅\n不在于寻找新风景\n而在于新的眼睛', au: '普鲁斯特' },
  { name: '跑马灯', q: '我们遭受的痛苦，\n多半来自想象，而非现实。', au: '塞涅卡' },
  { name: '旋转徽章', q: '我步入丛林\n因为我希望活得从容', au: '梭罗' },
  { name: '双色满版', q: '一片树林里分出两条路\n而我选了人迹更少的一条', au: '弗罗斯特' },
  { name: '波普网点', q: '正因为 不会再来\n生命才如此甜蜜', au: '狄金森' },
  { name: '凸版压印', q: '你能控制的是自己的心\n而非外界\n明白这一点 便是力量', au: '马可·奥勒留' },
  { name: '留白至简', q: '行到水穷处\n坐看云起时', au: '王维' },
  { name: '夜城电影', q: '滚滚长江东逝水\n浪花淘尽英雄', au: '杨慎' },
  { name: '山雾', q: '山重水复疑无路\n柳暗花明又一村', au: '陆游' },
  { name: '沙漠孤行', q: '落红不是无情物\n化作春泥更护花', au: '龚自珍' },
  { name: '北欧一线', q: '千磨万击还坚劲\n任尔东西南北风', au: '郑板桥' },
  { name: '深夜咖啡馆', q: '海内存知己\n天涯若比邻', au: '王勃' },
  { name: 'Y2K 镀铬', q: '路漫漫其修远兮\n吾将上下而求索', au: '屈原' },
  { name: '剪纸层山', q: '问君能有几多愁\n恰似一江春水向东流', au: '李煜' },
  { name: '宫墙月门', q: '竹杖芒鞋轻胜马\n一蓑烟雨任平生', au: '苏轼' },
  { name: '复古电视', q: '天生我材必有用\n千金散尽还复来', au: '李白' },
  { name: '信号电波', q: '一本书必须是把斧子\n劈开内心冰封的海洋', au: '卡夫卡' },
  { name: '像素棋盘', q: '国破山河在\n城春草木深', au: '杜甫' },
  { name: '盛夏树影', q: '众里寻他千百度\n蓦然回首 那人却在灯火阑珊处', au: '辛弃疾' },
  { name: '海上地平线', q: '但愿人长久\n千里共婵娟', au: '苏轼' },
  { name: '雨窗', q: '何当共剪西窗烛\n却话巴山夜雨时', au: '李商隐' },
  { name: '地铁目的地', q: '从明天起 做一个幸福的人\n喂马 劈柴 周游世界', au: '海子' },
  { name: '破晓', q: '在隆冬 我终于知道\n我身上有一个不可战胜的夏天', au: '加缪' }
];

const IMAGES = [
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1445905595283-21f8ae8a33d2?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1506744626753-eda818c9c748?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?q=80&w=800&auto=format&fit=crop',
];

function getLayout(id, item, img) {
  const mod = id % 7;
  if (mod === 0) {
    return `T('tpl-ext-${id}', '${item.name}', '文字排版', '#f4efe2', [
      shape('e${id}-1', 'rgba(32,36,43,.16)', 120, -100, 500, 500, 'scale-in', 0.2, 1, { borderRadius: 250, filter: 'blur(6px)' }),
      text('e${id}-2', \`${item.q}\`, 150, 80, 100, 36, '#20242b', 'Noto Serif SC', '600', 'left', 'slide-down', 0.4, 5, { writingMode: 'vertical-rl', letterSpacing: '0.2em' }),
      img('e${id}-3', '${img}', 150, 180, 160, 240, 'scale-in', 0.5, 3, { filter: 'grayscale(.5) contrast(1.05)' }),
      text('e${id}-4', \`—— ${item.au}\`, 420, 80, 40, 14, '#20242b', 'Noto Sans SC', '400', 'left', 'fade-in', 0.6, 5, { writingMode: 'vertical-rl' }),
      text('e${id}-5', '${String(id).padStart(2, '0')}', 50, 300, 40, 24, '#b5382c', 'Inter', '700', 'left', 'fade-in', 0.2, 5)
    ])`;
  } else if (mod === 1) {
    return `T('tpl-ext-${id}', '${item.name}', '全屏影像', '#111', [
      img('e${id}-1', '${img}', 0, 0, 360, 640, 'fade-in', 0.1, 1, { filter: 'brightness(0.6)' }),
      text('e${id}-2', \`${item.q.replace(/\n/g, ' ')}\`, 250, 30, 300, 24, '#ffffff', 'Noto Serif SC', '700', 'center', 'slide-up', 0.4, 5, { textShadow: '0 2px 4px rgba(0,0,0,0.5)', lineHeight: 1.5 }),
      shape('e${id}-3', '#fff', 330, 160, 40, 2, 'slide-in-left', 0.5, 5),
      text('e${id}-4', \`—— ${item.au}\`, 350, 30, 300, 14, '#e0e0e0', 'Noto Sans SC', '400', 'center', 'fade-in', 0.6, 5),
      text('e${id}-5', '${String(id).padStart(2, '0')}', 30, 30, 40, 36, '#fff', 'Inter', '700', 'left', 'slide-down', 0.2, 5)
    ])`;
  } else if (mod === 2) {
    return `T('tpl-ext-${id}', '${item.name}', '文字排版', '#ffffff', [
      shape('e${id}-1', '#111', 40, 30, 300, 4, 'slide-in-left', 0.2, 1),
      text('e${id}-2', 'ISSUE ${String(id).padStart(2, '0')}', 20, 30, 100, 12, '#111', 'Inter', '700', 'left', 'fade-in', 0.3, 2, { letterSpacing: '0.1em' }),
      img('e${id}-3', '${img}', 80, 30, 300, 260, 'slide-down', 0.4, 3),
      text('e${id}-4', \`${item.q}\`, 380, 30, 300, 24, '#111', 'Noto Sans SC', '900', 'left', 'slide-up', 0.6, 4, { lineHeight: 1.6 }),
      shape('e${id}-5', '#c94132', 460, 30, 8, 8, 'scale-in', 0.8, 5, { borderRadius: 4 }),
      text('e${id}-6', \`—— ${item.au}\`, 455, 50, 280, 14, '#6e6962', 'Noto Sans SC', '400', 'left', 'fade-in', 1.0, 6)
    ])`;
  } else if (mod === 3) {
    return `T('tpl-ext-${id}', '${item.name}', '复古怀旧', '#d1ccc0', [
      shape('e${id}-1', '#ffffff', 80, 40, 280, 340, 'slide-up', 0.2, 1, { boxShadow: '0 15px 30px rgba(0,0,0,0.1)', transform: 'rotate(3deg)' }),
      img('e${id}-2', '${img}', 100, 60, 240, 240, 'fade-in', 0.4, 2, { transform: 'rotate(3deg)', filter: 'sepia(0.3) contrast(1.1)' }),
      text('e${id}-3', \`${item.q.replace(/\n/g, ' ')}\`, 360, 50, 260, 18, '#302d29', 'Long Cang', '400', 'center', 'fade-in', 0.6, 3, { transform: 'rotate(3deg)' }),
      shape('e${id}-4', 'rgba(219,214,204,0.7)', 60, 140, 80, 20, 'scale-in', 0.8, 4, { transform: 'rotate(-5deg)' }),
      text('e${id}-5', '#${id}', 580, 0, 360, 16, '#a8a296', 'Inter', '700', 'center', 'fade-in', 1.0, 5, { letterSpacing: '0.2em' })
    ])`;
  } else if (mod === 4) {
    return `T('tpl-ext-${id}', '${item.name}', '图形拼贴', '#ffd23f', [
      shape('e${id}-0', 'transparent', 40, 180, 220, 220, 'scale-in', 0.1, 1, { border: '4px solid #141414', borderRadius: 110 }),
      img('e${id}-1', '${img}', 50, 190, 200, 200, 'scale-in', 0.2, 2, { borderRadius: 100, filter: 'contrast(1.3)' }),
      text('e${id}-2', \`${item.q}\`, 320, 30, 300, 28, '#141414', 'ZCOOL XiaoWei', '900', 'left', 'slide-up', 0.4, 3, { textShadow: '4px 4px 0 #e03131' }),
      text('e${id}-3', \`— ${item.au}\`, 480, 30, 300, 16, '#141414', 'Inter', '700', 'right', 'fade-in', 0.6, 3),
      text('e${id}-4', 'NO.${id}', 60, 30, 100, 48, '#e03131', 'Playfair Display', '900', 'left', 'slide-down', 0.3, 3)
    ])`;
  } else if (mod === 5) {
    return `T('tpl-ext-${id}', '${item.name}', '文字排版', '#050805', [
      shape('e${id}-1', 'transparent', 40, 20, 320, 560, 'fade-in', 0.1, 1, { border: '2px solid rgba(74,240,138,0.5)' }),
      text('e${id}-2', '> INIT...', 60, 40, 280, 14, '#4af08a', 'Inter', '500', 'left', 'fade-in', 0.2, 2),
      text('e${id}-3', \`${item.q}\`, 120, 40, 280, 22, '#c8ffdd', 'Noto Sans SC', '700', 'left', 'slide-in-left', 0.4, 2, { lineHeight: 1.8 }),
      shape('e${id}-4', '#4af08a', 260, 40, 12, 20, 'fade-in', 0.6, 2, { animation: 'blink' }),
      text('e${id}-5', \`[ AUTHOR: ${item.au} ]\`, 540, 40, 280, 12, '#4af08a', 'Inter', '500', 'left', 'slide-up', 0.8, 2, { opacity: 0.6 }),
      img('e${id}-6', '${img}', 320, 40, 280, 160, 'scale-in', 0.6, 2, { filter: 'grayscale(1) contrast(1.5)', opacity: 0.8 })
    ])`;
  } else {
    return `T('tpl-ext-${id}', '${item.name}', '极简', '#e8e4da', [
      img('e${id}-1', '${img}', 60, 60, 240, 240, 'slide-down', 0.1, 1, { borderRadius: 120 }),
      text('e${id}-2', \`${item.q}\`, 340, 40, 280, 24, '#101418', 'Noto Serif SC', '600', 'center', 'slide-up', 0.3, 2, { lineHeight: 1.6 }),
      shape('e${id}-3', '#101418', 460, 160, 40, 1, 'scale-in', 0.4, 2),
      text('e${id}-4', \`${item.au}\`, 480, 40, 280, 14, '#101418', 'Noto Sans SC', '400', 'center', 'fade-in', 0.5, 2),
      text('e${id}-5', 'NO.${id}', 600, 40, 280, 12, '#101418', 'Inter', '400', 'center', 'fade-in', 0.6, 2, { letterSpacing: '0.2em', opacity: 0.5 })
    ])`;
  }
}

let out = `import { Template, TemplateElement } from '../types';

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
  return [\n`;

out += items.map((item, i) => getLayout(i + 1, item, IMAGES[i % IMAGES.length])).join(',\n');

out += `  ];
}
`;

fs.writeFileSync('src/utils/moreTemplates.ts', out);
