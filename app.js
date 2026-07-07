'use strict';

const STORAGE_KEY = 'office-learning-site-progress-v1';

const tools = {
  save: { icon: '▣', label: '保存', command: 'save' },
  undo: { icon: '↶', label: '撤销', command: 'undo' },
  redo: { icon: '↷', label: '重做', command: 'redo' },
  open: { icon: '□', label: '打开', command: 'open' },
  exportFile: { icon: '⇩', label: '导出', command: 'export' },
  paste: { icon: '▤', label: '粘贴', command: 'paste' },
  cut: { icon: '✂', label: '剪切', command: 'cut' },
  copy: { icon: '⧉', label: '复制', command: 'copy' },
  formatPainter: { icon: '▰', label: '格式刷', command: 'formatPainter' },
  fontFamily: { icon: '宋', label: '字体', command: 'font' },
  fontSize: { icon: '11', label: '字号', command: 'fontSize' },
  italic: { icon: 'I', label: '倾斜', command: 'italic' },
  underline: { icon: 'U', label: '下划线', command: 'underline' },
  strikethrough: { icon: 'S', label: '删除线', command: 'strikethrough' },
  fontColor: { icon: 'A', label: '字体颜色', command: 'fontColor' },
  highlightColor: { icon: '▰', label: '文本高亮', command: 'highlightColor' },
  clearFormat: { icon: 'Tx', label: '清除格式', command: 'clearFormat' },
  find: { icon: '⌕', label: '查找', command: 'find' },
  replace: { icon: '⇆', label: '替换', command: 'replace' },
  pageMargins: { icon: '▥', label: '页边距', command: 'margins' },
  orientation: { icon: '▭', label: '纸张方向', command: 'orientation' },
  columns: { icon: '▥', label: '分栏', command: 'columns' },
  shapes: { icon: '◇', label: '形状', command: 'shapes' },
  arrange: { icon: '⇅', label: '排列', command: 'arrange' },
  links: { icon: '🔗', label: '链接', command: 'links' },
  comments: { icon: '☰', label: '批注', command: 'comments' },
  review: { icon: '✓', label: '审阅', command: 'review' },
  zoom: { icon: '+', label: '缩放', command: 'zoom' },
  newSlide: { icon: '+', label: '新建幻灯片', command: 'newSlide' },
  duplicateSlide: { icon: '⧉', label: '复制幻灯片', command: 'duplicateSlide' },
  resetSlide: { icon: '↺', label: '重置版式', command: 'resetSlide' },
  theme: { icon: '▨', label: '主题', command: 'theme' },
  designIdeas: { icon: '✦', label: '设计灵感', command: 'designIdeas' },
  rehearse: { icon: '⏱', label: '排练计时', command: 'rehearse' },
  presenter: { icon: '▣', label: '演示者视图', command: 'presenter' },
  title: { icon: 'T', label: '主标题', command: 'title' },
  heading: { icon: 'H1', label: '一级标题', command: 'heading' },
  bold: { icon: 'B', label: '重点加粗', command: 'bold' },
  spacing: { icon: '¶', label: '段落间距', command: 'spacing' },
  lineSpacing: { icon: '↕', label: '行距', command: 'lineSpacing' },
  bullets: { icon: '•', label: '项目符号', command: 'bullets' },
  numbers: { icon: '1.', label: '编号', command: 'numbers' },
  indent: { icon: '→', label: '列表缩进', command: 'indent' },
  alignLeft: { icon: '☰', label: '左对齐', command: 'alignLeft' },
  alignCenter: { icon: '≡', label: '居中', command: 'alignCenter' },
  alignRight: { icon: '☷', label: '右对齐', command: 'alignRight' },
  image: { icon: '▧', label: '插入图片', command: 'image' },
  icons: { icon: '☆', label: '图标', command: 'icons' },
  textBox: { icon: 'T□', label: '文本框', command: 'textBox' },
  smartArt: { icon: '◇', label: 'SmartArt', command: 'smartArt' },
  caption: { icon: '#', label: '图片题注', command: 'caption' },
  wrap: { icon: '↔', label: '文字环绕', command: 'wrap' },
  table: { icon: '▦', label: '插入表格', command: 'table' },
  tableStyle: { icon: '▤', label: '表格样式', command: 'tableStyle' },
  summary: { icon: '✓', label: '结论框', command: 'summary' },
  toc: { icon: '☰', label: '自动目录', command: 'toc' },
  pageNumber: { icon: '1', label: '页码', command: 'pageNumber' },
  sectionBreak: { icon: '§', label: '分节', command: 'sectionBreak' },
  layout: { icon: '16:9', label: '版式', command: 'layout' },
  contrast: { icon: 'Aa', label: '对比', command: 'contrast' },
  speaker: { icon: 'N', label: '演讲备注', command: 'speaker' },
  align: { icon: '↧', label: '对齐', command: 'align' },
  emphasis: { icon: '!', label: '强调', command: 'emphasis' },
  chart: { icon: '▥', label: '图表', command: 'chart' },
  highlight: { icon: '◎', label: '高亮数据', command: 'highlight' },
  source: { icon: 'Src', label: '数据来源', command: 'source' },
  transition: { icon: '⇄', label: '转场', command: 'transition' },
  morph: { icon: 'M', label: '平滑', command: 'morph' },
  fade: { icon: '□', label: '淡化', command: 'fade' },
  animation: { icon: '▶', label: '动画', command: 'animation' },
  animationPane: { icon: '▤', label: '动画窗格', command: 'animationPane' },
  notes: { icon: 'Note', label: '讲稿', command: 'notes' },
  master: { icon: 'M', label: '母版', command: 'master' },
  footer: { icon: 'F', label: '页脚', command: 'footer' },
  colors: { icon: '◐', label: '主题色', command: 'colors' },
  crop: { icon: '⌗', label: '裁剪', command: 'crop' },
  removeBackground: { icon: '◫', label: '删除背景', command: 'removeBackground' },
  pictureBorder: { icon: '▧', label: '图片边框', command: 'pictureBorder' },
  altText: { icon: 'Alt', label: '替换文字', command: 'altText' },
  tableBorders: { icon: '▦', label: '边框', command: 'tableBorders' },
  tableShading: { icon: '▩', label: '底纹', command: 'tableShading' },
  sortTable: { icon: 'A↓', label: '排序', command: 'sortTable' },
  chartStyle: { icon: '▥', label: '图表样式', command: 'chartStyle' },
  chartLayout: { icon: '▤', label: '快速布局', command: 'chartLayout' },
  dataLabels: { icon: '#', label: '数据标签', command: 'dataLabels' },
  shapeFill: { icon: '◼', label: '形状填充', command: 'shapeFill' },
  shapeOutline: { icon: '◇', label: '形状轮廓', command: 'shapeOutline' },
};

const largeRibbonTools = new Set([
  'paste',
  'title',
  'table',
  'image',
  'toc',
  'layout',
  'newSlide',
  'chart',
  'theme',
  'transition',
  'animation',
  'master',
  'crop',
  'chartStyle',
]);

const menuRibbonTools = new Set([
  'paste',
  'fontFamily',
  'fontSize',
  'fontColor',
  'highlightColor',
  'bullets',
  'numbers',
  'lineSpacing',
  'table',
  'image',
  'shapes',
  'theme',
  'colors',
  'transition',
  'animation',
  'pictureBorder',
  'tableBorders',
  'tableShading',
  'chartStyle',
  'dataLabels',
  'shapeFill',
]);

const galleryRibbonTools = new Set(['title', 'heading', 'theme', 'transition', 'animation']);
const selectRibbonTools = new Set(['fontFamily', 'fontSize']);
const comboHandledTools = {
  字体: new Set([
    'fontFamily',
    'fontSize',
    'bold',
    'italic',
    'underline',
    'strikethrough',
    'emphasis',
    'clearFormat',
    'fontColor',
    'highlightColor',
  ]),
  段落: new Set([
    'bullets',
    'numbers',
    'indent',
    'lineSpacing',
    'spacing',
    'alignLeft',
    'align',
    'alignCenter',
    'alignRight',
  ]),
};

const editableFormatTools = new Set([
  'title',
  'heading',
  'bold',
  'italic',
  'underline',
  'strikethrough',
  'fontColor',
  'highlightColor',
  'clearFormat',
  'spacing',
  'lineSpacing',
  'bullets',
  'numbers',
  'indent',
  'alignLeft',
  'align',
  'alignCenter',
  'alignRight',
  'contrast',
  'emphasis',
]);

const groupLauncherTools = {
  文件: 'open',
  剪贴板: 'paste',
  字体: 'fontFamily',
  段落: 'spacing',
  样式: 'heading',
  编辑: 'find',
  表格: 'table',
  插图: 'image',
  链接: 'links',
  页眉和页脚: 'pageNumber',
  页面设置: 'pageMargins',
  引用: 'toc',
  校对: 'review',
  辅助功能: 'altText',
  视图: 'zoom',
  幻灯片: 'newSlide',
  版式: 'layout',
  文本: 'textBox',
  主题: 'colors',
  设计器: 'designIdeas',
  切换到此幻灯片: 'transition',
  计时: 'rehearse',
  动画: 'animationPane',
  放映: 'presenter',
  母版视图: 'master',
  调整: 'crop',
  图片样式: 'pictureBorder',
  排列: 'arrange',
  表格样式: 'tableStyle',
  数据: 'source',
  图表布局: 'chartLayout',
  形状样式: 'shapeFill',
};

const shortcutKeys = {
  save: 'Ctrl+S',
  undo: 'Ctrl+Z',
  redo: 'Ctrl+Y',
  cut: 'Ctrl+X',
  copy: 'Ctrl+C',
  paste: 'Ctrl+V',
  bold: 'Ctrl+B',
  italic: 'Ctrl+I',
  underline: 'Ctrl+U',
  find: 'Ctrl+F',
  replace: 'Ctrl+H',
  comments: 'Ctrl+Alt+M',
  zoom: 'Ctrl+滚轮',
};

const officeIconMeta = {
  save: { shape: 'save' },
  undo: { shape: 'undo' },
  redo: { shape: 'redo' },
  open: { shape: 'folder' },
  exportFile: { shape: 'export' },
  paste: { shape: 'clipboard' },
  cut: { shape: 'cut' },
  copy: { shape: 'copy' },
  formatPainter: { shape: 'brush' },
  fontFamily: { shape: 'text', text: 'Aa' },
  fontSize: { shape: 'text', text: '11' },
  bold: { shape: 'text', text: 'B' },
  italic: { shape: 'text', text: 'I' },
  underline: { shape: 'underline', text: 'U' },
  strikethrough: { shape: 'strike', text: 'S' },
  fontColor: { shape: 'font-color', text: 'A' },
  highlightColor: { shape: 'highlight', text: 'A' },
  clearFormat: { shape: 'eraser' },
  find: { shape: 'search' },
  replace: { shape: 'replace' },
  pageMargins: { shape: 'page' },
  orientation: { shape: 'page-landscape' },
  columns: { shape: 'columns' },
  shapes: { shape: 'shape' },
  arrange: { shape: 'arrange' },
  links: { shape: 'link' },
  comments: { shape: 'comment' },
  review: { shape: 'check' },
  zoom: { shape: 'zoom' },
  newSlide: { shape: 'slide-plus' },
  duplicateSlide: { shape: 'slide-stack' },
  resetSlide: { shape: 'reset' },
  theme: { shape: 'theme' },
  designIdeas: { shape: 'spark' },
  rehearse: { shape: 'timer' },
  presenter: { shape: 'presenter' },
  title: { shape: 'text', text: 'T' },
  heading: { shape: 'text', text: 'H1' },
  spacing: { shape: 'spacing' },
  lineSpacing: { shape: 'line-spacing' },
  bullets: { shape: 'bullets' },
  numbers: { shape: 'numbers' },
  indent: { shape: 'indent' },
  alignLeft: { shape: 'align-left' },
  alignCenter: { shape: 'align-center' },
  alignRight: { shape: 'align-right' },
  image: { shape: 'picture' },
  icons: { shape: 'star' },
  textBox: { shape: 'textbox' },
  smartArt: { shape: 'smartart' },
  caption: { shape: 'caption' },
  wrap: { shape: 'wrap' },
  table: { shape: 'table' },
  tableStyle: { shape: 'table-style' },
  summary: { shape: 'summary' },
  toc: { shape: 'toc' },
  pageNumber: { shape: 'page-number' },
  sectionBreak: { shape: 'section' },
  layout: { shape: 'layout' },
  contrast: { shape: 'contrast' },
  speaker: { shape: 'notes' },
  align: { shape: 'align-center' },
  emphasis: { shape: 'emphasis' },
  chart: { shape: 'chart' },
  highlight: { shape: 'target' },
  source: { shape: 'source' },
  transition: { shape: 'transition' },
  morph: { shape: 'morph' },
  fade: { shape: 'fade' },
  animation: { shape: 'animation' },
  animationPane: { shape: 'pane' },
  notes: { shape: 'notes' },
  master: { shape: 'master' },
  footer: { shape: 'footer' },
  colors: { shape: 'palette' },
  crop: { shape: 'crop' },
  removeBackground: { shape: 'remove-bg' },
  pictureBorder: { shape: 'picture-border' },
  altText: { shape: 'text', text: 'Alt' },
  tableBorders: { shape: 'table-border' },
  tableShading: { shape: 'fill' },
  sortTable: { shape: 'sort' },
  chartStyle: { shape: 'chart-style' },
  chartLayout: { shape: 'chart-layout' },
  dataLabels: { shape: 'data-labels' },
  shapeFill: { shape: 'fill' },
  shapeOutline: { shape: 'shape-outline' },
};

const visualEffectTools = new Set([
  'title',
  'heading',
  'bold',
  'italic',
  'underline',
  'strikethrough',
  'fontColor',
  'highlightColor',
  'clearFormat',
  'spacing',
  'lineSpacing',
  'bullets',
  'numbers',
  'indent',
  'image',
  'icons',
  'textBox',
  'smartArt',
  'caption',
  'wrap',
  'table',
  'tableStyle',
  'summary',
  'toc',
  'pageNumber',
  'sectionBreak',
  'columns',
  'shapes',
  'layout',
  'contrast',
  'speaker',
  'align',
  'alignLeft',
  'alignCenter',
  'alignRight',
  'emphasis',
  'chart',
  'highlight',
  'source',
  'transition',
  'morph',
  'fade',
  'animation',
  'animationPane',
  'notes',
  'master',
  'theme',
  'footer',
  'colors',
  'crop',
  'removeBackground',
  'pictureBorder',
  'altText',
  'tableBorders',
  'tableShading',
  'sortTable',
  'chartStyle',
  'chartLayout',
  'dataLabels',
  'shapeFill',
  'shapeOutline',
]);

const utilityTools = new Set([
  'save',
  'undo',
  'redo',
  'open',
  'exportFile',
  'copy',
  'find',
  'zoom',
]);

const wrongTools = new Set([
  'cut',
  'replace',
  'clearFormat',
  'resetSlide',
  'pageMargins',
  'orientation',
  'columns',
  'arrange',
  'links',
  'comments',
  'review',
  'designIdeas',
  'presenter',
  'rehearse',
  'duplicateSlide',
  'removeBackground',
  'sortTable',
  'chartLayout',
]);

const ribbonTabs = {
  word: [
    {
      id: 'file',
      label: '文件',
      groups: [
        { label: '文件', tools: ['save', 'open', 'exportFile'] },
      ],
    },
    {
      id: 'home',
      label: '开始',
      groups: [
        { label: '剪贴板', tools: ['paste', 'cut', 'copy', 'formatPainter'] },
        { label: '字体', tools: ['fontFamily', 'fontSize', 'bold', 'italic', 'underline', 'strikethrough', 'fontColor', 'highlightColor', 'clearFormat'] },
        { label: '段落', tools: ['bullets', 'numbers', 'indent', 'lineSpacing', 'alignLeft', 'alignCenter', 'alignRight', 'spacing'] },
        { label: '样式', tools: ['title', 'heading'] },
        { label: '编辑', tools: ['find', 'replace'] },
      ],
    },
    {
      id: 'insert',
      label: '插入',
      groups: [
        { label: '表格', tools: ['table'] },
        { label: '插图', tools: ['image', 'icons', 'smartArt', 'caption', 'shapes'] },
        { label: '链接', tools: ['links'] },
      ],
    },
    {
      id: 'layout',
      label: '布局',
      groups: [
        { label: '页面设置', tools: ['pageMargins', 'orientation', 'columns', 'sectionBreak'] },
        { label: '排列', tools: ['wrap', 'arrange'] },
      ],
    },
    {
      id: 'references',
      label: '引用',
      groups: [
        { label: '目录', tools: ['toc', 'pageNumber'] },
        { label: '题注', tools: ['caption'] },
        { label: '输出检查', tools: ['tableStyle', 'summary'] },
      ],
    },
    {
      id: 'review',
      label: '审阅',
      groups: [
        { label: '批注', tools: ['comments'] },
        { label: '校对', tools: ['review'] },
      ],
    },
    {
      id: 'view',
      label: '视图',
      groups: [
        { label: '显示比例', tools: ['zoom'] },
      ],
    },
  ],
  ppt: [
    {
      id: 'file',
      label: '文件',
      groups: [
        { label: '文件', tools: ['save', 'open', 'exportFile'] },
      ],
    },
    {
      id: 'home',
      label: '开始',
      groups: [
        { label: '剪贴板', tools: ['paste', 'cut', 'copy', 'formatPainter'] },
        { label: '幻灯片', tools: ['newSlide', 'layout', 'duplicateSlide', 'resetSlide'] },
        { label: '字体', tools: ['fontFamily', 'fontSize', 'bold', 'italic', 'underline', 'emphasis', 'fontColor'] },
        { label: '段落', tools: ['bullets', 'numbers', 'align', 'alignLeft', 'alignCenter', 'alignRight'] },
        { label: '绘图', tools: ['shapes', 'arrange'] },
      ],
    },
    {
      id: 'insert',
      label: '插入',
      groups: [
        { label: '图像', tools: ['image', 'icons'] },
        { label: '插图', tools: ['shapes', 'smartArt', 'chart', 'highlight'] },
        { label: '文本', tools: ['textBox', 'source', 'speaker', 'notes'] },
      ],
    },
    {
      id: 'design',
      label: '设计',
      groups: [
        { label: '主题', tools: ['theme', 'contrast', 'colors'] },
        { label: '设计器', tools: ['designIdeas'] },
      ],
    },
    {
      id: 'transitions',
      label: '切换',
      groups: [
        { label: '切换到此幻灯片', tools: ['transition', 'morph', 'fade'] },
      ],
    },
    {
      id: 'animations',
      label: '动画',
      groups: [
        { label: '动画', tools: ['animation', 'animationPane'] },
        { label: '强调', tools: ['emphasis', 'highlight'] },
      ],
    },
    {
      id: 'slideshow',
      label: '放映',
      groups: [
        { label: '开始放映', tools: ['presenter'] },
        { label: '设置', tools: ['rehearse', 'notes'] },
      ],
    },
    {
      id: 'view',
      label: '视图',
      groups: [
        { label: '母版视图', tools: ['master'] },
        { label: '显示', tools: ['footer', 'zoom'] },
      ],
    },
  ],
};

const levels = [
  {
    id: 'word-structure',
    track: 'word',
    order: 1,
    title: '建立文档层级',
    goal: '把零散文字整理成有主标题、章节标题和关键句的报告。',
    mission:
      '像 Learn Git Branching 输入命令改变提交图一样，这里用操作按钮改变文档结构。完成后，页面会自动判断结构是否合格。',
    tools: ['title', 'heading', 'bold', 'spacing'],
    required: [
      ['title', '设置醒目的文档主标题'],
      ['heading', '补上一级章节标题'],
      ['bold', '突出一个关键判断'],
    ],
  },
  {
    id: 'word-paragraph',
    track: 'word',
    order: 2,
    title: '整理段落和列表',
    goal: '把长段说明拆成适合阅读的段落与项目符号。',
    mission:
      '学习 Word 的可读性整理：行距、项目符号、缩进缺一不可，完成后文档会更像正式说明书。',
    tools: ['spacing', 'bullets', 'indent', 'bold'],
    required: [
      ['spacing', '增大段落行距'],
      ['bullets', '把步骤改成项目符号'],
      ['indent', '调整列表缩进层级'],
    ],
  },
  {
    id: 'word-media',
    track: 'word',
    order: 3,
    title: '完成图文混排',
    goal: '插入一张示意图，并让正文围绕图片自然排版。',
    mission:
      '本关训练报告常见图文排版。你需要插入图片、添加题注，并让正文不被图片挤乱。',
    tools: ['image', 'caption', 'wrap', 'heading'],
    required: [
      ['image', '插入说明图片'],
      ['caption', '为图片添加题注'],
      ['wrap', '启用文字环绕'],
    ],
  },
  {
    id: 'word-table',
    track: 'word',
    order: 4,
    title: '制作表格结论',
    goal: '把对比信息放进表格，并写出一条可读结论。',
    mission:
      '表格不是只摆数据，还要有标题行、视觉层次和结论。本关会检查这三件事。',
    tools: ['table', 'tableStyle', 'summary', 'bold'],
    required: [
      ['table', '插入三列表格'],
      ['tableStyle', '设置表格标题行样式'],
      ['summary', '添加结论提示框'],
    ],
  },
  {
    id: 'word-toc',
    track: 'word',
    order: 5,
    title: '生成自动目录',
    goal: '用标题样式、页码和分节逻辑生成可维护的目录。',
    mission:
      '这关模拟长文档交付前的检查：标题样式、目录、页码、分节需要协同工作。',
    tools: ['heading', 'toc', 'pageNumber', 'sectionBreak'],
    required: [
      ['heading', '确保正文使用标题样式'],
      ['toc', '生成自动目录'],
      ['pageNumber', '添加页码'],
      ['sectionBreak', '设置分节边界'],
    ],
  },
  {
    id: 'ppt-cover',
    track: 'ppt',
    order: 1,
    title: '搭建标题页',
    goal: '用清晰版式和强对比做出第一张可演示幻灯片。',
    mission:
      'PPT 学习从舞台感开始。选择版式、增强标题对比，并加一条演讲备注。',
    tools: ['layout', 'contrast', 'speaker', 'colors'],
    required: [
      ['layout', '切换为标题页版式'],
      ['contrast', '强化标题对比'],
      ['speaker', '写入演讲备注'],
    ],
  },
  {
    id: 'ppt-logic',
    track: 'ppt',
    order: 2,
    title: '组织逻辑页',
    goal: '把观点拆成三条要点，并用对齐和强调建立阅读顺序。',
    mission:
      '这一关关注“观众一眼能看懂”。项目符号、左对齐和重点强调要同时出现。',
    tools: ['bullets', 'align', 'emphasis', 'layout'],
    required: [
      ['bullets', '使用三条项目符号'],
      ['align', '统一文本对齐方式'],
      ['emphasis', '突出核心观点'],
    ],
  },
  {
    id: 'ppt-data',
    track: 'ppt',
    order: 3,
    title: '制作数据页',
    goal: '用柱状图表达趋势，并标出最重要的数据。',
    mission:
      '数据页要有图表、重点和来源。本关会让你看到三个元素叠加后的演示效果。',
    tools: ['chart', 'highlight', 'source', 'contrast'],
    required: [
      ['chart', '插入柱状图'],
      ['highlight', '高亮关键数据'],
      ['source', '标注数据来源'],
    ],
  },
  {
    id: 'ppt-delivery',
    track: 'ppt',
    order: 4,
    title: '控制演示节奏',
    goal: '用转场、动画和讲稿控制每页信息出现的节奏。',
    mission:
      '这里不追求炫技，只训练“什么时候出现什么信息”。完成三项后即可进入下一关。',
    tools: ['transition', 'animation', 'notes', 'align'],
    required: [
      ['transition', '添加克制转场'],
      ['animation', '为图表添加进入动画'],
      ['notes', '补充讲稿提示'],
    ],
  },
  {
    id: 'ppt-master',
    track: 'ppt',
    order: 5,
    title: '统一整套母版',
    goal: '通过母版、页脚和主题色让整套幻灯片保持一致。',
    mission:
      '最后一关模拟交付前的统一检查：母版、页脚、主题色会决定整套 PPT 是否稳定。',
    tools: ['master', 'footer', 'colors', 'layout'],
    required: [
      ['master', '启用统一母版'],
      ['footer', '添加固定页脚'],
      ['colors', '应用主题色'],
    ],
  },
];

const state = {
  track: 'word',
  levelId: levels[0].id,
  ribbonTab: 'home',
  openMenuTool: null,
  menuAnchor: { x: 18, y: 142 },
  qatMenuVisible: false,
  qatAnchor: { x: 74, y: 34 },
  ribbonDisplayMenuVisible: false,
  ribbonDisplayAnchor: { x: 520, y: 34 },
  ribbonDisplayMode: 'commands',
  ribbonPeekOpen: false,
  qatTools: ['save', 'undo', 'redo'],
  qatBelowRibbon: false,
  commandSearchVisible: false,
  commandSearchQuery: '',
  commandSearchIndex: 0,
  commandSearchQueryRecorded: false,
  backstagePage: 'info',
  ribbonDialog: null,
  ribbonCollapsed: false,
  miniToolbarVisible: false,
  miniToolbarPoint: { x: 0, y: 0 },
  contextMenuVisible: false,
  contextMenuPoint: { x: 0, y: 0 },
  previewToolId: null,
  previewLabel: '',
  previewKind: '',
  screenTip: { visible: false, toolId: null, x: 0, y: 0 },
  keyTipsVisible: false,
  keyTipBuffer: '',
  keyTipScope: 'tabs',
  inlineGalleryPages: {},
  optionKindRegistry: {},
  optionKindSerial: 0,
  sidebarCollapsed: false,
  workspaceFullscreen: false,
  missionWindowVisible: false,
  missionWindowPoint: { x: 72, y: 96 },
  missionWindowDrag: null,
  operationHintVisible: false,
  completed: new Set(),
  sessions: {},
  history: [],
  timerId: null,
};

const dom = {};

document.addEventListener('DOMContentLoaded', () => {
  bindDom();
  restoreProgress();
  bindEvents();
  render();
});

function bindDom() {
  dom.app = document.querySelector('#app');
  dom.sidebar = document.querySelector('.sidebar');
  dom.inspector = document.querySelector('.inspector');
  dom.levelList = document.querySelector('#levelList');
  dom.progressText = document.querySelector('#progressText');
  dom.progressFill = document.querySelector('#progressFill');
  dom.trackLabel = document.querySelector('#trackLabel');
  dom.levelTitle = document.querySelector('#levelTitle');
  dom.toolbar = document.querySelector('#toolbar');
  dom.workspace = document.querySelector('#workspace');
  dom.commandForm = document.querySelector('#commandForm');
  dom.commandInput = document.querySelector('#commandInput');
  dom.historyLog = document.querySelector('#historyLog');
  dom.sidebarToggle = document.querySelector('#sidebarToggle');
  dom.missionWindowToggle = document.querySelector('#missionWindowToggle');
  dom.operationHintToggle = document.querySelector('#operationHintToggle');
  dom.workspaceFullscreen = document.querySelector('#workspaceFullscreen');
  dom.floatingMission = document.querySelector('#floatingMission');
  dom.resetLevel = document.querySelector('#resetLevel');
  dom.nextLevel = document.querySelector('#nextLevel');
  dom.missionTitle = document.querySelector('#missionTitle');
  dom.missionDesc = document.querySelector('#missionDesc');
  dom.missionHint = document.querySelector('#missionHint');
  dom.checkCount = document.querySelector('#checkCount');
  dom.checkList = document.querySelector('#checkList');
  dom.statusPill = document.querySelector('#statusPill');
  dom.scoreStrip = document.querySelector('#scoreStrip');
  dom.challengeToggle = document.querySelector('#challengeToggle');
  dom.challengeStatus = document.querySelector('#challengeStatus');
  dom.feedbackText = document.querySelector('#feedbackText');
  dom.trackTabs = [...document.querySelectorAll('.track-tab')];
}

function bindEvents() {
  dom.trackTabs.forEach((button) => {
    button.addEventListener('click', () => selectTrack(button.dataset.track));
  });

  dom.sidebarToggle.addEventListener('click', () => {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    addHistory(state.sidebarCollapsed ? '界面：收起侧边栏' : '界面：展开侧边栏');
    persistProgress();
    render();
  });

  dom.workspaceFullscreen.addEventListener('click', () => {
    state.workspaceFullscreen = true;
    state.sidebarCollapsed = true;
    state.openMenuTool = null;
    state.qatMenuVisible = false;
    state.ribbonDisplayMenuVisible = false;
    addHistory('界面：编辑区全屏');
    persistProgress();
    render();
  });

  dom.missionWindowToggle.addEventListener('click', () => {
    state.missionWindowVisible = !state.missionWindowVisible;
    addHistory(state.missionWindowVisible ? '界面：打开任务浮窗' : '界面：关闭任务浮窗');
    persistProgress();
    render();
  });

  dom.operationHintToggle.addEventListener('click', () => {
    state.operationHintVisible = !state.operationHintVisible;
    if (state.operationHintVisible) focusNextRequiredTool();
    addHistory(state.operationHintVisible ? '提示：高亮下一步操作' : '提示：关闭操作高亮');
    persistProgress();
    render();
  });

  dom.floatingMission.addEventListener('click', (event) => {
    const closeButton = event.target.closest('[data-floating-mission-close]');
    if (!closeButton) return;
    state.missionWindowVisible = false;
    state.missionWindowDrag = null;
    addHistory('界面：关闭任务浮窗');
    persistProgress();
    render();
  });

  dom.floatingMission.addEventListener('pointerdown', (event) => {
    if (event.target.closest('[data-floating-mission-close]')) return;
    const handle = event.target.closest('[data-floating-mission-handle]');
    if (!handle) return;
    event.preventDefault();
    const rect = dom.floatingMission.getBoundingClientRect();
    state.missionWindowDrag = {
      pointerId: event.pointerId,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    };
    dom.floatingMission.setPointerCapture(event.pointerId);
  });

  dom.floatingMission.addEventListener('pointermove', (event) => {
    const drag = state.missionWindowDrag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    event.preventDefault();
    const point = clampMissionWindowPoint(event.clientX - drag.offsetX, event.clientY - drag.offsetY);
    state.missionWindowPoint = point;
    dom.floatingMission.style.left = `${point.x}px`;
    dom.floatingMission.style.top = `${point.y}px`;
  });

  dom.floatingMission.addEventListener('pointerup', (event) => {
    const drag = state.missionWindowDrag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    state.missionWindowDrag = null;
    persistProgress();
  });

  dom.floatingMission.addEventListener('pointercancel', () => {
    state.missionWindowDrag = null;
  });

  dom.levelList.addEventListener('click', (event) => {
    const button = event.target.closest('.level-button');
    if (!button) return;
    selectLevel(button.dataset.levelId);
  });

  dom.toolbar.addEventListener('click', (event) => {
    const searchButton = event.target.closest('[data-search-toggle]');
    if (searchButton) {
      state.commandSearchVisible = !state.commandSearchVisible;
      state.openMenuTool = null;
      state.qatMenuVisible = false;
      state.ribbonDisplayMenuVisible = false;
      state.commandSearchIndex = 0;
      state.commandSearchQueryRecorded = false;
      if (!state.commandSearchVisible) state.commandSearchQuery = '';
      clearMenuPreview();
      if (state.commandSearchVisible) {
        setRibbonDisplayMode('commands');
        recordExploration('panel', '命令搜索');
      }
      persistProgress();
      render();
      if (state.commandSearchVisible) focusCommandSearchInput();
      return;
    }

    const collapseButton = event.target.closest('[data-ribbon-collapse]');
    if (collapseButton) {
      const nextCollapsed = !state.ribbonCollapsed;
      setRibbonDisplayMode(nextCollapsed ? 'tabs' : 'commands');
      state.openMenuTool = null;
      state.qatMenuVisible = false;
      state.ribbonDisplayMenuVisible = false;
      clearMenuPreview();
      hideScreenTip();
      persistProgress();
      render();
      return;
    }

    const displayToggle = event.target.closest('[data-ribbon-display-toggle]');
    if (displayToggle) {
      state.ribbonDisplayMenuVisible = !state.ribbonDisplayMenuVisible;
      state.openMenuTool = null;
      state.qatMenuVisible = false;
      clearMenuPreview();
      hideScreenTip();
      if (state.ribbonDisplayMenuVisible) {
        state.ribbonDisplayAnchor = menuAnchorFromElement(displayToggle, 360);
        recordExploration('menu', '功能区显示选项');
      }
      persistProgress();
      render();
      return;
    }

    const displayOption = event.target.closest('[data-ribbon-display-option]');
    if (displayOption) {
      setRibbonDisplayMode(displayOption.dataset.ribbonDisplayOption);
      state.ribbonDisplayMenuVisible = false;
      recordMenuOptionChoice(menuKindFromElement(displayOption), displayOption.dataset.menuLabel);
      addHistory(`功能区显示：${displayOption.dataset.menuLabel}`);
      persistProgress();
      render();
      return;
    }

    const qatToggle = event.target.closest('[data-qat-toggle]');
    if (qatToggle) {
      state.qatMenuVisible = !state.qatMenuVisible;
      state.openMenuTool = null;
      state.ribbonDisplayMenuVisible = false;
      clearMenuPreview();
      hideScreenTip();
      if (state.qatMenuVisible) {
        state.qatAnchor = menuAnchorFromElement(qatToggle);
        recordExploration('menu', '快速访问工具栏');
      }
      persistProgress();
      render();
      return;
    }

    const qatOption = event.target.closest('[data-qat-option]');
    if (qatOption) {
      clearMenuPreview();
      hideScreenTip();
      recordMenuOptionChoice(menuKindFromElement(qatOption), qatOption.dataset.menuLabel);
      state.qatMenuVisible = false;
      handleQatMenuAction(qatOption);
      return;
    }

    const menuButton = event.target.closest('[data-menu-tool]');
    if (menuButton) {
      const toolId = menuButton.dataset.menuTool;
      state.openMenuTool = state.openMenuTool === toolId ? null : toolId;
      state.qatMenuVisible = false;
      state.ribbonDisplayMenuVisible = false;
      clearMenuPreview();
      hideScreenTip();
      if (state.openMenuTool) {
        state.menuAnchor = menuAnchorFromElement(
          menuButton.closest('.tool-button, .combo-box, .font-color-split, .ribbon-paragraph-grid button') || menuButton,
          menuWidthForTool(toolId),
        );
      }
      if (state.openMenuTool) recordExploration('menu', tools[toolId].label);
      persistProgress();
      render();
      return;
    }

    const tab = event.target.closest('.ribbon-tab-button');
    if (tab) {
      const tabsMode = state.ribbonDisplayMode === 'tabs';
      state.ribbonTab = tab.dataset.ribbonTab;
      if (state.ribbonTab === 'file') state.backstagePage = state.backstagePage || 'info';
      state.openMenuTool = null;
      state.qatMenuVisible = false;
      state.ribbonDisplayMenuVisible = false;
      state.commandSearchVisible = false;
      state.commandSearchQuery = '';
      state.commandSearchIndex = 0;
      state.commandSearchQueryRecorded = false;
      clearMenuPreview();
      hideScreenTip();
      if (state.ribbonTab === 'file') {
        state.ribbonPeekOpen = false;
        recordExploration('panel', '文件后台页');
      } else if (tabsMode) {
        state.ribbonPeekOpen = true;
        recordExploration('panel', '临时展开功能区');
      } else {
        state.ribbonPeekOpen = false;
        if (tab.dataset.ribbonContext) {
          recordExploration('panel', challengeJudgmentHidden(currentLevel()) ? '上下文工具' : `${tab.title || tab.textContent.trim()}上下文标签`);
        }
      }
      persistProgress();
      render();
      return;
    }

    const ribbonPin = event.target.closest('[data-ribbon-pin]');
    if (ribbonPin) {
      setRibbonDisplayMode(state.ribbonDisplayMode === 'commands' ? 'tabs' : 'commands');
      state.openMenuTool = null;
      state.qatMenuVisible = false;
      state.ribbonDisplayMenuVisible = false;
      clearMenuPreview();
      hideScreenTip();
      recordExploration('panel', state.ribbonDisplayMode === 'commands' ? '固定功能区' : '只显示标签');
      persistProgress();
      render();
      return;
    }

    const launcher = event.target.closest('[data-group-launcher]');
    if (launcher) {
      recordExploration('dialog', `${launcher.dataset.groupLabel}启动器`);
      state.qatMenuVisible = false;
      state.ribbonDisplayMenuVisible = false;
      hideScreenTip();
      closeRibbonPeekAfterCommand();
      openRibbonDialog(launcher.dataset.groupLabel, launcher.dataset.toolId);
      return;
    }

    const menuOption = event.target.closest('[data-menu-option]');
    if (menuOption) {
      clearMenuPreview();
      hideScreenTip();
      state.qatMenuVisible = false;
      state.ribbonDisplayMenuVisible = false;
      recordMenuOptionChoice(menuKindFromElement(menuOption), menuOption.dataset.menuLabel);
      closeRibbonPeekAfterCommand();
      toggleAction(menuOption.dataset.toolId);
      return;
    }

    const galleryScroll = event.target.closest('[data-gallery-scroll]');
    if (galleryScroll) {
      clearMenuPreview();
      hideScreenTip();
      state.qatMenuVisible = false;
      state.ribbonDisplayMenuVisible = false;
      scrollInlineGallery(galleryScroll.dataset.galleryGroup, galleryScroll.dataset.galleryScroll);
      return;
    }

    const galleryOption = event.target.closest('[data-gallery-option]');
    if (galleryOption) {
      clearMenuPreview();
      hideScreenTip();
      state.qatMenuVisible = false;
      state.ribbonDisplayMenuVisible = false;
      recordMenuOptionChoice(galleryKindFromElement(galleryOption), galleryOption.dataset.galleryLabel);
      closeRibbonPeekAfterCommand();
      toggleAction(galleryOption.dataset.toolId);
      return;
    }

    const button = event.target.closest('[data-tool-id]');
    if (!button) return;
    clearMenuPreview();
    hideScreenTip();
    state.qatMenuVisible = false;
    state.ribbonDisplayMenuVisible = false;
    if (menuRibbonTools.has(button.dataset.toolId)) state.menuAnchor = menuAnchorFromElement(button, menuWidthForTool(button.dataset.toolId));
    if (button.closest('.command-search-panel')) {
      recordCommandSearchSelection(button.dataset.toolId);
      state.commandSearchVisible = false;
      state.commandSearchQuery = '';
      state.commandSearchIndex = 0;
      state.commandSearchQueryRecorded = false;
    }
    if (button.closest('.ribbon-content')) closeRibbonPeekAfterCommand();
    toggleAction(button.dataset.toolId);
  });

  dom.toolbar.addEventListener('dblclick', (event) => {
    const tab = event.target.closest('.ribbon-tab-button');
    if (!tab || tab.dataset.ribbonTab === 'file') return;
    event.preventDefault();
    setRibbonDisplayMode(state.ribbonDisplayMode === 'commands' ? 'tabs' : 'commands');
    state.ribbonTab = tab.dataset.ribbonTab;
    state.openMenuTool = null;
    state.qatMenuVisible = false;
    state.ribbonDisplayMenuVisible = false;
    clearMenuPreview();
    hideScreenTip();
    recordExploration('panel', state.ribbonDisplayMode === 'commands' ? '双击固定功能区' : '双击折叠功能区');
    persistProgress();
    render();
  });

  dom.toolbar.addEventListener('input', (event) => {
    const input = event.target.closest('[data-command-search-input]');
    if (!input) return;

    const cursor = input.selectionStart ?? input.value.length;
    state.commandSearchQuery = input.value;
    state.commandSearchIndex = 0;
    recordCommandSearchQuery(input.value);
    persistProgress();
    renderToolbar(currentLevel(), activeActions(currentLevel()));
    focusCommandSearchInput(cursor);
  });

  dom.toolbar.addEventListener('keydown', (event) => {
    const input = event.target.closest('[data-command-search-input]');
    if (!input) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      state.commandSearchVisible = false;
      state.commandSearchQuery = '';
      state.commandSearchIndex = 0;
      state.commandSearchQueryRecorded = false;
      persistProgress();
      render();
      return;
    }

    const resultCount = commandSearchFlatResults(currentLevel()).length;
    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && resultCount) {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      state.commandSearchIndex = (state.commandSearchIndex + direction + resultCount) % resultCount;
      renderToolbar(currentLevel(), activeActions(currentLevel()));
      focusCommandSearchInput(input.selectionStart ?? input.value.length);
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      const selected = commandSearchFlatResults(currentLevel())[state.commandSearchIndex] || commandSearchFlatResults(currentLevel())[0];
      if (!selected) return;
      recordCommandSearchSelection(selected.toolId);
      state.commandSearchVisible = false;
      state.commandSearchQuery = '';
      state.commandSearchIndex = 0;
      state.commandSearchQueryRecorded = false;
      toggleAction(selected.toolId);
    }
  });

  dom.toolbar.addEventListener('mouseover', (event) => {
    const option = event.target.closest('[data-menu-option]');
    if (option && dom.toolbar.contains(option)) {
      hideScreenTip(true);
      previewMenuOption(option);
      return;
    }

    const qatOption = event.target.closest('[data-qat-option]');
    if (qatOption && dom.toolbar.contains(qatOption)) {
      hideScreenTip(true);
      previewMenuOption(qatOption);
      return;
    }

    const displayOption = event.target.closest('[data-ribbon-display-option]');
    if (displayOption && dom.toolbar.contains(displayOption)) {
      hideScreenTip(true);
      previewMenuOption(displayOption);
      return;
    }

    const galleryOption = event.target.closest('[data-gallery-option]');
    if (galleryOption && dom.toolbar.contains(galleryOption)) {
      hideScreenTip(true);
      previewGalleryOption(galleryOption);
      return;
    }

    const command = event.target.closest('[data-tool-id]');
    if (!command || !dom.toolbar.contains(command) || command.closest('.ribbon-menu-popover')) return;
    showScreenTip(command);
  });

  dom.toolbar.addEventListener('mouseout', (event) => {
    const menu = event.target.closest('.ribbon-menu-popover');
    if (menu) {
      if (event.relatedTarget && menu.contains(event.relatedTarget)) return;
      clearMenuPreview(true);
      return;
    }

    const gallery = event.target.closest('.ribbon-inline-gallery');
    if (gallery) {
      if (event.relatedTarget && gallery.contains(event.relatedTarget)) return;
      clearMenuPreview(true);
      return;
    }

    const qatMenu = event.target.closest('.qat-menu-popover');
    if (qatMenu) {
      if (event.relatedTarget && qatMenu.contains(event.relatedTarget)) return;
      clearMenuPreview(true);
      return;
    }

    const displayMenu = event.target.closest('.ribbon-display-popover');
    if (displayMenu) {
      if (event.relatedTarget && displayMenu.contains(event.relatedTarget)) return;
      clearMenuPreview(true);
      return;
    }

    const command = event.target.closest('[data-tool-id]');
    if (!command) return;
    if (event.relatedTarget && command.contains(event.relatedTarget)) return;
    hideScreenTip(true);
  });

  dom.workspace.addEventListener('click', (event) => {
    const fullscreenClose = event.target.closest('[data-workspace-fullscreen-close]');
    if (fullscreenClose) {
      state.workspaceFullscreen = false;
      addHistory('界面：退出编辑区全屏');
      persistProgress();
      render();
      return;
    }

    const dialogClose = event.target.closest('[data-dialog-close]');
    if (dialogClose) {
      state.ribbonDialog = null;
      persistProgress();
      render();
      return;
    }

    const dialogTab = event.target.closest('[data-dialog-tab]');
    if (dialogTab) {
      if (!state.ribbonDialog) return;
      state.ribbonDialog.activeTab = dialogTab.dataset.dialogTab;
      recordExploration('dialog', `${state.ribbonDialog.groupLabel}：${dialogTab.dataset.dialogTab}`);
      persistProgress();
      render();
      return;
    }

    const dialogOption = event.target.closest('[data-dialog-option]');
    if (dialogOption) {
      recordDialogOptionChoice(dialogKindFromElement(dialogOption), dialogOption.dataset.dialogLabel);
      state.ribbonDialog = null;
      toggleAction(dialogOption.dataset.toolId);
      return;
    }

    const backstageClose = event.target.closest('[data-backstage-close]');
    if (backstageClose) {
      chooseRibbonTabForLevel(currentLevel());
      state.openMenuTool = null;
      state.qatMenuVisible = false;
      state.commandSearchVisible = false;
      state.commandSearchQuery = '';
      state.commandSearchIndex = 0;
      state.commandSearchQueryRecorded = false;
      clearMenuPreview();
      hideScreenTip();
      persistProgress();
      render();
      return;
    }

    const backstagePage = event.target.closest('[data-backstage-page]');
    if (backstagePage) {
      state.backstagePage = backstagePage.dataset.backstagePage;
      state.contextMenuVisible = false;
      state.miniToolbarVisible = false;
      clearMenuPreview();
      hideScreenTip();
      recordExploration('panel', `后台页：${backstagePage.textContent.trim()}`);
      persistProgress();
      render();
      return;
    }

    const contextCommand = event.target.closest('.context-menu-command');
    if (contextCommand) {
      toggleAction(contextCommand.dataset.toolId);
      state.contextMenuVisible = false;
      return;
    }

    const miniButton = event.target.closest('.mini-tool');
    if (miniButton) {
      toggleAction(miniButton.dataset.toolId);
      state.miniToolbarVisible = true;
      state.contextMenuVisible = false;
      return;
    }

    const editTarget = event.target.closest('[data-edit-target]');
    if (editTarget) {
      selectEditTarget(editTarget.dataset.editTarget, event);
      return;
    }

    const workspaceCommand = event.target.closest('[data-tool-id]');
    if (workspaceCommand) {
      toggleAction(workspaceCommand.dataset.toolId);
      state.contextMenuVisible = false;
      state.miniToolbarVisible = false;
      return;
    }

    if (event.target.closest('.mini-toolbar, .office-task-pane')) return;

    const target = event.target.closest('.doc-page, .slide-canvas');
    if (!target) {
      state.miniToolbarVisible = false;
      state.contextMenuVisible = false;
      render();
      return;
    }

    const rect = dom.workspace.getBoundingClientRect();
    state.miniToolbarVisible = true;
    state.miniToolbarPoint = {
      x: Math.max(12, event.clientX - rect.left - 110),
      y: Math.max(12, event.clientY - rect.top - 70),
    };
    state.contextMenuVisible = false;
    render();
  });

  dom.workspace.addEventListener('mouseover', (event) => {
    const command = event.target.closest('[data-tool-id]');
    if (!command || !dom.workspace.contains(command)) return;
    if (!command.closest('.context-menu-command, .mini-tool, .office-task-pane, .office-status-bar')) return;
    showScreenTip(command, dom.workspace);
  });

  dom.workspace.addEventListener('mouseout', (event) => {
    const command = event.target.closest('[data-tool-id]');
    if (!command) return;
    if (event.relatedTarget && command.contains(event.relatedTarget)) return;
    hideScreenTip(true);
  });

  dom.workspace.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const editTarget = event.target.closest('[data-edit-target]');
    if (!editTarget) return;
    event.preventDefault();
    const rect = editTarget.getBoundingClientRect();
    selectEditTarget(editTarget.dataset.editTarget, {
      clientX: rect.left + rect.width / 2,
      clientY: rect.top,
    });
  });

  dom.workspace.addEventListener('contextmenu', (event) => {
    const target = event.target.closest('.doc-page, .slide-canvas, .office-task-pane, .slide-thumbnail');
    if (!target) return;
    event.preventDefault();
    const rect = dom.workspace.getBoundingClientRect();
    state.contextMenuVisible = true;
    state.miniToolbarVisible = false;
    state.contextMenuPoint = {
      x: Math.max(12, event.clientX - rect.left),
      y: Math.max(12, event.clientY - rect.top),
    };
    render();
  });

  dom.commandForm.addEventListener('submit', (event) => {
    event.preventDefault();
    runCommand(dom.commandInput.value);
    dom.commandInput.value = '';
  });

  dom.resetLevel.addEventListener('click', resetCurrentLevel);
  dom.nextLevel.addEventListener('click', goNextLevel);
  dom.challengeToggle.addEventListener('click', toggleChallengeMode);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !event.target.closest?.('[data-command-search-input]')) {
      const hadFloatingChrome =
        state.ribbonPeekOpen ||
        state.openMenuTool ||
        state.qatMenuVisible ||
        state.ribbonDisplayMenuVisible ||
        state.commandSearchVisible ||
        state.keyTipsVisible ||
        state.ribbonDialog;
      if (hadFloatingChrome) {
        state.ribbonPeekOpen = false;
        state.openMenuTool = null;
        state.qatMenuVisible = false;
        state.ribbonDisplayMenuVisible = false;
        state.commandSearchVisible = false;
        state.commandSearchQuery = '';
        state.commandSearchIndex = 0;
        state.commandSearchQueryRecorded = false;
        state.keyTipsVisible = false;
        state.keyTipBuffer = '';
        state.ribbonDialog = null;
        clearMenuPreview();
        hideScreenTip();
        persistProgress();
        render();
        return;
      }

      if (state.workspaceFullscreen) {
        state.workspaceFullscreen = false;
        addHistory('界面：退出编辑区全屏');
        persistProgress();
        render();
        return;
      }
    }

    if (event.altKey && event.key.toLowerCase() === 'q') {
      event.preventDefault();
      closeKeyTips();
      state.commandSearchVisible = !state.commandSearchVisible;
      if (!state.commandSearchVisible) state.commandSearchQuery = '';
      state.commandSearchIndex = 0;
      state.commandSearchQueryRecorded = false;
      if (state.commandSearchVisible) {
        setRibbonDisplayMode('commands');
        recordExploration('panel', '命令搜索');
      }
      state.openMenuTool = null;
      persistProgress();
      render();
      if (state.commandSearchVisible) focusCommandSearchInput();
      return;
    }

    if (event.key === 'F1' && event.ctrlKey) {
      event.preventDefault();
      setRibbonDisplayMode(state.ribbonDisplayMode === 'commands' ? 'tabs' : 'commands');
      state.openMenuTool = null;
      state.qatMenuVisible = false;
      state.ribbonDisplayMenuVisible = false;
      persistProgress();
      render();
      return;
    }

    if (state.keyTipsVisible && event.key !== 'Alt') {
      if (handleKeyTipInput(event)) {
        event.preventDefault();
        return;
      }
    }

    if (event.key !== 'Alt' || event.repeat) return;
    event.preventDefault();
    if (state.keyTipsVisible) {
      closeKeyTips();
    } else {
      state.keyTipsVisible = true;
      state.keyTipBuffer = '';
      state.keyTipScope = 'tabs';
    }
    render();
  });

  document.addEventListener('keyup', (event) => {
    if (event.key !== 'Alt') return;
    event.preventDefault();
  });

  document.addEventListener('click', (event) => {
    if (!state.ribbonPeekOpen) return;
    if (dom.toolbar.contains(event.target)) return;
    closeRibbonPeekAfterCommand();
    persistProgress();
    render();
  });
}

function menuAnchorFromElement(element, menuWidth = 440) {
  const toolbarRect = dom.toolbar.getBoundingClientRect();
  const rect = element.getBoundingClientRect();
  const maxX = Math.max(8, Math.round(toolbarRect.width - menuWidth - 12));
  const x = Math.min(maxX, Math.max(8, Math.round(rect.left - toolbarRect.left)));
  const y = Math.max(52, Math.round(rect.bottom - toolbarRect.top + 4));
  return { x, y };
}

function previewMenuOption(option) {
  const toolId = option.dataset.toolId;
  const label = option.dataset.menuLabel || tools[toolId]?.label || '';
  const kind = menuKindFromElement(option);
  if (state.previewToolId === toolId && state.previewLabel === label && state.previewKind === kind) return;

  state.previewToolId = toolId;
  state.previewLabel = label;
  state.previewKind = kind;
  const level = currentLevel();
  const active = activeActions(level);
  renderWorkspace(level, active);
  renderInspector(level, active);
}

function previewGalleryOption(option) {
  const toolId = option.dataset.toolId;
  const label = option.dataset.galleryLabel || tools[toolId]?.label || '';
  const kind = galleryKindFromElement(option);
  if (state.previewToolId === toolId && state.previewLabel === label && state.previewKind === kind) return;

  state.previewToolId = toolId;
  state.previewLabel = label;
  state.previewKind = kind;
  const level = currentLevel();
  const active = activeActions(level);
  renderWorkspace(level, active);
  renderInspector(level, active);
}

function clearMenuPreview(refresh = false) {
  if (!state.previewToolId) return;
  state.previewToolId = null;
  state.previewLabel = '';
  state.previewKind = '';
  if (!refresh) return;

  const level = currentLevel();
  const active = activeActions(level);
  renderWorkspace(level, active);
  renderInspector(level, active);
}

function resetOptionKindRegistry() {
  state.optionKindRegistry = {};
  state.optionKindSerial = 0;
}

function registerOptionKind(scope, toolId, label, kind) {
  state.optionKindSerial += 1;
  const key = `${scope}-${state.optionKindSerial.toString(36)}`;
  state.optionKindRegistry[key] = kind || 'ambiguous';
  return key;
}

function optionKindAttrs(scope, toolId, label, kind, challengeHidden, kindName = 'menu') {
  const resolvedKind = kind || 'ambiguous';
  const key = registerOptionKind(scope, toolId, label, resolvedKind);
  return `data-option-kind-key="${key}" data-${kindName}-kind="${challengeHidden ? 'unknown' : resolvedKind}"`;
}

function registeredOptionKind(element) {
  return state.optionKindRegistry[element.dataset.optionKindKey] || '';
}

function menuKindFromElement(element) {
  const publicKind = element.dataset.menuKind;
  if (publicKind && publicKind !== 'unknown') return publicKind;
  const toolId = element.dataset.toolId;
  const label = element.dataset.menuLabel || element.dataset.menuOption || '';
  return registeredOptionKind(element) || menuOptionKind(toolId, { label });
}

function galleryKindFromElement(element) {
  const publicKind = element.dataset.galleryKind;
  if (publicKind && publicKind !== 'unknown') return publicKind;
  const toolId = element.dataset.toolId;
  return registeredOptionKind(element) || classifyAction(currentLevel(), toolId);
}

function dialogKindFromElement(element) {
  const publicKind = element.dataset.dialogKind;
  if (publicKind && publicKind !== 'unknown') return publicKind;
  const toolId = element.dataset.toolId;
  return registeredOptionKind(element) || classifyAction(currentLevel(), toolId);
}

function showScreenTip(element, container = dom.toolbar) {
  const toolId = element.dataset.toolId;
  if (!toolId || !tools[toolId]) return;
  if (state.screenTip.visible && state.screenTip.toolId === toolId) return;

  const toolbarRect = container.getBoundingClientRect();
  const rect = element.getBoundingClientRect();
  state.screenTip = {
    visible: true,
    toolId,
    scope: container === dom.workspace ? 'workspace' : 'toolbar',
    x: Math.min(Math.max(8, Math.round(rect.left - toolbarRect.left)), Math.max(8, Math.round(toolbarRect.width - 340))),
    y: Math.max(48, Math.round(rect.bottom - toolbarRect.top + 8)),
  };
  recordScreenTipView(toolId);
  const level = currentLevel();
  const active = activeActions(level);
  if (container === dom.workspace) {
    renderWorkspace(level, active);
    renderInspector(level, active);
  } else {
    renderToolbar(level, active);
  }
}

function hideScreenTip(refresh = false) {
  if (!state.screenTip.visible) return;
  const scope = state.screenTip.scope || 'toolbar';
  state.screenTip = { visible: false, toolId: null, x: 0, y: 0, scope: 'toolbar' };
  if (!refresh) return;

  const level = currentLevel();
  const active = activeActions(level);
  if (scope === 'workspace') {
    renderWorkspace(level, active);
    renderInspector(level, active);
  } else {
    renderToolbar(level, active);
  }
}

function recordScreenTipView(toolId) {
  const session = levelSession(currentLevel());
  session.screenTips = Number.isFinite(session.screenTips) ? session.screenTips : 0;
  session.lastScreenTipTool = session.lastScreenTipTool || '';
  if (session.lastScreenTipTool === toolId) return;

  session.screenTips += 1;
  session.lastScreenTipTool = toolId;
  if (session.challenge.enabled && !session.challenge.failed) {
    session.score = Math.max(0, session.score - 1);
    session.expertPenalty += 1;
  }
}

function openRibbonDialog(groupLabel, toolId) {
  clearMenuPreview();
  state.openMenuTool = null;
  state.qatMenuVisible = false;
  state.commandSearchVisible = false;
  state.commandSearchQuery = '';
  state.commandSearchIndex = 0;
  state.commandSearchQueryRecorded = false;
  state.ribbonDialog = { groupLabel, toolId, activeTab: '' };
  persistProgress();
  render();
}

function restoreProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    state.track = saved.track || state.track;
    state.levelId = saved.levelId || state.levelId;
    state.ribbonTab = saved.ribbonTab || state.ribbonTab;
    state.commandSearchVisible = Boolean(saved.commandSearchVisible);
    state.commandSearchQuery = saved.commandSearchQuery || '';
    state.backstagePage = saved.backstagePage || state.backstagePage;
    state.ribbonDisplayMode = ['hidden', 'tabs', 'commands'].includes(saved.ribbonDisplayMode)
      ? saved.ribbonDisplayMode
      : saved.ribbonCollapsed
      ? 'tabs'
      : 'commands';
    state.ribbonCollapsed = state.ribbonDisplayMode !== 'commands';
    if (state.ribbonDisplayMode === 'hidden') {
      state.commandSearchVisible = false;
      state.commandSearchQuery = '';
    }
    state.qatTools = sanitizeQatTools(saved.qatTools);
    state.qatBelowRibbon = Boolean(saved.qatBelowRibbon);
    state.sidebarCollapsed = Boolean(saved.sidebarCollapsed);
    state.missionWindowVisible = Boolean(saved.missionWindowVisible);
    state.missionWindowPoint = sanitizeMissionWindowPoint(saved.missionWindowPoint);
    state.operationHintVisible = Boolean(saved.operationHintVisible);
    state.completed = new Set(saved.completed || []);
    state.sessions = saved.sessions || {};
  } catch {
    state.completed = new Set();
    state.sessions = {};
  }

  if (!levels.some((level) => level.id === state.levelId)) {
    state.levelId = firstLevelInTrack(state.track).id;
  }

  ensureRibbonTab(currentLevel());
  updateTimer();
}

function persistProgress() {
  const payload = {
    track: state.track,
    levelId: state.levelId,
    ribbonTab: state.ribbonTab,
    commandSearchVisible: state.commandSearchVisible,
    commandSearchQuery: state.commandSearchQuery,
    backstagePage: state.backstagePage,
    ribbonDisplayMode: state.ribbonDisplayMode,
    ribbonCollapsed: state.ribbonCollapsed,
    qatTools: state.qatTools,
    qatBelowRibbon: state.qatBelowRibbon,
    sidebarCollapsed: state.sidebarCollapsed,
    missionWindowVisible: state.missionWindowVisible,
    missionWindowPoint: state.missionWindowPoint,
    operationHintVisible: state.operationHintVisible,
    completed: [...state.completed],
    sessions: state.sessions,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function sanitizeMissionWindowPoint(point) {
  if (!point || typeof point !== 'object') return { x: 72, y: 96 };
  return clampMissionWindowPoint(Number(point.x), Number(point.y));
}

function clampMissionWindowPoint(x, y) {
  const width = Math.min(380, Math.max(300, window.innerWidth - 24));
  const height = Math.min(520, Math.max(260, window.innerHeight - 24));
  const maxX = Math.max(12, window.innerWidth - width - 12);
  const maxY = Math.max(12, window.innerHeight - height - 12);
  return {
    x: Math.min(maxX, Math.max(12, Number.isFinite(x) ? x : 72)),
    y: Math.min(maxY, Math.max(12, Number.isFinite(y) ? y : 96)),
  };
}

function sanitizeQatTools(source) {
  const defaults = ['save', 'undo', 'redo'];
  const candidates = Array.isArray(source) ? source : defaults;
  const clean = candidates.filter((toolId, index) => tools[toolId] && candidates.indexOf(toolId) === index).slice(0, 6);
  return clean.length ? clean : defaults;
}

function sanitizeTargetFormats(source) {
  if (!source || typeof source !== 'object' || Array.isArray(source)) return {};
  return Object.fromEntries(
    Object.entries(source).map(([targetId, formats]) => {
      const clean = Array.isArray(formats)
        ? formats.filter((toolId, index) => editableFormatTools.has(toolId) && formats.indexOf(toolId) === index)
        : [];
      return [targetId, clean];
    }),
  );
}

function nextRequiredTool(level = currentLevel(), active = activeActions(level)) {
  const next = level.required.find(([toolId]) => !active.has(toolId));
  if (!next) return null;
  const [toolId, label] = next;
  return { toolId, label, location: toolLocation(level.track, toolId) };
}

function focusNextRequiredTool() {
  const level = currentLevel();
  if (challengeJudgmentHidden(level)) return;
  const next = nextRequiredTool(level);
  if (!next) return;
  if (next.location.tabId) state.ribbonTab = next.location.tabId;
  setRibbonDisplayMode('commands');
  state.openMenuTool = null;
  state.qatMenuVisible = false;
  state.ribbonDisplayMenuVisible = false;
  state.commandSearchVisible = false;
  state.commandSearchQuery = '';
  state.commandSearchIndex = 0;
  state.commandSearchQueryRecorded = false;
}

function handleQatMenuAction(option) {
  const action = option.dataset.qatAction || 'toggle';
  const toolId = option.dataset.toolId;

  if (action === 'below') {
    state.qatBelowRibbon = !state.qatBelowRibbon;
    addHistory(state.qatBelowRibbon ? 'QAT：显示在功能区下方' : 'QAT：显示在标题栏');
  } else if (action === 'more') {
    openRibbonDialog('快速访问工具栏', 'zoom');
    return;
  } else if (action === 'remove') {
    const last = state.qatTools[state.qatTools.length - 1];
    if (last) state.qatTools = state.qatTools.filter((item) => item !== last);
    addHistory(last ? `QAT：移除 ${tools[last].label}` : 'QAT：没有可移除命令');
  } else if (toolId && tools[toolId]) {
    if (state.qatTools.includes(toolId)) {
      state.qatTools = state.qatTools.filter((item) => item !== toolId);
      addHistory(`QAT：移除 ${tools[toolId].label}`);
    } else {
      state.qatTools = sanitizeQatTools([...state.qatTools, toolId]);
      addHistory(`QAT：添加 ${tools[toolId].label}`);
    }
  }

  state.qatTools = sanitizeQatTools(state.qatTools);
  persistProgress();
  render();
}

function selectTrack(track) {
  state.track = track;
  const firstAvailable = levelsForTrack(track).find((level) => isUnlocked(level)) || firstLevelInTrack(track);
  state.levelId = firstAvailable.id;
  chooseRibbonTabForLevel(firstAvailable);
  state.qatMenuVisible = false;
  state.commandSearchVisible = false;
  state.commandSearchQuery = '';
  state.commandSearchIndex = 0;
  state.commandSearchQueryRecorded = false;
  state.operationHintVisible = false;
  addHistory(`切换路线：${track === 'word' ? 'Word' : 'PPT'}`);
  updateTimer();
  persistProgress();
  render();
}

function selectLevel(levelId) {
  const level = getLevel(levelId);
  if (!level) return;
  if (!isUnlocked(level)) {
    addHistory('请先完成上一关');
    render();
    return;
  }

  state.track = level.track;
  state.levelId = level.id;
  chooseRibbonTabForLevel(level);
  state.qatMenuVisible = false;
  state.commandSearchVisible = false;
  state.commandSearchQuery = '';
  state.commandSearchIndex = 0;
  state.commandSearchQueryRecorded = false;
  state.operationHintVisible = false;
  addHistory(`进入：${level.title}`);
  updateTimer();
  persistProgress();
  render();
}

function toggleAction(toolId) {
  const level = currentLevel();
  const tool = tools[toolId];
  if (!tool) return;

  const session = levelSession(level);
  if (session.challenge.enabled && session.challenge.failed && toolId !== 'undo') {
    addHistory('挑战已失败，请重置');
    render();
    return;
  }

  if (toolId === 'undo') {
    undoLastVisualAction(level);
    return;
  }

  state.openMenuTool = null;
  state.qatMenuVisible = false;

  const active = activeActions(level);
  const actionType = classifyAction(level, toolId);
  const canPreview = visualEffectTools.has(toolId);
  const wasActive = active.has(toolId);
  const selectedTarget = selectedEditableTarget(level);
  const canApplyToSelection = canPreview && selectedTarget && editableFormatTools.has(toolId);
  const targetResult = canApplyToSelection ? toggleTargetFormat(level, selectedTarget.id, toolId) : null;

  if (canPreview && canApplyToSelection) {
    if (targetResult.applied || anyTargetUsesFormat(level, toolId)) {
      active.add(toolId);
    } else if (wasActive) {
      active.delete(toolId);
    }
  } else if (canPreview && wasActive) {
    active.delete(toolId);
  } else if (canPreview) {
    active.add(toolId);
  }

  session.active = [...active];
  scoreAttempt(session, actionType, canPreview && wasActive);
  recordAttempt(session, toolId, actionType, canPreview && wasActive);
  evaluateFailureCombos(level, session, active);
  evaluateChallenge(session);
  addHistory(
    canApplyToSelection
      ? `${selectedTarget.label}：${targetResult.cleared ? '清除局部格式' : `${targetResult.applied ? '应用' : '移除'}${tool.label}`}`
      : historyLabel(actionType, tool.label, canPreview && wasActive),
  );
  updateCompletion(level);
  updateTimer();
  persistProgress();
  render();
}

function undoLastVisualAction(level) {
  const session = levelSession(level);
  const active = activeActions(level);
  const last = session.attempts.find((attempt) => visualEffectTools.has(attempt.toolId) && active.has(attempt.toolId));

  if (!last) {
    scoreAttempt(session, 'utility', false);
    recordAttempt(session, 'undo', 'utility', false);
    addHistory('工具：撤销');
    persistProgress();
    render();
    return;
  }

  active.delete(last.toolId);
  if (editableFormatTools.has(last.toolId)) removeTargetFormatEverywhere(level, last.toolId);
  session.active = [...active];
  session.score = Math.max(0, session.score - 1);
  recordAttempt(session, last.toolId, 'revert', true);
  addHistory(`撤销：${tools[last.toolId].label}`);
  updateCompletion(level);
  persistProgress();
  render();
}

function runCommand(rawCommand) {
  const command = rawCommand.trim();
  if (!command) return;

  const normalized = command.toLowerCase();
  if (normalized === 'next') {
    goNextLevel();
    return;
  }
  if (normalized === 'reset') {
    resetCurrentLevel();
    return;
  }
  if (normalized === 'word' || normalized === 'ppt') {
    selectTrack(normalized);
    return;
  }

  const toolId = Object.keys(tools).find((id) => {
    const tool = tools[id];
    return tool.command.toLowerCase() === normalized || tool.label.toLowerCase() === normalized;
  });

  if (!toolId) {
    addHistory(`未知命令：${command}`);
    render();
    return;
  }

  toggleAction(toolId);
}

function resetCurrentLevel() {
  const level = currentLevel();
  state.sessions[level.id] = createLevelSession();
  state.completed.delete(level.id);
  state.operationHintVisible = false;
  addHistory(`重置：${level.title}`);
  updateTimer();
  persistProgress();
  render();
}

function toggleChallengeMode() {
  const level = currentLevel();
  const session = levelSession(level);
  const nextEnabled = !session.challenge.enabled;
  state.sessions[level.id] = createLevelSession(session.active);
  const nextSession = levelSession(level);
  nextSession.challenge.enabled = nextEnabled;
  nextSession.challenge.startedAt = nextEnabled ? Date.now() : null;
  nextSession.challenge.clickLimit = challengeClickLimit(level);
  addHistory(nextEnabled ? '开启挑战模式' : '关闭挑战模式');
  updateTimer();
  persistProgress();
  render();
}

function goNextLevel() {
  const level = currentLevel();
  if (!isLevelComplete(level)) {
    addHistory('当前关卡尚未完成');
    render();
    return;
  }

  const route = levelsForTrack(level.track);
  const index = route.findIndex((item) => item.id === level.id);
  const next = route[index + 1];

  if (!next) {
    addHistory('本路线已完成');
    render();
    return;
  }

  state.levelId = next.id;
  chooseRibbonTabForLevel(next);
  state.operationHintVisible = false;
  addHistory(`进入：${next.title}`);
  updateTimer();
  persistProgress();
  render();
}

function updateCompletion(level) {
  const wasComplete = state.completed.has(level.id);
  if (isLevelComplete(level)) {
    state.completed.add(level.id);
    if (!wasComplete) addHistory('关卡完成');
  } else {
    state.completed.delete(level.id);
  }
}

function isLevelComplete(level) {
  const active = activeActions(level);
  return level.required.every(([toolId]) => active.has(toolId));
}

function isUnlocked(level) {
  if (level.order === 1) return true;
  const previous = levels.find((item) => item.track === level.track && item.order === level.order - 1);
  return previous ? state.completed.has(previous.id) : true;
}

function activeActions(level = currentLevel()) {
  return new Set(levelSession(level).active);
}

function editableTargets(level = currentLevel()) {
  if (level.track === 'word') {
    return [
      { id: 'word-title', label: '文档主标题', kind: '标题' },
      { id: 'word-heading', label: '章节标题', kind: '标题' },
      { id: 'word-body-1', label: '正文段落 1', kind: '正文' },
      { id: 'word-keyword', label: '关键词“核心结论”', kind: '词语' },
      { id: 'word-body-2', label: '正文段落 2', kind: '正文' },
      { id: 'word-summary', label: '结论句', kind: '正文' },
    ];
  }

  return [
    { id: 'ppt-title', label: '幻灯片标题', kind: '标题' },
    { id: 'ppt-title-keyword', label: '标题关键词“结论”', kind: '词语' },
    { id: 'ppt-bullet-1', label: '要点 1', kind: '正文' },
    { id: 'ppt-bullet-2', label: '要点 2', kind: '正文' },
    { id: 'ppt-bullet-3', label: '要点 3', kind: '正文' },
    { id: 'ppt-note', label: '演讲备注', kind: '正文' },
  ];
}

function editTargetById(level, targetId) {
  return editableTargets(level).find((target) => target.id === targetId) || null;
}

function selectedEditableTarget(level = currentLevel()) {
  const session = levelSession(level);
  return editTargetById(level, session.selectedTargetId) || editableTargets(level)[0] || null;
}

function selectEditTarget(targetId, event) {
  const level = currentLevel();
  const target = editTargetById(level, targetId);
  if (!target) return;

  const session = levelSession(level);
  session.selectedTargetId = target.id;
  state.miniToolbarVisible = true;
  state.contextMenuVisible = false;
  state.openMenuTool = null;
  state.qatMenuVisible = false;
  state.ribbonDisplayMenuVisible = false;

  const rect = dom.workspace.getBoundingClientRect();
  state.miniToolbarPoint = {
    x: Math.max(12, event.clientX - rect.left - 110),
    y: Math.max(12, event.clientY - rect.top - 70),
  };

  addHistory(`选中：${target.label}`);
  persistProgress();
  render();
}

function toggleTargetFormat(level, targetId, toolId) {
  const session = levelSession(level);
  session.targetFormats = sanitizeTargetFormats(session.targetFormats);
  const formats = new Set(session.targetFormats[targetId] || []);

  if (toolId === 'clearFormat') {
    session.targetFormats[targetId] = [];
    return { applied: true, cleared: true };
  }

  if (formats.has(toolId)) {
    formats.delete(toolId);
    session.targetFormats[targetId] = [...formats];
    return { applied: false, cleared: false };
  }

  formats.add(toolId);
  session.targetFormats[targetId] = [...formats];
  return { applied: true, cleared: false };
}

function anyTargetUsesFormat(level, toolId) {
  const formats = levelSession(level).targetFormats || {};
  return Object.values(formats).some((targetFormats) => Array.isArray(targetFormats) && targetFormats.includes(toolId));
}

function removeTargetFormatEverywhere(level, toolId) {
  const session = levelSession(level);
  session.targetFormats = sanitizeTargetFormats(session.targetFormats);
  Object.keys(session.targetFormats).forEach((targetId) => {
    session.targetFormats[targetId] = session.targetFormats[targetId].filter((item) => item !== toolId);
  });
}

function editableTargetClasses(level, targetId, baseClass = '') {
  const selected = selectedEditableTarget(level);
  return [
    baseClass,
    'editable-target',
    selected?.id === targetId ? 'is-selected' : '',
    ...targetFormatClasses(level, targetId),
  ]
    .filter(Boolean)
    .join(' ');
}

function targetFormatClasses(level, targetId) {
  const session = levelSession(level);
  const formats = new Set(session.targetFormats?.[targetId] || []);
  const selected = selectedEditableTarget(level);
  if (selected?.id === targetId && state.previewToolId && editableFormatTools.has(state.previewToolId)) {
    formats.add(state.previewToolId);
  }
  return [...formats].map((toolId) => `has-local-${toolId}`);
}

function editTargetAttrs(targetId, label) {
  return `data-edit-target="${targetId}" tabindex="0" role="button" title="选择${escapeHtml(label)}" aria-label="选择${escapeHtml(label)}后应用格式"`;
}

function selectionStatusLabel(level = currentLevel()) {
  const target = selectedEditableTarget(level);
  return target ? `选中：${target.label}` : '单击标题或正文后修改格式';
}

function createLevelSession(active = []) {
  return {
    active,
    attempts: [],
    score: 100,
    mistakes: 0,
    distractors: 0,
    utility: 0,
    usedKeyTips: 0,
    screenTips: 0,
    lastScreenTipTool: '',
    menuOpens: 0,
    panelOpens: 0,
    dialogOpens: 0,
    ambiguousChoices: 0,
    dialogChoices: 0,
    searchQueries: 0,
    searchSelections: 0,
    lastSearchQuery: '',
    wrongStreak: 0,
    expertPenalty: 0,
    comboFailure: '',
    selectedTargetId: '',
    targetFormats: {},
    challenge: {
      enabled: false,
      startedAt: null,
      timeLimitSeconds: 90,
      clickLimit: 14,
      failed: false,
      failReason: '',
    },
  };
}

function levelSession(level = currentLevel()) {
  const saved = state.sessions[level.id];
  if (Array.isArray(saved)) {
    state.sessions[level.id] = createLevelSession(saved);
    return state.sessions[level.id];
  }

  if (!saved || typeof saved !== 'object') {
    state.sessions[level.id] = createLevelSession();
    return state.sessions[level.id];
  }

  saved.active = Array.isArray(saved.active) ? saved.active : [];
  saved.attempts = Array.isArray(saved.attempts) ? saved.attempts : [];
  saved.score = Number.isFinite(saved.score) ? saved.score : 100;
  saved.mistakes = Number.isFinite(saved.mistakes) ? saved.mistakes : 0;
  saved.distractors = Number.isFinite(saved.distractors) ? saved.distractors : 0;
  saved.utility = Number.isFinite(saved.utility) ? saved.utility : 0;
  saved.usedKeyTips = Number.isFinite(saved.usedKeyTips) ? saved.usedKeyTips : 0;
  saved.screenTips = Number.isFinite(saved.screenTips) ? saved.screenTips : 0;
  saved.lastScreenTipTool = saved.lastScreenTipTool || '';
  saved.menuOpens = Number.isFinite(saved.menuOpens) ? saved.menuOpens : 0;
  saved.panelOpens = Number.isFinite(saved.panelOpens) ? saved.panelOpens : 0;
  saved.dialogOpens = Number.isFinite(saved.dialogOpens) ? saved.dialogOpens : 0;
  saved.ambiguousChoices = Number.isFinite(saved.ambiguousChoices) ? saved.ambiguousChoices : 0;
  saved.dialogChoices = Number.isFinite(saved.dialogChoices) ? saved.dialogChoices : 0;
  saved.searchQueries = Number.isFinite(saved.searchQueries) ? saved.searchQueries : 0;
  saved.searchSelections = Number.isFinite(saved.searchSelections) ? saved.searchSelections : 0;
  saved.lastSearchQuery = saved.lastSearchQuery || '';
  saved.wrongStreak = Number.isFinite(saved.wrongStreak) ? saved.wrongStreak : 0;
  saved.expertPenalty = Number.isFinite(saved.expertPenalty) ? saved.expertPenalty : 0;
  saved.comboFailure = saved.comboFailure || '';
  saved.selectedTargetId = typeof saved.selectedTargetId === 'string' ? saved.selectedTargetId : '';
  saved.targetFormats = sanitizeTargetFormats(saved.targetFormats);
  saved.challenge =
    saved.challenge && typeof saved.challenge === 'object'
      ? {
          enabled: Boolean(saved.challenge.enabled),
          startedAt: Number.isFinite(saved.challenge.startedAt) ? saved.challenge.startedAt : null,
          timeLimitSeconds: Number.isFinite(saved.challenge.timeLimitSeconds) ? saved.challenge.timeLimitSeconds : 90,
          clickLimit: Number.isFinite(saved.challenge.clickLimit) ? saved.challenge.clickLimit : 14,
          failed: Boolean(saved.challenge.failed),
          failReason: saved.challenge.failReason || '',
        }
      : createLevelSession().challenge;
  return saved;
}

function classifyAction(level, toolId) {
  const required = new Set(level.required.map(([id]) => id));
  if (required.has(toolId)) return 'correct';
  if (level.tools.includes(toolId)) return 'support';
  if (wrongTools.has(toolId)) return 'wrong';
  if (utilityTools.has(toolId)) return 'utility';
  return 'distractor';
}

function scoreAttempt(session, actionType, reverted) {
  if (reverted) {
    session.score = Math.max(0, session.score - 2);
    session.distractors += 1;
    session.wrongStreak = Math.max(0, session.wrongStreak - 1);
    return;
  }

  if (actionType === 'wrong') {
    session.score = Math.max(0, session.score - 12);
    session.mistakes += 1;
    session.wrongStreak += 1;
    applyExpertStreakPenalty(session);
    return;
  }

  if (actionType === 'distractor') {
    session.score = Math.max(0, session.score - 5);
    session.distractors += 1;
    session.wrongStreak += 1;
    applyExpertStreakPenalty(session);
    return;
  }

  if (actionType === 'utility') {
    session.score = Math.max(0, session.score - 1);
    session.utility += 1;
    session.wrongStreak = Math.max(0, session.wrongStreak - 1);
    return;
  }

  session.wrongStreak = 0;
}

function recordExploration(kind, label) {
  const session = levelSession(currentLevel());
  if (kind === 'menu') {
    session.menuOpens += 1;
  } else if (kind === 'dialog') {
    session.dialogOpens += 1;
  } else {
    session.panelOpens += 1;
  }

  if (session.challenge.enabled && !session.challenge.failed) {
    const penalty = kind === 'menu' ? 2 : kind === 'dialog' ? 3 : 3;
    session.score = Math.max(0, session.score - penalty);
    session.expertPenalty += penalty;
  }

  addHistory(`${kind === 'menu' ? '菜单' : kind === 'dialog' ? '对话框' : '面板'}：${label}`);
  evaluateChallenge(session);
}

function recordMenuOptionChoice(kind, label) {
  const session = levelSession(currentLevel());
  if (kind !== 'ambiguous' && kind !== 'distractor' && kind !== 'wrong') return;
  if (session.challenge.enabled && session.challenge.failed) return;

  session.ambiguousChoices += 1;
  if (kind === 'wrong') {
    session.score = Math.max(0, session.score - 6);
    session.mistakes += 1;
    session.wrongStreak += 1;
  } else if (kind === 'distractor') {
    session.score = Math.max(0, session.score - 3);
    session.distractors += 1;
    session.wrongStreak += 1;
  } else {
    session.score = Math.max(0, session.score - 2);
    session.distractors += 1;
  }
  session.expertPenalty += kind === 'wrong' ? 6 : kind === 'distractor' ? 3 : 2;
  evaluateChallenge(session);
  addHistory(`菜单选项：${label}`);
}

function recordDialogOptionChoice(kind, label) {
  const session = levelSession(currentLevel());
  if (session.challenge.enabled && session.challenge.failed) return;

  session.dialogChoices += 1;
  if (kind === 'wrong') {
    session.score = Math.max(0, session.score - 8);
    session.mistakes += 1;
    session.wrongStreak += 1;
  } else if (kind === 'distractor' || kind === 'ambiguous') {
    session.score = Math.max(0, session.score - 4);
    session.distractors += 1;
    session.wrongStreak += kind === 'distractor' ? 1 : 0;
  } else if (kind === 'utility') {
    session.score = Math.max(0, session.score - 2);
    session.utility += 1;
  }

  if (kind !== 'correct' && kind !== 'support') {
    session.expertPenalty += kind === 'wrong' ? 8 : kind === 'utility' ? 2 : 4;
  }
  addHistory(`对话框：${label}`);
  evaluateChallenge(session);
}

function recordCommandSearchQuery(query) {
  const normalized = query.trim();
  const session = levelSession(currentLevel());
  if (!normalized || state.commandSearchQueryRecorded) return;

  session.searchQueries += 1;
  session.lastSearchQuery = normalized;
  state.commandSearchQueryRecorded = true;
  evaluateChallenge(session);
}

function recordCommandSearchSelection(toolId) {
  const session = levelSession(currentLevel());
  if (!tools[toolId]) return;

  session.searchSelections += 1;
  if (session.challenge.enabled && !session.challenge.failed) {
    session.score = Math.max(0, session.score - 2);
    session.expertPenalty += 2;
  }
  addHistory(`搜索选择：${tools[toolId].label}`);
  evaluateChallenge(session);
}

function applyExpertStreakPenalty(session) {
  if (session.wrongStreak < 3) return;
  const penalty = session.wrongStreak >= 4 ? 10 : 6;
  session.score = Math.max(0, session.score - penalty);
  session.expertPenalty += penalty;
}

function recordAttempt(session, toolId, actionType, reverted) {
  session.attempts.unshift({
    toolId,
    actionType: reverted ? 'revert' : actionType,
    label: tools[toolId].label,
    at: Date.now(),
  });
  session.attempts = session.attempts.slice(0, 12);
}

function evaluateChallenge(session) {
  if (session.comboFailure && session.challenge.enabled && !session.challenge.failed) {
    session.challenge.failed = true;
    session.challenge.failReason = session.comboFailure;
  }

  if (session.wrongStreak >= 4 && session.challenge.enabled && !session.challenge.failed) {
    session.challenge.failed = true;
    session.challenge.failReason = '连续错误过多';
  }

  if (!session.challenge.enabled || session.challenge.failed) return;
  const attempts =
    session.attempts.length +
    session.menuOpens +
    session.panelOpens +
    session.dialogOpens +
    session.dialogChoices +
    session.screenTips +
    session.searchSelections;
  const remainingSeconds = challengeRemainingSeconds(session);

  if (attempts > session.challenge.clickLimit) {
    session.challenge.failed = true;
    session.challenge.failReason = '操作次数超限';
    session.score = Math.max(0, session.score - 20);
    return;
  }

  if (remainingSeconds <= 0) {
    session.challenge.failed = true;
    session.challenge.failReason = '时间耗尽';
    session.score = Math.max(0, session.score - 20);
  }
}

function evaluateFailureCombos(level, session, active) {
  const has = (...toolIds) => toolIds.every((toolId) => active.has(toolId));
  const failures = [
    {
      when: level.track === 'word' && has('clearFormat', 'title'),
      reason: '清除格式破坏了标题结构',
    },
    {
      when: level.track === 'word' && has('columns', 'toc'),
      reason: '分栏让目录结构变得不可控',
    },
    {
      when: level.track === 'word' && has('removeBackground', 'image'),
      reason: '删除背景破坏了图片说明对象',
    },
    {
      when: level.track === 'ppt' && has('resetSlide', 'layout'),
      reason: '重置版式覆盖了标题页布局',
    },
    {
      when: level.track === 'ppt' && has('designIdeas', 'master'),
      reason: '设计灵感覆盖了母版统一规则',
    },
    {
      when: level.track === 'ppt' && has('chartLayout', 'source'),
      reason: '快速布局挤掉了数据来源标注',
    },
  ];

  const failure = failures.find((item) => item.when);
  if (!failure) {
    session.comboFailure = '';
    return;
  }

  if (session.comboFailure !== failure.reason) {
    session.score = Math.max(0, session.score - 18);
    session.mistakes += 1;
  }
  session.comboFailure = failure.reason;
}

function challengeClickLimit(level) {
  return level.required.length + 6;
}

function challengeRemainingSeconds(session) {
  if (!session.challenge.enabled || !session.challenge.startedAt) return session.challenge.timeLimitSeconds;
  const elapsed = Math.floor((Date.now() - session.challenge.startedAt) / 1000);
  return Math.max(0, session.challenge.timeLimitSeconds - elapsed);
}

function updateTimer() {
  clearInterval(state.timerId);
  const level = currentLevel();
  const session = levelSession(level);
  if (!session.challenge.enabled || session.challenge.failed || isLevelComplete(level)) {
    state.timerId = null;
    return;
  }

  state.timerId = setInterval(() => {
    const level = currentLevel();
    const activeSession = levelSession(level);
    if (!activeSession.challenge.enabled || activeSession.challenge.failed || isLevelComplete(level)) {
      updateTimer();
      renderInspector(level, activeActions(level));
      return;
    }
    evaluateChallenge(activeSession);
    persistProgress();
    renderInspector(level, activeActions(level));
  }, 1000);
}

function historyLabel(actionType, label, reverted) {
  if (reverted) return `撤销：${label}`;
  if (challengeJudgmentHidden(currentLevel())) return `执行：${label}`;
  if (actionType === 'correct') return `正确：${label}`;
  if (actionType === 'support') return `辅助：${label}`;
  if (actionType === 'wrong') return `错误：${label}`;
  if (actionType === 'utility') return `工具：${label}`;
  return `干扰：${label}`;
}

function starRating(score) {
  if (score >= 90) return '★★★';
  if (score >= 72) return '★★☆';
  if (score >= 55) return '★☆☆';
  return '☆☆☆';
}

function addHistory(text) {
  state.history.unshift(text);
  state.history = state.history.slice(0, 5);
}

function render() {
  const level = currentLevel();
  const active = activeActions(level);

  resetOptionKindRegistry();
  ensureRibbonTab(level);
  if (state.operationHintVisible) focusNextRequiredTool();
  applyLayoutChrome();
  renderTrackTabs();
  renderProgress();
  renderLevels();
  renderToolbar(level, active);
  renderWorkspace(level, active);
  renderInspector(level, active);
  renderHistory();

  dom.trackLabel.textContent = level.track === 'word' ? 'Word 路线' : 'PPT 路线';
  dom.levelTitle.textContent = `${level.order}. ${level.title}`;
}

function applyLayoutChrome() {
  dom.app.classList.toggle('is-sidebar-collapsed', state.sidebarCollapsed);
  dom.app.classList.toggle('is-workspace-fullscreen', state.workspaceFullscreen);
  dom.app.classList.toggle('is-operation-hinting', state.operationHintVisible);
  dom.sidebarToggle.setAttribute('aria-pressed', String(state.sidebarCollapsed));
  dom.sidebarToggle.title = state.sidebarCollapsed ? '展开课程侧边栏' : '收起课程侧边栏';
  dom.sidebarToggle.setAttribute('aria-label', state.sidebarCollapsed ? '展开课程侧边栏' : '收起课程侧边栏');
  dom.missionWindowToggle.setAttribute('aria-pressed', String(state.missionWindowVisible));
  dom.missionWindowToggle.title = state.missionWindowVisible ? '关闭任务浮窗' : '打开任务浮窗';
  dom.missionWindowToggle.setAttribute('aria-label', state.missionWindowVisible ? '关闭任务浮窗' : '打开任务浮窗');
  dom.operationHintToggle.setAttribute('aria-pressed', String(state.operationHintVisible));
  dom.operationHintToggle.title = state.operationHintVisible ? '关闭操作提示' : '显示操作提示';
  dom.operationHintToggle.setAttribute('aria-label', state.operationHintVisible ? '关闭操作提示' : '显示操作提示');
  dom.workspaceFullscreen.setAttribute('aria-pressed', String(state.workspaceFullscreen));
}

function renderTrackTabs() {
  dom.trackTabs.forEach((button) => {
    button.classList.toggle('is-active', button.dataset.track === state.track);
  });
}

function renderProgress() {
  const done = state.completed.size;
  const total = levels.length;
  dom.progressText.textContent = `${done} / ${total}`;
  dom.progressFill.style.width = `${Math.round((done / total) * 100)}%`;
}

function renderLevels() {
  dom.levelList.innerHTML = levelsForTrack(state.track)
    .map((level) => {
      const selected = level.id === state.levelId;
      const locked = !isUnlocked(level);
      const complete = state.completed.has(level.id);
      const color = level.track === 'word' ? 'var(--word)' : 'var(--ppt)';
      const stateText = locked ? '锁定' : complete ? '完成' : '可练习';
      return `
        <button
          class="level-button${selected ? ' is-selected' : ''}${locked ? ' is-locked' : ''}${complete ? ' is-complete' : ''}"
          style="color: ${color}"
          type="button"
          data-level-id="${level.id}"
          ${locked ? 'aria-disabled="true"' : ''}
        >
          <span class="level-meta">
            <span>${level.track.toUpperCase()} ${String(level.order).padStart(2, '0')}</span>
            <span class="level-state">${stateText}</span>
          </span>
          <span class="level-name">${level.title}</span>
          <span class="level-goal">${level.goal}</span>
        </button>
      `;
    })
    .join('');
}

function officeIconMarkup(toolId, extraClass = '') {
  const meta = officeIconMeta[toolId] || { shape: 'command', text: tools[toolId]?.icon || '?' };
  const classes = ['tool-icon', 'office-icon', `icon-${meta.shape}`, meta.text ? 'has-text' : '', extraClass]
    .filter(Boolean)
    .join(' ');
  const text = meta.text ? `<b>${meta.text}</b>` : '';
  return `
    <span class="${classes}" aria-hidden="true">
      ${text}
      <i class="icon-main"></i>
      <i class="icon-accent"></i>
      <i class="icon-mark"></i>
    </span>
  `;
}

function handleKeyTipInput(event) {
  if (event.key === 'Escape') {
    closeKeyTips();
    render();
    return true;
  }

  if (event.key === 'Backspace') {
    state.keyTipBuffer = '';
    render();
    return true;
  }

  if (event.ctrlKey || event.metaKey || event.key.length !== 1) return false;

  state.keyTipBuffer = `${state.keyTipBuffer}${event.key}`.toUpperCase().slice(-2);
  const level = currentLevel();
  const active = activeActions(level);
  const tabs = [...ribbonTabs[level.track], ...contextualTabs(level, active)];

  if (state.keyTipScope !== 'commands') {
    const targetTab = tabs.find((tab) => tabKeyTip(tab.id) === state.keyTipBuffer);
    if (targetTab) {
      state.ribbonTab = targetTab.id;
      setRibbonDisplayMode('commands');
      state.openMenuTool = null;
      state.commandSearchVisible = false;
      state.keyTipBuffer = '';
      state.keyTipScope = 'commands';
      addHistory(`KeyTip：${targetTab.label}`);
      persistProgress();
      render();
      return true;
    }
  }

  const currentTab = tabs.find((tab) => tab.id === state.ribbonTab) || tabs[0];
  const toolIds = currentTab.groups.flatMap((group) => group.tools);
  const targetToolId = toolIds.find((toolId) => toolKeyTip(toolId) === state.keyTipBuffer);

  if (targetToolId) {
    const session = levelSession(level);
    recordKeyTipUsage(session);
    if (menuRibbonTools.has(targetToolId)) {
      state.openMenuTool = targetToolId;
      state.commandSearchVisible = false;
      state.keyTipBuffer = '';
      state.keyTipScope = 'commands';
      state.menuAnchor = keyTipMenuAnchor(targetToolId);
      recordExploration('menu', tools[targetToolId].label);
      addHistory(`KeyTip菜单：${tools[targetToolId].label}`);
      persistProgress();
      render();
      return true;
    }

    closeKeyTips();
    addHistory(`KeyTip执行：${tools[targetToolId].label}`);
    toggleAction(targetToolId);
    return true;
  }

  if (state.keyTipBuffer.length >= 2) state.keyTipBuffer = '';
  render();
  return true;
}

function keyTipMenuAnchor(toolId) {
  const selector = `[data-tool-id="${toolId}"]`;
  const element = dom.toolbar.querySelector(selector);
  return element ? menuAnchorFromElement(element, menuWidthForTool(toolId)) : state.menuAnchor;
}

function closeKeyTips() {
  state.keyTipsVisible = false;
  state.keyTipBuffer = '';
  state.keyTipScope = 'tabs';
}

function recordKeyTipUsage(session) {
  session.usedKeyTips += 1;
  if (!session.challenge.enabled || session.challenge.failed) return;
  session.score = Math.max(0, session.score - 3);
  session.expertPenalty += 3;
}

function setRibbonDisplayMode(mode) {
  const normalized = ['hidden', 'tabs', 'commands'].includes(mode) ? mode : 'commands';
  state.ribbonDisplayMode = normalized;
  state.ribbonCollapsed = normalized !== 'commands';
  state.ribbonPeekOpen = false;
  if (normalized !== 'commands') {
    state.commandSearchVisible = false;
    state.commandSearchQuery = '';
    state.commandSearchIndex = 0;
    state.commandSearchQueryRecorded = false;
    state.openMenuTool = null;
  }
  if (normalized === 'hidden') {
    state.qatMenuVisible = false;
    state.ribbonDisplayMenuVisible = false;
    state.keyTipsVisible = false;
    state.keyTipBuffer = '';
  }
}

function closeRibbonPeekAfterCommand() {
  if (state.ribbonDisplayMode !== 'tabs' || !state.ribbonPeekOpen) return;
  state.ribbonPeekOpen = false;
  state.openMenuTool = null;
}

function ribbonGroupClass(groupLabel, hasGallery = false) {
  const classMap = {
    剪贴板: 'is-clipboard-group',
    字体: 'is-font-group',
    段落: 'is-paragraph-group',
    样式: 'is-gallery-group',
    表格: 'is-table-group',
    插图: 'is-insert-group',
    主题: 'is-gallery-group',
    切换到此幻灯片: 'is-gallery-group',
    动画: 'is-gallery-group',
  };
  return ['ribbon-group', classMap[groupLabel] || '', hasGallery ? 'is-wide-gallery' : ''].filter(Boolean).join(' ');
}

function renderToolbar(level, active) {
  const tabs = [...ribbonTabs[level.track], ...contextualTabs(level, active)];
  const currentTab = tabs.find((tab) => tab.id === state.ribbonTab) || ribbonTabs[level.track][0];
  const productName = level.track === 'word' ? 'Word' : 'PowerPoint';
  const displayMode = state.ribbonDisplayMode || (state.ribbonCollapsed ? 'tabs' : 'commands');
  const ribbonTabsVisible = displayMode !== 'hidden';
  const ribbonCommandsVisible = displayMode === 'commands' || (displayMode === 'tabs' && state.ribbonPeekOpen);
  const contextStripMarkup = ribbonTabsVisible ? renderContextualToolStrip(level, active) : '';
  const tabMarkup = tabs
    .map((tab) => {
      return `
        <button
          class="ribbon-tab-button${tab.id === currentTab.id ? ' is-active' : ''}${tab.id === 'file' ? ' is-file-tab' : ''}${tab.context ? ` is-context-tab context-${tab.context}` : ''}"
          type="button"
          data-ribbon-tab="${tab.id}"
          data-ribbon-context="${tab.context || ''}"
          title="${tab.label}"
        >
          <span class="keytip">${tabKeyTip(tab.id)}</span>
          ${tab.label}
        </button>
      `;
    })
    .join('');

  const groupMarkup = currentTab.groups
    .map((group) => {
      const hasGallery = shouldRenderInlineGallery(group.label);
      const launcherTool = groupLauncherTools[group.label];
      const commandMarkup = group.tools
        .filter((toolId) => !comboHandledTools[group.label]?.has(toolId))
        .map((toolId) => {
          const tool = tools[toolId];
          const buttonSize = largeRibbonTools.has(toolId) ? 'is-large' : 'is-small';
          const hasMenu = menuRibbonTools.has(toolId);
          const buttonClasses = [
            'tool-button',
            buttonSize,
            active.has(toolId) ? 'is-active' : '',
            hasMenu ? 'has-menu is-split-button' : '',
            galleryRibbonTools.has(toolId) ? 'is-gallery' : '',
            selectRibbonTools.has(toolId) ? 'is-select' : '',
          ]
            .filter(Boolean)
            .join(' ');
          return `
            <button
              class="${buttonClasses}"
              type="button"
              data-tool-id="${toolId}"
              aria-label="${tool.label}"
            >
              <span class="keytip">${toolKeyTip(toolId)}</span>
              ${officeIconMarkup(toolId)}
              <span class="tool-label">${tool.label}</span>
              ${hasMenu ? `<span class="split-arrow" data-menu-tool="${toolId}" title="${tool.label}选项" aria-label="${tool.label}选项">▾</span>` : ''}
            </button>
          `;
        })
        .join('');

      return `
        <section class="${ribbonGroupClass(group.label, hasGallery)}" aria-label="${group.label}">
          <div class="ribbon-command-row">
            ${ribbonComboMarkup(group.label, level.track, active)}
            ${commandMarkup}
            ${hasGallery ? inlineGalleryMarkup(group.label, level, active) : ''}
          </div>
          <div class="ribbon-group-title">
            <span>${group.label}</span>
            ${
              launcherTool
                ? `<button class="group-launcher" type="button" data-tool-id="${launcherTool}" data-group-launcher data-group-label="${group.label}" title="${group.label}设置" aria-label="${group.label}设置">↘</button>`
                : ''
            }
          </div>
        </section>
      `;
    })
    .join('');

  const panelMarkup =
    !ribbonCommandsVisible
      ? ''
      : currentTab.id === 'file'
      ? `<div class="backstage-ribbon-strip">文件后台视图已打开，可在下方查看信息、打开、导出、打印和选项。</div>`
      : `<div class="ribbon-content${displayMode === 'tabs' && state.ribbonPeekOpen ? ' is-peek-content' : ''}">
          ${displayMode === 'tabs' && state.ribbonPeekOpen ? '<button class="ribbon-pin-button" type="button" data-ribbon-pin title="固定功能区" aria-label="固定功能区">⌖</button>' : ''}
          ${groupMarkup}
        </div>${renderMenuPopover(state.openMenuTool)}${renderCommandSearch(level)}`;

  const quickAccessMarkup = sanitizeQatTools(state.qatTools)
    .map((toolId) => `<button class="quick-tool" type="button" data-tool-id="${toolId}" title="${tools[toolId].label}">${officeIconMarkup(toolId, 'is-qat-icon')}</button>`)
    .join('');

  dom.toolbar.innerHTML = `
    <div class="ribbon-shell is-${level.track} is-display-${displayMode}${state.ribbonPeekOpen ? ' is-peeking' : ''}${state.ribbonCollapsed ? ' is-collapsed' : ''}${state.qatBelowRibbon ? ' has-qat-below' : ''}${state.keyTipsVisible ? ' show-keytips' : ''}">
      <div class="ribbon-titlebar" aria-label="${productName} 标题栏">
        <div class="office-app-icon" aria-hidden="true">${level.track === 'word' ? 'W' : 'P'}</div>
        <button class="autosave-switch" type="button" data-tool-id="save" title="自动保存">
          <span>自动保存</span><i aria-hidden="true"></i>
        </button>
        <div class="quick-access is-title-qat" aria-label="快速访问工具栏">
          ${quickAccessMarkup}
          <button class="quick-more" type="button" data-qat-toggle title="自定义快速访问工具栏">▾</button>
        </div>
        <div class="document-title">${level.track === 'word' ? '练习文档.docx' : '练习演示文稿.pptx'} - ${productName}</div>
        <button class="ribbon-search" type="button" data-search-toggle title="搜索命令 Alt+Q"><span>⌕</span>搜索 Alt+Q</button>
        <button class="ribbon-display-button" type="button" data-ribbon-display-toggle title="功能区显示选项：${ribbonDisplayLabel()}" aria-label="功能区显示选项：${ribbonDisplayLabel()}">
          <span class="display-button-icon is-${displayMode}" aria-hidden="true"><i></i></span>
          <strong>${ribbonDisplayLabel()}</strong>
          <em>▾</em>
        </button>
        <button class="ribbon-collapse-button" type="button" data-ribbon-collapse title="${state.ribbonCollapsed ? '显示标签和命令' : '只显示标签'}">
          ${state.ribbonCollapsed ? '⌄' : '⌃'}
        </button>
        <button class="titlebar-command" type="button" data-tool-id="review" title="共享">共享</button>
        <button class="titlebar-command" type="button" data-tool-id="comments" title="批注">批注</button>
        <div class="account-badge" title="账户">CY</div>
        <div class="window-controls" aria-hidden="true">
          <span>—</span>
          <span>□</span>
          <span>×</span>
        </div>
      </div>
      ${renderQatPopover(level)}
      ${renderRibbonDisplayPopover(level)}
      ${contextStripMarkup}
      ${
        ribbonTabsVisible
          ? `<div class="ribbon-tabs" role="tablist" aria-label="${productName} 功能区标签">
              ${tabMarkup}
            </div>`
          : ''
      }
      ${panelMarkup}
      ${
        state.qatBelowRibbon
          ? `<div class="quick-access quick-access-below" aria-label="快速访问工具栏（功能区下方）">${quickAccessMarkup}<button class="quick-more" type="button" data-qat-toggle title="自定义快速访问工具栏">▾</button></div>`
          : ''
      }
      ${renderScreenTip(level, 'toolbar')}
    </div>
  `;
  markOperationHint(level, active);
}

function markOperationHint(level, active) {
  if (!state.operationHintVisible) return;
  if (challengeJudgmentHidden(level)) return;
  const next = nextRequiredTool(level, active);
  if (!next) return;
  const matches = [...dom.toolbar.querySelectorAll(`[data-tool-id="${next.toolId}"]`)];
  matches.forEach((element) => {
    element.classList.add('is-operation-hint');
    element.setAttribute('data-operation-hint', 'true');
  });

  const tab = dom.toolbar.querySelector(`[data-ribbon-tab="${next.location.tabId}"]`);
  if (tab) {
    tab.classList.add('is-operation-hint-tab');
    tab.setAttribute('data-operation-hint', 'true');
  }
}

function renderScreenTip(level, scope = 'toolbar') {
  if (!state.screenTip.visible || !state.screenTip.toolId || !tools[state.screenTip.toolId]) return '';
  if ((state.screenTip.scope || 'toolbar') !== scope) return '';
  const toolId = state.screenTip.toolId;
  const challengeHidden = challengeJudgmentHidden(level);
  const location = toolLocation(level.track, toolId);
  const actionType = classifyAction(level, toolId);
  const similar = similarRibbonCommands(level.track, toolId);
  const hiddenSimilar = challengeHidden ? similar.length >= 2 : false;
  const keyTipText = challengeHidden ? '有键盘入口' : toolKeyTip(toolId);
  const shortcutText = shortcutKeys[toolId] || '无';
  const visibleKind = challengeHidden ? 'unknown' : actionType;
  const style = `left:${state.screenTip.x}px; top:${state.screenTip.y}px;`;

  return `
    <aside class="screen-tip-card is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}" style="${style}" role="tooltip">
      <header>
        ${officeIconMarkup(toolId, 'is-screentip-icon')}
        <strong>${tools[toolId].label}</strong>
        <span>${keyTipText}</span>
      </header>
      <p>${screenTipDescription(toolId, actionType, challengeHidden)}</p>
      <dl>
        <div><dt>快捷键</dt><dd>${challengeHidden ? (shortcutText === '无' ? '无' : '已隐藏') : shortcutText}</dd></div>
        <div><dt>类型</dt><dd>${challengeHidden ? '需要判断' : menuKindLabel(actionType)}</dd></div>
        <div><dt>位置</dt><dd>${challengeHidden ? '功能区中的相近分组' : `${location.tab} / ${location.group}`}</dd></div>
        <div><dt>相近命令</dt><dd>${challengeHidden ? `${similar.length} 个同组命令` : similar.map((id) => tools[id].label).join('、') || '无'}</dd></div>
      </dl>
      <footer>${challengeHidden ? `挑战模式：查看 ScreenTip 会产生轻微专家扣分${hiddenSimilar ? '，并隐藏更具体的相近命令名。' : '。'}` : '提示：ScreenTip 只说明命令，不会应用效果。'}</footer>
    </aside>
  `;
}

function renderQatPopover(level) {
  if (!state.qatMenuVisible) return '';
  const style = `left:${state.qatAnchor.x}px; top:${state.qatAnchor.y}px;`;
  const challengeHidden = challengeJudgmentHidden(level);
  return `
    <div class="qat-menu-popover${challengeHidden ? ' is-challenge' : ''}" style="${style}" role="menu" aria-label="自定义快速访问工具栏">
      <header>
        <strong>自定义快速访问工具栏</strong>
        <span>Office QAT</span>
      </header>
      <div class="qat-menu-list">
        ${qatMenuItems(level)
          .map((item) => {
            const kind = item.kind || classifyAction(level, item.toolId);
            const visibleKind = challengeHidden ? 'unknown' : kind;
            return `
              <button
                type="button"
                class="qat-menu-item is-${visibleKind}${item.checked ? ' is-checked' : ''}"
                data-qat-option="${item.label}"
                data-qat-action="${item.action || 'toggle'}"
                data-tool-id="${item.toolId}"
                data-menu-label="${item.label}"
                ${optionKindAttrs('qat', item.toolId, item.label, kind, challengeHidden)}
              >
                <span class="qat-check">${item.checked ? '✓' : ''}</span>
                ${officeIconMarkup(item.toolId, 'is-qat-menu-icon')}
                <strong>${item.label}</strong>
                <em>${judgmentLabel(kind, challengeHidden)}</em>
              </button>
            `;
          })
          .join('')}
      </div>
      <footer>单击应用；菜单项也会进入挑战探索成本。</footer>
    </div>
  `;
}

function renderRibbonDisplayPopover(level) {
  if (!state.ribbonDisplayMenuVisible) return '';
  const style = `left:${state.ribbonDisplayAnchor.x}px; top:${state.ribbonDisplayAnchor.y}px;`;
  const mode = state.ribbonDisplayMode || 'commands';
  const challengeHidden = challengeJudgmentHidden(level);
  const items = [
    {
      mode: 'hidden',
      label: '自动隐藏功能区',
      desc: '收起标签和命令，只保留标题栏入口。',
      kind: 'distractor',
    },
    {
      mode: 'tabs',
      label: '只显示标签',
      desc: '只保留标签页，减少视觉噪声。',
      kind: 'ambiguous',
    },
    {
      mode: 'commands',
      label: '显示标签和命令',
      desc: '完整功能区显示，Office 默认工作方式。',
      kind: 'utility',
    },
  ];

  return `
    <div class="ribbon-display-popover${challengeHidden ? ' is-challenge' : ''}" style="${style}" role="menu" aria-label="功能区显示选项">
      <header>
        <strong>功能区显示选项</strong>
        <span>Office</span>
      </header>
      <div class="ribbon-display-list">
        ${items
          .map((item) => {
            const visibleKind = challengeHidden ? 'unknown' : item.kind;
            return `
              <button
                type="button"
                class="ribbon-display-item is-${visibleKind}${item.mode === mode ? ' is-active' : ''}"
                data-ribbon-display-option="${item.mode}"
                data-tool-id="${item.mode === 'hidden' ? 'zoom' : item.mode === 'tabs' ? 'home' : 'review'}"
                data-menu-label="${item.label}"
                ${optionKindAttrs('display', item.mode, item.label, item.kind, challengeHidden)}
                aria-pressed="${item.mode === mode}"
              >
                <span class="display-preview is-${item.mode}" aria-hidden="true"><i></i></span>
                <span class="display-copy">
                  <strong>${item.label}</strong>
                  <small>${item.desc}</small>
                </span>
                <em>${challengeHidden ? '需要判断' : menuKindLabel(item.kind)}</em>
                <span class="display-check" aria-hidden="true">${item.mode === mode ? '✓' : ''}</span>
              </button>
            `;
          })
          .join('')}
      </div>
      <footer>切换后会影响标题栏与功能区可见性；挑战模式下也会消耗探索成本。</footer>
    </div>
  `;
}

function ribbonDisplayLabel() {
  return {
    hidden: '自动隐藏功能区',
    tabs: '只显示标签',
    commands: '显示标签和命令',
  }[state.ribbonDisplayMode || 'commands'];
}

function qatMenuItems(level) {
  const qatSet = new Set(state.qatTools);
  return [
    { label: '保存', toolId: 'save', kind: 'utility', checked: qatSet.has('save') },
    { label: '撤销', toolId: 'undo', kind: 'utility', checked: qatSet.has('undo') },
    { label: '重做', toolId: 'redo', kind: 'utility', checked: qatSet.has('redo') },
    { label: '打开', toolId: 'open', kind: 'utility', checked: qatSet.has('open') },
    {
      label: level.track === 'ppt' ? '从头放映' : '快速打印',
      toolId: level.track === 'ppt' ? 'presenter' : 'zoom',
      kind: 'utility',
      checked: qatSet.has(level.track === 'ppt' ? 'presenter' : 'zoom'),
    },
    { label: '更多命令...', toolId: 'zoom', kind: 'ambiguous', action: 'more' },
    { label: state.qatBelowRibbon ? '在标题栏上方显示' : '在功能区下方显示', toolId: 'arrange', kind: 'ambiguous', checked: state.qatBelowRibbon, action: 'below' },
    { label: '从工具栏删除最后一项', toolId: state.qatTools[state.qatTools.length - 1] || 'clearFormat', kind: 'ambiguous', action: 'remove' },
  ];
}

function screenTipDescription(toolId, actionType, challengeHidden = false) {
  if (challengeHidden) {
    return '该命令会改变当前编辑对象或工作流程。先根据预览和任务目标判断，再决定是否单击应用。';
  }

  const descriptions = {
    clearFormat: '移除所选内容上的格式。它看起来能“修复”混乱，但也可能破坏标题层级。',
    designIdeas: '自动生成版式建议。它可能让页面更漂亮，也可能覆盖你刚建立的结构。',
    resetSlide: '把当前幻灯片恢复到版式默认状态。通常会影响已经完成的布局。',
    chartLayout: '快速套用图表布局。可能改变标签、图例和来源标注的空间。',
    heading: '应用标题样式，用于文档结构、导航和目录生成。',
    animation: '为对象添加进入或强调效果，用于控制演示节奏。',
    master: '进入或应用母版相关设置，影响整套演示的统一性。',
  };
  if (descriptions[toolId]) return descriptions[toolId];
  if (actionType === 'correct') return '这个命令可能直接满足当前目标，但仍需判断使用顺序。';
  if (actionType === 'support') return '这个命令可能帮助成品效果，但通常不是唯一必要条件。';
  if (actionType === 'wrong') return '这个命令风险较高，可能覆盖或破坏已完成的目标。';
  if (actionType === 'utility') return '这是工具类命令，常用于查看、保存或辅助定位。';
  return '这个命令会改变预览或制造噪声，需要判断它是否真的服务当前目标。';
}

function similarRibbonCommands(track, toolId) {
  const confusionGroups = [
    ['title', 'heading', 'fontFamily', 'clearFormat'],
    ['spacing', 'lineSpacing', 'indent', 'columns'],
    ['theme', 'colors', 'designIdeas', 'master'],
    ['chartStyle', 'chartLayout', 'dataLabels', 'highlight'],
    ['transition', 'morph', 'fade', 'animation'],
    ['layout', 'resetSlide', 'duplicateSlide', 'master'],
    ['image', 'icons', 'smartArt', 'shapes'],
    ['tableStyle', 'tableBorders', 'tableShading', 'sortTable'],
  ];
  const explicit = confusionGroups.find((group) => group.includes(toolId));
  if (explicit) return explicit.filter((id) => id !== toolId).slice(0, 3);

  for (const tab of ribbonTabs[track]) {
    for (const group of tab.groups) {
      if (group.tools.includes(toolId)) {
        return group.tools.filter((id) => id !== toolId).slice(0, 3);
      }
    }
  }
  return [];
}

function renderContextualToolStrip(level, active) {
  const tabs = contextualTabs(level, active);
  if (!tabs.length) return '';
  const groups = contextToolGroups(tabs);
  const challengeHidden = challengeJudgmentHidden(level);

  const groupLabels = {
    picture: '图片工具',
    table: '表格工具',
    chart: '图表工具',
    shape: '绘图工具',
  };

  return `
    <div class="contextual-tool-strip" aria-label="上下文工具">
      ${groups
        .map((group) => {
          const label = challengeHidden ? '上下文工具' : groupLabels[group.context] || '上下文工具';
          return `
            <div class="context-tool-group context-${group.context}" style="--context-tabs:${group.tabs.length};">
              <span class="context-tool-header">${label}</span>
              <span class="context-tool-tab-list">
                ${group.tabs.map((tab) => `<i>${challengeHidden ? '需要判断' : tab.label}</i>`).join('')}
              </span>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function contextToolGroups(tabs) {
  const order = [];
  const map = new Map();
  tabs.forEach((tab) => {
    if (!map.has(tab.context)) {
      map.set(tab.context, { context: tab.context, tabs: [] });
      order.push(tab.context);
    }
    map.get(tab.context).tabs.push(tab);
  });
  return order.map((context) => map.get(context));
}

function contextualTabs(level, active) {
  const tabs = [];
  const hasAny = (...toolIds) => toolIds.some((toolId) => active.has(toolId));

  if (level.track === 'word' && hasAny('image', 'icons', 'smartArt', 'shapes')) {
    tabs.push({
      id: 'picture-format',
      label: '图片格式',
      context: 'picture',
      groups: [
        { label: '调整', tools: ['removeBackground', 'crop', 'altText'] },
        { label: '图片样式', tools: ['pictureBorder', 'wrap', 'caption'] },
        { label: '排列', tools: ['arrange', 'alignCenter'] },
      ],
    });
  }

  if (level.track === 'word' && hasAny('table')) {
    tabs.push({
      id: 'table-design',
      label: '表格设计',
      context: 'table',
      groups: [
        { label: '表格样式', tools: ['tableStyle', 'tableBorders', 'tableShading'] },
        { label: '数据', tools: ['sortTable', 'summary'] },
      ],
    });
    tabs.push({
      id: 'table-layout-context',
      label: '表格布局',
      context: 'table',
      groups: [
        { label: '行和列', tools: ['table', 'sortTable', 'summary'] },
        { label: '对齐方式', tools: ['alignCenter', 'spacing'] },
      ],
    });
  }

  if (level.track === 'ppt' && hasAny('chart', 'highlight')) {
    tabs.push({
      id: 'chart-design',
      label: '图表设计',
      context: 'chart',
      groups: [
        { label: '图表布局', tools: ['chartLayout', 'chartStyle', 'dataLabels'] },
        { label: '数据', tools: ['highlight', 'source'] },
      ],
    });
    tabs.push({
      id: 'chart-format',
      label: '图表格式',
      context: 'chart',
      groups: [
        { label: '当前所选内容', tools: ['chart', 'highlight', 'source'] },
        { label: '形状样式', tools: ['shapeFill', 'shapeOutline', 'arrange'] },
      ],
    });
  }

  if (level.track === 'ppt' && hasAny('shapes', 'textBox', 'smartArt', 'icons')) {
    tabs.push({
      id: 'shape-format',
      label: '形状格式',
      context: 'shape',
      groups: [
        { label: '形状样式', tools: ['shapeFill', 'shapeOutline', 'arrange'] },
        { label: '文本', tools: ['textBox', 'alignCenter'] },
      ],
    });
  }

  return tabs;
}

function ribbonComboMarkup(groupLabel, track, active = new Set()) {
  if (groupLabel === '字体') {
    return `
      <div class="ribbon-font-combos" aria-label="字体组合控件">
        <div class="font-combo-row">
          <button type="button" class="combo-box wide${active.has('fontFamily') ? ' is-active' : ''}" data-tool-id="fontFamily"><span class="keytip">${toolKeyTip('fontFamily')}</span>微软雅黑 <span data-menu-tool="fontFamily">▾</span></button>
          <button type="button" class="combo-box narrow${active.has('fontSize') ? ' is-active' : ''}" data-tool-id="fontSize"><span class="keytip">${toolKeyTip('fontSize')}</span>11 <span data-menu-tool="fontSize">▾</span></button>
          <button type="button" class="font-nudge${active.has('fontSize') ? ' is-active' : ''}" data-tool-id="fontSize" aria-label="增大字号"><span class="keytip">${toolKeyTip('fontSize')}</span>A↑</button>
          <button type="button" class="font-nudge${active.has('fontSize') ? ' is-active' : ''}" data-tool-id="fontSize" aria-label="减小字号"><span class="keytip">${toolKeyTip('fontSize')}</span>A↓</button>
        </div>
        <div class="font-command-row">
          <button type="button" class="font-mini strong${active.has('bold') ? ' is-active' : ''}" data-tool-id="bold" aria-label="加粗"><span class="keytip">${toolKeyTip('bold')}</span>B</button>
          <button type="button" class="font-mini italic${active.has('italic') ? ' is-active' : ''}" data-tool-id="italic" aria-label="倾斜"><span class="keytip">${toolKeyTip('italic')}</span>I</button>
          <button type="button" class="font-mini underline${active.has('underline') ? ' is-active' : ''}" data-tool-id="underline" aria-label="下划线"><span class="keytip">${toolKeyTip('underline')}</span>U</button>
          <button type="button" class="font-mini strike${active.has('strikethrough') ? ' is-active' : ''}" data-tool-id="strikethrough" aria-label="删除线"><span class="keytip">${toolKeyTip('strikethrough')}</span>S</button>
          <button type="button" class="font-mini emphasis${active.has('emphasis') ? ' is-active' : ''}" data-tool-id="emphasis" aria-label="强调"><span class="keytip">${toolKeyTip('emphasis')}</span>!</button>
          <button type="button" class="font-mini clear${active.has('clearFormat') ? ' is-active' : ''}" data-tool-id="clearFormat" aria-label="清除格式"><span class="keytip">${toolKeyTip('clearFormat')}</span>Tx</button>
          <button type="button" class="font-color-split${active.has('fontColor') ? ' is-active' : ''}" data-tool-id="fontColor" aria-label="字体颜色">
            <span class="keytip">${toolKeyTip('fontColor')}</span><span>A</span><i></i><b data-menu-tool="fontColor">▾</b>
          </button>
          <button type="button" class="font-color-split highlight${active.has('highlightColor') ? ' is-active' : ''}" data-tool-id="highlightColor" aria-label="文本高亮">
            <span class="keytip">${toolKeyTip('highlightColor')}</span><span>ab</span><i></i><b data-menu-tool="highlightColor">▾</b>
          </button>
        </div>
      </div>
    `;
  }

  if (groupLabel === '段落') {
    const alignTool = track === 'ppt' ? 'align' : 'alignLeft';
    return `
      <div class="ribbon-paragraph-grid" aria-label="段落组合控件">
        <button type="button" class="${active.has('bullets') ? 'is-active' : ''}" data-tool-id="bullets"><span class="keytip">${toolKeyTip('bullets')}</span>• <span data-menu-tool="bullets">▾</span></button>
        <button type="button" class="${active.has('numbers') ? 'is-active' : ''}" data-tool-id="numbers"><span class="keytip">${toolKeyTip('numbers')}</span>1. <span data-menu-tool="numbers">▾</span></button>
        <button type="button" class="${active.has('indent') ? 'is-active' : ''}" data-tool-id="indent"><span class="keytip">${toolKeyTip('indent')}</span>⇥</button>
        <button type="button" class="${active.has('lineSpacing') ? 'is-active' : ''}" data-tool-id="lineSpacing"><span class="keytip">${toolKeyTip('lineSpacing')}</span>↕ <span data-menu-tool="lineSpacing">▾</span></button>
        <button type="button" class="${active.has(alignTool) ? 'is-active' : ''}" data-tool-id="${alignTool}"><span class="keytip">${toolKeyTip(alignTool)}</span>☰</button>
        <button type="button" class="${active.has('alignCenter') ? 'is-active' : ''}" data-tool-id="alignCenter"><span class="keytip">${toolKeyTip('alignCenter')}</span>≡</button>
        <button type="button" class="${active.has('alignRight') ? 'is-active' : ''}" data-tool-id="alignRight"><span class="keytip">${toolKeyTip('alignRight')}</span>☷</button>
        <button type="button" class="${active.has('spacing') ? 'is-active' : ''}" data-tool-id="spacing"><span class="keytip">${toolKeyTip('spacing')}</span>¶↕</button>
      </div>
    `;
  }

  return '';
}

function renderCommandSearch(level) {
  if (!state.commandSearchVisible) return '';
  const query = state.commandSearchQuery.trim();
  const challengeHidden = challengeJudgmentHidden(level);
  const sections = commandSearchSections(level);
  const resultCount = sections.reduce((total, section) => total + section.items.length, 0);

  return `
    <div class="command-search-panel" role="dialog" aria-label="命令搜索">
      <header>
        <div>
          <strong>搜索命令</strong>
          <small>${challengeHidden ? '挑战模式隐藏命令判断' : '告诉我你想做什么'}</small>
        </div>
        <span>Alt+Q</span>
      </header>
      <label class="command-search-input-wrap">
        <span>⌕</span>
        <input
          type="search"
          value="${escapeHtml(state.commandSearchQuery)}"
          placeholder="告诉我你想做什么"
          autocomplete="off"
          spellcheck="false"
          data-command-search-input
          aria-label="搜索 Office 命令"
        />
      </label>
      <div class="command-search-meta">
        <span>${query ? `找到 ${resultCount} 个结果` : '推荐、最近和易混淆命令会混合出现'}</span>
        <span>↑↓ 选择 · Enter 执行 · Esc 关闭</span>
      </div>
      ${
        resultCount
          ? sections
              .map(
                (section) => `
                  <section class="command-search-section">
                    <h3>${section.title}</h3>
                    <div class="search-command-grid">
                      ${section.items.map((item) => renderSearchCommand(level, item, challengeHidden)).join('')}
                    </div>
                  </section>
                `,
              )
              .join('')
          : `<div class="command-search-empty">没有找到匹配命令。换一个 Office 常用说法试试。</div>`
      }
    </div>
  `;
}

function commandSearchFlatResults(level) {
  return commandSearchSections(level).flatMap((section) => section.items);
}

function commandSearchSections(level) {
  const query = normalizeSearchText(state.commandSearchQuery);
  const pool = commandSearchPool(level);
  const challengeHidden = challengeJudgmentHidden(level);

  if (query) {
    const matches = pool
      .map((toolId) => ({ toolId, score: commandSearchScore(level, toolId, query, challengeHidden) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || tools[a.toolId].label.localeCompare(tools[b.toolId].label, 'zh-Hans'))
      .slice(0, 18)
      .map((item, index) => ({ ...item, index }));
    state.commandSearchIndex = clampSearchIndex(state.commandSearchIndex, matches.length);
    return [{ title: challengeHidden ? '可能匹配' : '搜索结果', items: matches }];
  }

  const recent = recentSearchTools(level);
  const recommended = recommendedSearchTools(level, recent, challengeHidden);
  const confusing = confusingSearchTools(level, [...recommended, ...recent]);
  const sections = [
    { title: challengeHidden ? '可能相关' : '推荐', tools: recommended },
    { title: '最近使用', tools: recent },
    { title: challengeHidden ? '需要判断' : '易混淆命令', tools: confusing },
  ]
    .map((section) => ({
      title: section.title,
      items: section.tools.map((toolId) => ({ toolId })),
    }))
    .filter((section) => section.items.length);

  let index = 0;
  sections.forEach((section) => {
    section.items = section.items.map((item) => ({ ...item, index: index++ }));
  });
  state.commandSearchIndex = clampSearchIndex(state.commandSearchIndex, index);
  return sections;
}

function commandSearchPool(level) {
  const contextualTools = contextualTabs(level, activeActions(level)).flatMap((tab) =>
    tab.groups.flatMap((group) => group.tools),
  );
  const similarTools = [...level.required.map(([toolId]) => toolId), ...level.tools].flatMap((toolId) =>
    similarRibbonCommands(level.track, toolId),
  );
  return [...new Set([...level.tools, ...level.required.map(([toolId]) => toolId), ...similarTools, ...contextualTools, ...allRibbonTools(level.track)])].filter(
    (toolId) => tools[toolId],
  );
}

function recentSearchTools(level) {
  return [
    ...new Set(
      levelSession(level).attempts
        .map((attempt) => attempt.toolId)
        .filter((toolId) => tools[toolId] && commandSearchPool(level).includes(toolId)),
    ),
  ].slice(0, 4);
}

function recommendedSearchTools(level, excluded = [], challengeHidden = false) {
  const active = activeActions(level);
  const blocked = new Set(excluded);
  const requiredTools = level.required.map(([toolId]) => toolId);
  const requiredSet = new Set(requiredTools);
  const supportTools = level.tools.filter((toolId) => !requiredSet.has(toolId));
  const seed = challengeHidden
    ? [...supportTools, ...confusingSearchTools(level, excluded), ...requiredTools]
    : [...requiredTools, ...level.tools];
  return [...new Set(seed)]
    .filter((toolId) => tools[toolId] && !blocked.has(toolId) && !active.has(toolId))
    .slice(0, 6);
}

function confusingSearchTools(level, excluded = []) {
  const blocked = new Set(excluded);
  const seed = [...level.required.map(([toolId]) => toolId), ...level.tools];
  const candidates = seed.flatMap((toolId) => similarRibbonCommands(level.track, toolId));
  return [...new Set(candidates)]
    .filter((toolId) => tools[toolId] && !blocked.has(toolId))
    .slice(0, 6);
}

function commandSearchScore(level, toolId, query, challengeHidden = false) {
  const tool = tools[toolId];
  const location = toolLocation(level.track, toolId);
  const haystacks = [
    tool.label,
    tool.command,
    shortcutKeys[toolId] || '',
    location.tab,
    location.group,
    challengeHidden ? '' : menuKindLabel(classifyAction(level, toolId)),
  ].map(normalizeSearchText);
  let score = 0;

  haystacks.forEach((text, index) => {
    if (!text) return;
    if (text === query) score = Math.max(score, 120 - index * 4);
    else if (text.startsWith(query)) score = Math.max(score, 95 - index * 4);
    else if (text.includes(query)) score = Math.max(score, 70 - index * 4);
  });

  if (!score) return 0;
  const actionType = classifyAction(level, toolId);
  if (level.required.some(([requiredId]) => requiredId === toolId)) score += challengeHidden ? 2 : 16;
  else if (actionType === 'support') score += challengeHidden ? 10 : 8;
  else if (actionType === 'utility') score += 3;
  else if (actionType === 'wrong') score -= challengeHidden ? 3 : 12;
  else if (actionType === 'distractor') score -= challengeHidden ? 1 : 6;
  if (state.ribbonTab === ribbonTabForTool(level.track, toolId)) score += 4;
  return score;
}

function renderSearchCommand(level, item, challengeHidden) {
  const toolId = item.toolId;
  const actionType = classifyAction(level, toolId);
  const location = toolLocation(level.track, toolId);
  const selected = item.index === state.commandSearchIndex;
  const kindText = challengeHidden ? '需要判断' : menuKindLabel(actionType);
  const locationText = challengeHidden ? '功能区中的相近命令' : `${location.tab} / ${location.group}`;
  const scoreText = Number.isFinite(item.score) && !challengeHidden ? ` · 匹配 ${Math.max(1, Math.round(item.score))}` : '';
  const visibleKind = challengeHidden ? 'unknown' : actionType;

  return `
    <button
      type="button"
      data-tool-id="${toolId}"
      class="search-command is-${visibleKind}${selected ? ' is-selected' : ''}${challengeHidden ? ' is-challenge' : ''}"
    >
      ${officeIconMarkup(toolId, 'is-search-icon')}
      <strong>${tools[toolId].label}</strong>
      <em>${locationText} · ${kindText}${scoreText}</em>
      <span class="search-command-badge">${kindText}</span>
    </button>
  `;
}

function ribbonTabForTool(track, toolId) {
  const tab = ribbonTabs[track].find((item) => item.groups.some((group) => group.tools.includes(toolId)));
  return tab?.id || '';
}

function normalizeSearchText(text) {
  return String(text || '').trim().toLowerCase().replace(/\s+/g, '');
}

function clampSearchIndex(index, length) {
  if (!length) return 0;
  return Math.min(Math.max(0, index), length - 1);
}

function focusCommandSearchInput(cursor) {
  requestAnimationFrame(() => {
    const input = dom.toolbar.querySelector('[data-command-search-input]');
    if (!input) return;
    input.focus();
    const position = Number.isFinite(cursor) ? cursor : input.value.length;
    input.setSelectionRange(position, position);
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function allRibbonTools(track) {
  return ribbonTabs[track].flatMap((tab) => tab.groups.flatMap((group) => group.tools));
}

function shouldRenderInlineGallery(groupLabel) {
  return ['样式', '主题', '切换到此幻灯片', '动画'].includes(groupLabel);
}

const INLINE_GALLERY_PAGE_SIZE = 4;

function inlineGalleryKey(level, groupLabel) {
  return `${level.id}:${groupLabel}`;
}

function inlineGallerySourceItems(groupLabel, level) {
  const items = inlineGalleryItems(groupLabel, level);
  return challengeJudgmentHidden(level) ? challengeMenuOptions(`gallery-${groupLabel}`, items) : items;
}

function inlineGalleryPageIndex(level, groupLabel, totalItems) {
  const pageCount = Math.max(1, Math.ceil(totalItems / INLINE_GALLERY_PAGE_SIZE));
  const key = inlineGalleryKey(level, groupLabel);
  const rawPage = Number.isFinite(state.inlineGalleryPages[key]) ? state.inlineGalleryPages[key] : 0;
  return ((rawPage % pageCount) + pageCount) % pageCount;
}

function scrollInlineGallery(groupLabel, direction) {
  if (!groupLabel) return;
  const level = currentLevel();
  const items = inlineGallerySourceItems(groupLabel, level);
  const pageCount = Math.max(1, Math.ceil(items.length / INLINE_GALLERY_PAGE_SIZE));
  const key = inlineGalleryKey(level, groupLabel);
  const currentPage = inlineGalleryPageIndex(level, groupLabel, items.length);
  const delta = direction === 'prev' ? -1 : 1;
  state.inlineGalleryPages[key] = (currentPage + delta + pageCount) % pageCount;
  recordExploration('panel', challengeJudgmentHidden(level) ? '图库浏览' : `${groupLabel}图库浏览`);
  persistProgress();
  render();
}

function inlineGalleryMarkup(groupLabel, level, active) {
  const challengeHidden = challengeJudgmentHidden(level);
  const items = inlineGallerySourceItems(groupLabel, level);
  const pageCount = Math.max(1, Math.ceil(items.length / INLINE_GALLERY_PAGE_SIZE));
  const currentPage = inlineGalleryPageIndex(level, groupLabel, items.length);
  const visibleItems = items.slice(currentPage * INLINE_GALLERY_PAGE_SIZE, (currentPage + 1) * INLINE_GALLERY_PAGE_SIZE);
  const activeItem = items.find((item) => active.has(item.toolId)) || items[0];
  const moreToolId = galleryMoreToolId(groupLabel, activeItem);

  return `
    <div class="ribbon-inline-gallery${challengeHidden ? ' is-challenge' : ''}" aria-label="${groupLabel}图库">
      <div class="inline-gallery-status">
        <span>${challengeHidden ? '需要判断' : activeItem?.label || groupLabel}</span>
        <em>${challengeHidden ? 'Gallery' : `${groupLabel} ${currentPage + 1}/${pageCount}`}</em>
      </div>
      <div class="inline-gallery-strip">
        ${visibleItems
          .map((item) => {
            const activeClass = active.has(item.toolId) ? ' is-active' : '';
            const kind = item.kind || classifyAction(level, item.toolId);
            const visibleKind = challengeHidden ? 'unknown' : kind;
            return `
              <button
                type="button"
                class="gallery-choice is-${visibleKind}${activeClass}${challengeHidden ? ' is-challenge' : ''}"
                data-tool-id="${item.toolId}"
                data-gallery-option="${item.label}"
                data-gallery-label="${item.label}"
                ${optionKindAttrs('inline-gallery', item.toolId, item.label, kind, challengeHidden, 'gallery')}
                aria-label="${item.label}"
              >
                <span class="keytip">${toolKeyTip(item.toolId)}</span>
                <i class="inline-gallery-preview ${item.preview || ''}" aria-hidden="true"></i>
                <strong>${item.label}</strong>
              </button>
            `;
          })
          .join('')}
      </div>
      <div class="inline-gallery-controls" aria-hidden="false">
        <button type="button" data-gallery-scroll="prev" data-gallery-group="${groupLabel}" title="上一组" aria-label="${groupLabel}上一组">⌃</button>
        <button type="button" data-gallery-scroll="next" data-gallery-group="${groupLabel}" title="下一组" aria-label="${groupLabel}下一组">⌄</button>
        <button type="button" class="is-more" data-menu-tool="${moreToolId}" title="更多 ${groupLabel}" aria-label="更多 ${groupLabel}">▾</button>
      </div>
    </div>
  `;
}

function galleryMoreToolId(groupLabel, activeItem) {
  if (groupLabel === '主题') return 'theme';
  if (groupLabel === '切换到此幻灯片') return 'transition';
  if (groupLabel === '动画') return 'animation';
  if (groupLabel === '样式') return 'heading';
  return activeItem?.toolId || 'zoom';
}

function inlineGalleryItems(groupLabel, level) {
  const common = {
    样式: [
      { label: '正文', toolId: 'clearFormat', kind: 'wrong', preview: 'is-plain' },
      { label: '无间隔', toolId: 'spacing', kind: 'ambiguous', preview: 'is-subtle' },
      { label: '标题 1', toolId: 'heading', preview: 'is-heading' },
      { label: '标题 2', toolId: 'title', preview: 'is-title' },
      { label: '副标题', toolId: 'title', kind: 'ambiguous', preview: 'is-subtitle' },
      { label: '强调', toolId: level.track === 'ppt' ? 'emphasis' : 'bold', preview: 'is-emphasis' },
      { label: '明显强调', toolId: level.track === 'ppt' ? 'emphasis' : 'bold', kind: 'support', preview: 'is-strong-emphasis' },
      { label: '引用', toolId: 'italic', kind: 'distractor', preview: 'is-quote' },
    ],
    主题: [
      { label: 'Office', toolId: 'theme', preview: 'is-office' },
      { label: '切片', toolId: 'colors', preview: 'is-slice' },
      { label: '离子', toolId: 'designIdeas', kind: 'wrong', preview: 'is-ion' },
      { label: '自然', toolId: 'master', kind: level.track === 'ppt' ? classifyAction(level, 'master') : 'distractor', preview: 'is-nature' },
      { label: '构面', toolId: 'theme', kind: 'ambiguous', preview: 'is-facet' },
      { label: '积分', toolId: 'colors', kind: 'support', preview: 'is-integral' },
      { label: '画廊', toolId: 'designIdeas', kind: 'wrong', preview: 'is-gallery-theme' },
      { label: '母版', toolId: 'master', kind: level.track === 'ppt' ? classifyAction(level, 'master') : 'distractor', preview: 'is-master-theme' },
    ],
    切换到此幻灯片: [
      { label: '无', toolId: 'fade', kind: 'ambiguous', preview: 'is-none' },
      { label: '淡化', toolId: 'fade', preview: 'is-fade' },
      { label: '平滑', toolId: 'morph', preview: 'is-morph' },
      { label: '推进', toolId: 'transition', preview: 'is-push' },
      { label: '擦除', toolId: 'transition', kind: 'distractor', preview: 'is-wipe' },
      { label: '分割', toolId: 'transition', kind: 'ambiguous', preview: 'is-split' },
      { label: '揭开', toolId: 'fade', kind: 'distractor', preview: 'is-reveal' },
      { label: '随机线条', toolId: 'transition', kind: 'wrong', preview: 'is-random' },
    ],
    动画: [
      { label: '出现', toolId: 'animation', preview: 'is-appear' },
      { label: '淡入', toolId: 'fade', kind: 'distractor', preview: 'is-fade' },
      { label: '飞入', toolId: 'animationPane', kind: 'utility', preview: 'is-fly' },
      { label: '擦除', toolId: 'animation', kind: 'ambiguous', preview: 'is-wipe' },
      { label: '浮入', toolId: 'animation', kind: 'support', preview: 'is-float' },
      { label: '缩放', toolId: 'zoom', kind: 'utility', preview: 'is-zoom' },
      { label: '强调', toolId: 'emphasis', kind: classifyAction(level, 'emphasis'), preview: 'is-emphasis' },
      { label: '动画窗格', toolId: 'animationPane', kind: 'utility', preview: 'is-pane' },
    ],
  };
  return common[groupLabel] || [];
}

function renderBackstage(level) {
  const appName = level.track === 'word' ? 'Word' : 'PowerPoint';
  const page = ['info', 'open', 'save', 'export', 'print', 'share', 'options'].includes(state.backstagePage)
    ? state.backstagePage
    : 'info';
  const navItems = [
    ['info', '信息', 'review'],
    ['open', '打开', 'open'],
    ['save', '保存', 'save'],
    ['export', '导出', 'exportFile'],
    ['print', '打印', 'presenter'],
    ['share', '共享', 'comments'],
    ['options', '选项', 'zoom'],
  ];

  return `
    <div class="backstage-view is-${level.track}" aria-label="${appName} 文件后台视图">
      <nav class="backstage-nav" aria-label="文件菜单">
        <button type="button" class="backstage-back-button" data-backstage-close title="返回文档">
          <span aria-hidden="true">←</span>
          <strong>返回</strong>
        </button>
        <div class="backstage-app-lockup">
          <span>${level.track === 'word' ? 'W' : 'P'}</span>
          <strong>${appName}</strong>
        </div>
        ${navItems
          .map(
            ([id, label, iconTool]) => `
              <button type="button" class="backstage-nav-item${page === id ? ' is-active' : ''}" data-backstage-page="${id}">
                ${officeIconMarkup(iconTool, 'is-backstage-nav-icon')}
                <span>${label}</span>
              </button>
            `,
          )
          .join('')}
      </nav>
      <main class="backstage-main" aria-live="polite">
        ${renderBackstagePage(level, page)}
      </main>
    </div>
  `;
}

function renderBackstagePage(level, page) {
  if (page === 'open') return renderBackstageOpen(level);
  if (page === 'save') return renderBackstageSave(level);
  if (page === 'export') return renderBackstageExport(level);
  if (page === 'print') return renderBackstagePrint(level);
  if (page === 'share') return renderBackstageShare(level);
  if (page === 'options') return renderBackstageOptions(level);
  return renderBackstageInfo(level);
}

function backstageDocumentName(level) {
  return level.track === 'word' ? '练习文档.docx' : '练习演示文稿.pptx';
}

function renderBackstageInfo(level) {
  const appName = level.track === 'word' ? 'Word' : 'PowerPoint';
  const docName = backstageDocumentName(level);
  const cards = [
    ['review', '保护文档', '控制谁可以更改内容'],
    ['find', '检查问题', '检查可访问性、兼容性和隐藏信息'],
    ['save', '管理文档', '查看版本、恢复和保存副本'],
  ];

  return `
    <section class="backstage-page is-info">
      <header class="backstage-page-header">
        <p class="backstage-kicker">${appName}</p>
        <h3>${docName}</h3>
        <p>查看文件状态、保护设置、检查问题和文档属性。后台页中的操作也会进入练习评分。</p>
      </header>
      <div class="backstage-info-layout">
        <div class="backstage-card-grid">
          ${cards
            .map(
              ([toolId, title, desc]) => `
                <button type="button" class="backstage-info-card" data-tool-id="${toolId}">
                  ${officeIconMarkup(toolId, 'is-backstage-card-icon')}
                  <strong>${title}</strong>
                  <span>${desc}</span>
                </button>
              `,
            )
            .join('')}
        </div>
        <aside class="backstage-properties" aria-label="属性">
          <h4>属性</h4>
          <dl>
            <div><dt>大小</dt><dd>${level.track === 'word' ? '186 KB' : '2.4 MB'}</dd></div>
            <div><dt>页数</dt><dd>${level.track === 'word' ? '1 页' : '4 张幻灯片'}</dd></div>
            <div><dt>标题</dt><dd>${level.title}</dd></div>
            <div><dt>作者</dt><dd>CY</dd></div>
            <div><dt>上次修改</dt><dd>今天 12:30</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  `;
}

function renderBackstageOpen(level) {
  const recent = [
    ['课程练习模板', '本机 / Office Quest', '刚刚'],
    ['上一关草稿', '最近 / 自动恢复', '10 分钟前'],
    [`${level.track === 'word' ? 'Word' : 'PPT'} 示例文件`, '示例 / 练习库', '昨天'],
  ];

  return `
    <section class="backstage-page is-open">
      <header class="backstage-page-header">
        <p class="backstage-kicker">打开</p>
        <h3>最近</h3>
        <p>选择最近文件、固定常用模板，或浏览本地位置。</p>
      </header>
      <div class="backstage-open-layout">
        <div class="recent-file-list" aria-label="最近文件">
          ${recent
            .map(
              ([name, path, time]) => `
                <button type="button" class="recent-file-row" data-tool-id="open">
                  ${officeIconMarkup(level.track === 'word' ? 'heading' : 'layout', 'is-recent-file-icon')}
                  <strong>${name}</strong>
                  <span>${path}</span>
                  <em>${time}</em>
                  <b aria-hidden="true">⌖</b>
                </button>
              `,
            )
            .join('')}
        </div>
        <aside class="backstage-location-list">
          <button type="button" data-tool-id="open">${officeIconMarkup('open')}浏览</button>
          <button type="button" data-tool-id="open">${officeIconMarkup('save')}OneDrive</button>
          <button type="button" data-tool-id="open">${officeIconMarkup('open')}此电脑</button>
        </aside>
      </div>
    </section>
  `;
}

function renderBackstageSave(level) {
  return `
    <section class="backstage-page">
      <header class="backstage-page-header">
        <p class="backstage-kicker">保存</p>
        <h3>${backstageDocumentName(level)}</h3>
        <p>保存当前练习状态，或另存为副本继续实验。</p>
      </header>
      <div class="backstage-action-grid">
        <button type="button" data-tool-id="save">${officeIconMarkup('save', 'is-backstage-card-icon')}<strong>保存</strong><span>保留当前文件名和位置</span></button>
        <button type="button" data-tool-id="exportFile">${officeIconMarkup('exportFile', 'is-backstage-card-icon')}<strong>另存为</strong><span>创建一个新的练习副本</span></button>
        <button type="button" data-tool-id="open">${officeIconMarkup('open', 'is-backstage-card-icon')}<strong>浏览位置</strong><span>选择本地文件夹</span></button>
      </div>
    </section>
  `;
}

function renderBackstageExport(level) {
  const exportItems =
    level.track === 'word'
      ? [['exportFile', '创建 PDF/XPS', '生成适合交付的只读副本'], ['copy', '更改文件类型', '保留版式或导出纯文本']]
      : [['exportFile', '创建 PDF/XPS', '导出演示稿快照'], ['presenter', '创建视频', '模拟导出带计时的视频']];

  return `
    <section class="backstage-page">
      <header class="backstage-page-header">
        <p class="backstage-kicker">导出</p>
        <h3>创建副本</h3>
        <p>选择导出格式。导出类命令属于工具操作，会轻微影响本关分数。</p>
      </header>
      <div class="backstage-action-grid">
        ${exportItems
          .map(
            ([toolId, title, desc]) => `
              <button type="button" data-tool-id="${toolId}">
                ${officeIconMarkup(toolId, 'is-backstage-card-icon')}
                <strong>${title}</strong>
                <span>${desc}</span>
              </button>
            `,
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderBackstagePrint(level) {
  return `
    <section class="backstage-page is-print">
      <header class="backstage-page-header">
        <p class="backstage-kicker">打印</p>
        <h3>打印预览</h3>
        <p>模拟 Office 打印后台页，包含设置列和页面预览。</p>
      </header>
      <div class="backstage-print-layout">
        <div class="print-settings">
          <button type="button" data-tool-id="presenter">${officeIconMarkup('presenter')}打印</button>
          <button type="button" data-tool-id="zoom">份数 1</button>
          <button type="button" data-tool-id="pageMargins">普通边距</button>
          <button type="button" data-tool-id="orientation">${level.track === 'word' ? '纵向' : '整页幻灯片'}</button>
        </div>
        <div class="print-preview-sheet">
          <span></span>
          <strong>${level.track === 'word' ? 'A4' : '16:9'}</strong>
        </div>
      </div>
    </section>
  `;
}

function renderBackstageShare(level) {
  const challengeHidden = challengeJudgmentHidden(level);
  return `
    <section class="backstage-page">
      <header class="backstage-page-header">
        <p class="backstage-kicker">共享</p>
        <h3>与他人协作</h3>
        <p>${challengeHidden ? '模拟共享、批注和审阅入口。挑战模式下请自行判断这些入口是否服务当前目标。' : '模拟共享、批注和审阅入口。部分入口在挑战中属于干扰或高风险操作。'}</p>
      </header>
      <div class="backstage-action-grid">
        <button type="button" data-tool-id="review">${officeIconMarkup('review', 'is-backstage-card-icon')}<strong>共享链接</strong><span>邀请他人查看或编辑</span></button>
        <button type="button" data-tool-id="comments">${officeIconMarkup('comments', 'is-backstage-card-icon')}<strong>管理批注</strong><span>查看协作反馈</span></button>
        <button type="button" data-tool-id="exportFile">${officeIconMarkup('exportFile', 'is-backstage-card-icon')}<strong>发送副本</strong><span>导出并发送文件</span></button>
      </div>
    </section>
  `;
}

function renderBackstageOptions(level) {
  const appName = level.track === 'word' ? 'Word' : 'PowerPoint';
  return `
    <section class="backstage-page">
      <header class="backstage-page-header">
        <p class="backstage-kicker">选项</p>
        <h3>${appName} 选项</h3>
        <p>模拟常规、校对、保存、语言和功能区自定义设置。</p>
      </header>
      <div class="backstage-option-list">
        ${['常规', '校对', '保存', '语言', '自定义功能区', '快速访问工具栏'].map((label) => `<button type="button" data-tool-id="zoom">${label}<span>›</span></button>`).join('')}
      </div>
    </section>
  `;
}

function renderMenuPopover(toolId) {
  if (!toolId || !tools[toolId]) return '';
  const popoverKind = menuPopoverKind(toolId);
  const style = `left:${state.menuAnchor.x}px; top:${state.menuAnchor.y}px;`;
  const challengeHidden = challengeJudgmentHidden(currentLevel());
  const options = challengeHidden ? challengeMenuOptions(toolId, menuOptions(toolId)) : menuOptions(toolId);

  return `
    <div class="ribbon-menu-popover ${popoverKind}${challengeHidden ? ' is-challenge' : ''}" style="${style}" role="menu" aria-label="${tools[toolId].label}下拉菜单">
      <div class="menu-popover-title">
        <strong>${tools[toolId].label}</strong>
        <span>${challengeHidden ? '挑战模式隐藏选项判断' : '单击应用，悬停用于判断'}</span>
      </div>
      ${menuContentMarkup(toolId, options, popoverKind, challengeHidden)}
    </div>
  `;
}

function menuContentMarkup(toolId, options, popoverKind, challengeHidden = false) {
  if (toolId === 'table') return tablePickerMarkup(toolId, challengeHidden);
  if (popoverKind === 'is-color-menu') return colorPaletteMarkup(toolId, challengeHidden);
  if (popoverKind === 'is-gallery-menu') return galleryMenuMarkup(toolId, options, challengeHidden);
  return commandMenuMarkup(toolId, options, challengeHidden);
}

function challengeMenuOptions(toolId, options) {
  if (toolId === 'table') return options;
  const level = currentLevel();
  const session = levelSession(level);
  const challengeSeed = session.challenge.enabled ? session.challenge.startedAt || session.challenge.timeLimitSeconds : '';
  const seed = `${level.id}:${toolId}:${challengeSeed}`;
  return [...options].sort((a, b) => stableOptionRank(seed, a.label) - stableOptionRank(seed, b.label));
}

function stableOptionRank(seed, label) {
  let hash = 0;
  const text = `${seed}:${label}`;
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash * 31 + text.charCodeAt(index)) % 9973;
  }
  return hash;
}

function menuPopoverKind(toolId) {
  if (['fontColor', 'highlightColor', 'colors', 'pictureBorder', 'shapeFill', 'tableShading'].includes(toolId)) {
    return 'is-color-menu';
  }
  if (toolId === 'table') return 'is-table-menu';
  if (['heading', 'theme', 'transition', 'animation', 'chartStyle'].includes(toolId)) return 'is-gallery-menu';
  return 'is-command-menu';
}

function menuWidthForTool(toolId) {
  const kind = menuPopoverKind(toolId);
  if (kind === 'is-color-menu') return 312;
  if (kind === 'is-table-menu') return 332;
  if (kind === 'is-gallery-menu') return 476;
  return 360;
}

function menuOptionMarkup(toolId, option, popoverKind, challengeHidden = false) {
  const optionKind = menuOptionKind(toolId, option);
  const visibleKind = challengeHidden ? 'unknown' : optionKind;
  const className = option.swatch ? 'menu-swatch' : `menu-option ${popoverKind}`;
  const preview =
    popoverKind === 'is-table-menu'
      ? `<strong class="table-grid-preview">${Array.from({ length: 16 }, () => '<i></i>').join('')}</strong>`
      : option.swatch
        ? `<span style="background:${option.swatch}"></span>`
        : popoverKind === 'is-gallery-menu'
          ? `<strong class="gallery-preview"><i></i><i></i><i></i></strong>`
          : officeIconMarkup(toolId, 'is-menu-icon');

  return `
    <button
      type="button"
      class="${className} is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}"
      data-tool-id="${toolId}"
      data-menu-option="${option.label}"
      data-menu-label="${option.label}"
      ${optionKindAttrs('menu', toolId, option.label, optionKind, challengeHidden)}
      title="${option.label}"
    >
      ${preview}
      <em>${option.label}</em>
      <small>${judgmentLabel(optionKind, challengeHidden)}</small>
    </button>
  `;
}

function commandMenuMarkup(toolId, options, challengeHidden = false) {
  const commandOptions = challengeHidden ? challengeMenuOptions(`${toolId}-command`, options) : options;
  return `
    <div class="command-menu-panel" role="group" aria-label="${tools[toolId].label}命令菜单">
      <div class="command-menu-list">
        ${commandOptions.map((option) => commandMenuRowMarkup(toolId, option, challengeHidden)).join('')}
      </div>
      <div class="command-menu-footer">
        ${commandMenuRowMarkup(toolId, { label: `${tools[toolId].label}选项...`, icon: '⋯', kind: 'ambiguous' }, challengeHidden)}
      </div>
    </div>
  `;
}

function commandMenuRowMarkup(toolId, option, challengeHidden = false) {
  const targetToolId = option.toolId || toolId;
  const optionKind = menuOptionKind(targetToolId, option);
  const visibleKind = challengeHidden ? 'unknown' : optionKind;
  const previewText = option.icon || tools[targetToolId]?.icon || tools[toolId]?.icon || '•';
  return `
    <button
      type="button"
      class="command-menu-row is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}"
      data-tool-id="${targetToolId}"
      data-menu-option="${option.label}"
      data-menu-label="${option.label}"
      ${optionKindAttrs('command-menu', targetToolId, option.label, optionKind, challengeHidden)}
      title="${option.label}"
    >
      <span class="command-menu-icon" aria-hidden="true">${previewText}</span>
      <strong>${option.label}</strong>
      <em>${commandMenuHint(toolId, option)}</em>
      <small>${judgmentLabel(optionKind, challengeHidden)}</small>
    </button>
  `;
}

function commandMenuHint(toolId, option) {
  if (toolId === 'fontFamily') return '字体';
  if (toolId === 'fontSize') return '字号';
  if (toolId === 'bullets') return '项目符号库';
  if (toolId === 'numbers') return '编号库';
  if (toolId === 'lineSpacing') return '段落间距';
  if (toolId === 'paste') return '粘贴选项';
  if (toolId === 'image') return '插入来源';
  if (toolId === 'shapes') return '形状库';
  return option.desc || '更多命令';
}

function colorPaletteMarkup(toolId, challengeHidden = false) {
  const sections = colorMenuSections(toolId).map((section) => ({
    ...section,
    items: challengeHidden ? challengeMenuOptions(`${toolId}-${section.label}`, section.items) : section.items,
  }));

  return `
    <div class="color-menu-panel" role="group" aria-label="${tools[toolId].label}颜色面板">
      ${sections
        .map(
          (section) => `
            <section class="color-menu-section">
              <h3>${section.label}</h3>
              <div class="${section.kind === 'theme' ? 'theme-color-grid' : 'standard-color-grid'}">
                ${section.items.map((item) => colorSwatchMarkup(toolId, item, challengeHidden)).join('')}
              </div>
            </section>
          `,
        )
        .join('')}
      <div class="color-menu-actions">
        ${colorActionMarkup(toolId, { label: '取色器', swatch: 'linear-gradient(135deg, #185abd, #b7472a, #f4bd50)', kind: 'utility' }, challengeHidden)}
        ${colorActionMarkup(toolId, { label: '其他颜色...', swatch: 'conic-gradient(#185abd, #b7472a, #2f7d52, #f4bd50, #185abd)', kind: 'ambiguous' }, challengeHidden)}
      </div>
    </div>
  `;
}

function colorSwatchMarkup(toolId, item, challengeHidden = false) {
  const kind = item.kind || menuOptionKind(toolId, item);
  const visibleKind = challengeHidden ? 'unknown' : kind;
  return `
    <button
      type="button"
      class="color-swatch is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}"
      data-tool-id="${toolId}"
      data-menu-option="${item.label}"
      data-menu-label="${item.label}"
      ${optionKindAttrs('color', toolId, item.label, kind, challengeHidden)}
      title="${item.label}"
      style="--swatch:${item.swatch};"
    >
      <span aria-hidden="true"></span>
      <em>${item.label}</em>
      <small>${judgmentLabel(kind, challengeHidden)}</small>
    </button>
  `;
}

function colorActionMarkup(toolId, item, challengeHidden = false) {
  const kind = item.kind || menuOptionKind(toolId, item);
  const visibleKind = challengeHidden ? 'unknown' : kind;
  return `
    <button
      type="button"
      class="color-action is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}"
      data-tool-id="${toolId}"
      data-menu-option="${item.label}"
      data-menu-label="${item.label}"
      ${optionKindAttrs('color-action', toolId, item.label, kind, challengeHidden)}
      title="${item.label}"
    >
      <span style="background:${item.swatch}" aria-hidden="true"></span>
      <strong>${item.label}</strong>
      <small>${judgmentLabel(kind, challengeHidden)}</small>
    </button>
  `;
}

function colorMenuSections(toolId) {
  const automatic =
    toolId === 'highlightColor' || toolId === 'tableShading'
      ? [{ label: '无颜色', swatch: '#ffffff', kind: 'ambiguous' }]
      : [{ label: '自动', swatch: '#111827', kind: classifyAction(currentLevel(), toolId) }];
  const themeColors = [
    ['文本/背景 深色 1', '#111827'],
    ['文本/背景 浅色 1', '#ffffff'],
    ['强调文字 1', '#185abd'],
    ['强调文字 2', '#b7472a'],
    ['强调文字 3', '#2f7d52'],
    ['强调文字 4', '#7c3aed'],
    ['强调文字 5', '#d97706'],
    ['强调文字 6', '#0f766e'],
    ['浅色 40%', '#dbeafe'],
    ['深色 25%', '#1f4e79'],
  ].map(([label, swatch]) => ({ label, swatch }));
  const standardColors = [
    ['深红色', '#7f1d1d'],
    ['红色', '#c43e3e'],
    ['橙色', '#f97316'],
    ['黄色', '#fff176'],
    ['浅绿', '#86efac'],
    ['绿色', '#2f7d52'],
    ['青色', '#9be7ff'],
    ['蓝色', '#185abd'],
    ['紫色', '#7c3aed'],
    ['黑色', '#111827'],
  ].map(([label, swatch]) => ({ label, swatch }));

  return [
    { label: toolId === 'fontColor' ? '自动颜色' : '当前选择', kind: 'single', items: automatic },
    { label: '主题颜色', kind: 'theme', items: themeColors },
    { label: '标准色', kind: 'standard', items: standardColors },
  ];
}

function galleryMenuMarkup(toolId, options, challengeHidden = false) {
  const sections = galleryMenuSections(toolId, options, challengeHidden);
  return `
    <div class="gallery-menu-panel" role="group" aria-label="${tools[toolId].label}图库">
      ${sections
        .map(
          (section) => `
            <section class="gallery-menu-section">
              <h3>${section.label}</h3>
              <div class="gallery-menu-grid">
                ${section.items.map((item) => galleryMenuTileMarkup(toolId, item, challengeHidden)).join('')}
              </div>
            </section>
          `,
        )
        .join('')}
      <div class="gallery-menu-footer">
        ${galleryMenuCommandMarkup(toolId, { label: '浏览更多...', kind: 'utility' }, challengeHidden)}
        ${galleryMenuCommandMarkup(toolId, { label: '重置图库', kind: 'ambiguous' }, challengeHidden)}
      </div>
    </div>
  `;
}

function galleryMenuSections(toolId, options, challengeHidden = false) {
  const primary = challengeHidden ? challengeMenuOptions(`${toolId}-gallery`, options) : options;
  const extra =
    toolId === 'heading'
      ? [
          { label: '创建样式...', toolId: 'heading', icon: '+', kind: 'ambiguous' },
          { label: '应用样式窗格', toolId: 'review', icon: '▤', kind: 'utility' },
          { label: '清除格式', toolId: 'clearFormat', icon: 'Tx', kind: 'wrong' },
        ]
      : toolId === 'theme'
      ? [
          { label: 'Office 2013-2022', toolId: 'theme', icon: '▧', kind: 'utility' },
          { label: '浏览主题...', toolId: 'open', icon: '…', kind: 'ambiguous' },
        ]
      : toolId === 'transition'
        ? [
            { label: '声音', toolId: 'speaker', icon: '♪', kind: 'distractor' },
            { label: '全部应用', toolId: 'transition', icon: '⇉', kind: 'ambiguous' },
          ]
        : toolId === 'animation'
          ? [
              { label: '效果选项', toolId: 'animation', icon: '⚙', kind: 'support' },
              { label: '动画窗格', toolId: 'animationPane', icon: '▤', kind: classifyAction(currentLevel(), 'animationPane') },
            ]
          : [
              { label: '更改颜色', toolId: 'colors', icon: '▥', kind: classifyAction(currentLevel(), 'colors') },
              { label: '快速布局', toolId: 'chartLayout', icon: '▦', kind: classifyAction(currentLevel(), 'chartLayout') },
            ];

  return [
    { label: toolId === 'theme' ? '此文档中的主题' : '常用选项', items: primary },
    { label: '更多命令', items: challengeHidden ? challengeMenuOptions(`${toolId}-extra`, extra) : extra },
  ];
}

function galleryMenuTileMarkup(toolId, item, challengeHidden = false) {
  const kind = item.kind || menuOptionKind(toolId, item);
  const visibleKind = challengeHidden ? 'unknown' : kind;
  const targetToolId = item.toolId || toolId;
  return `
    <button
      type="button"
      class="gallery-menu-tile is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}"
      data-tool-id="${targetToolId}"
      data-menu-option="${item.label}"
      data-menu-label="${item.label}"
      ${optionKindAttrs('gallery-menu', targetToolId, item.label, kind, challengeHidden)}
      title="${item.label}"
    >
      <span class="gallery-menu-preview ${galleryMenuPreviewClass(item.label)}" aria-hidden="true"><i></i><i></i><i></i></span>
      <strong>${item.label}</strong>
      <small>${judgmentLabel(kind, challengeHidden)}</small>
    </button>
  `;
}

function galleryMenuCommandMarkup(toolId, item, challengeHidden = false) {
  const kind = item.kind || menuOptionKind(toolId, item);
  const visibleKind = challengeHidden ? 'unknown' : kind;
  const targetToolId = item.toolId || toolId;
  return `
    <button
      type="button"
      class="gallery-menu-command is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}"
      data-tool-id="${targetToolId}"
      data-menu-option="${item.label}"
      data-menu-label="${item.label}"
      ${optionKindAttrs('gallery-command', targetToolId, item.label, kind, challengeHidden)}
    >
      <span>${item.icon || '⌄'}</span>
      <strong>${item.label}</strong>
      <small>${judgmentLabel(kind, challengeHidden)}</small>
    </button>
  `;
}

function galleryMenuPreviewClass(label) {
  const normalized = String(label || '').toLowerCase();
  if (/office|蓝|淡化|淡入|出现|图表|标题 1|标题1/.test(normalized)) return 'is-blue';
  if (/切片|红|橙|推进|擦除|强调/.test(normalized)) return 'is-warm';
  if (/自然|绿|平滑|飞入|副标题/.test(normalized)) return 'is-green';
  if (/离子|紫|效果|动画|引用|样式/.test(normalized)) return 'is-violet';
  if (/无|重置/.test(normalized)) return 'is-plain';
  return 'is-blue';
}

function tablePickerMarkup(toolId, challengeHidden = false) {
  const cells = [];
  for (let row = 1; row <= 8; row += 1) {
    for (let col = 1; col <= 10; col += 1) {
      const label = `${col} x ${row} 表格`;
      const kind = col <= 4 && row <= 4 ? 'support' : 'ambiguous';
      const visibleKind = challengeHidden ? 'unknown' : kind;
      cells.push(`
        <button
          type="button"
          class="table-picker-cell is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}"
          data-tool-id="${toolId}"
          data-menu-option="${label}"
          data-menu-label="${label}"
          ${optionKindAttrs('table-cell', toolId, label, kind, challengeHidden)}
          title="${label}"
          style="--table-col:${col}; --table-row:${row};"
        >
          <span></span>
        </button>
      `);
    }
  }
  const commands = [
    { label: '插入表格...', toolId, kind: 'support', icon: '▦' },
    { label: '绘制表格', toolId, kind: 'ambiguous', icon: '✎' },
    { label: 'Excel 电子表格', toolId: 'chart', kind: 'distractor', icon: 'X' },
    { label: '快速表格', toolId, kind: 'distractor', icon: '▤' },
  ];

  return `
    <div class="table-picker-panel${challengeHidden ? ' is-challenge' : ''}">
      <h3>插入表格</h3>
      <div class="table-picker-grid" aria-label="选择表格尺寸">
        ${cells.join('')}
      </div>
      <div class="table-picker-caption">悬停判断尺寸，单击插入表格</div>
      <div class="table-command-list">
        ${commands
          .map((item) => {
            const visibleKind = challengeHidden ? 'unknown' : item.kind;
            return `
              <button
                type="button"
                class="table-command is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}"
                data-tool-id="${item.toolId}"
                data-menu-option="${item.label}"
                data-menu-label="${item.label}"
                ${optionKindAttrs('table-command', item.toolId, item.label, item.kind, challengeHidden)}
              >
                <span>${item.icon}</span>
                <strong>${item.label}</strong>
                <small>${judgmentLabel(item.kind, challengeHidden)}</small>
              </button>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function menuOptionKind(toolId, option) {
  if (option.kind) return option.kind;
  const label = option.label || '';
  if (wrongTools.has(toolId)) return 'wrong';
  if (utilityTools.has(toolId)) return 'utility';
  if (/更多|高级|联机|重置|删除|无颜色|无$/.test(label)) return 'ambiguous';
  if (/只保留文本|快速|自然|推进|擦除|流程图/.test(label)) return 'distractor';
  return classifyAction(currentLevel(), toolId);
}

function menuKindLabel(kind) {
  return {
    correct: '目标',
    support: '辅助',
    utility: '工具',
    ambiguous: '模糊',
    distractor: '干扰',
    wrong: '高风险',
  }[kind] || '选项';
}

function challengeJudgmentHidden(level = currentLevel()) {
  const session = levelSession(level);
  return session.challenge.enabled && !session.challenge.failed && !isLevelComplete(level);
}

function judgmentLabel(kind, hidden = false) {
  return hidden ? '需要判断' : menuKindLabel(kind);
}

function menuOptions(toolId) {
  const fallback = [
    { label: '默认' },
    { label: '更多选项' },
    { label: '高级设置' },
  ];

  return {
    paste: [
      { label: '保留源格式', icon: '▤' },
      { label: '合并格式', icon: '▥' },
      { label: '只保留文本', icon: 'T' },
    ],
    fontFamily: ['等线', '宋体', '微软雅黑', 'Aptos'].map((label) => ({ label, icon: 'Aa' })),
    fontSize: ['9', '10.5', '12', '16', '24'].map((label) => ({ label, icon: label })),
    fontColor: [
      { label: '蓝色', swatch: '#185abd' },
      { label: '红色', swatch: '#c43e3e' },
      { label: '绿色', swatch: '#2f7d52' },
      { label: '黑色', swatch: '#111827' },
    ],
    highlightColor: [
      { label: '黄色', swatch: '#fff176' },
      { label: '青色', swatch: '#9be7ff' },
      { label: '粉色', swatch: '#ffc1d6' },
      { label: '无颜色', swatch: '#ffffff' },
    ],
    bullets: ['圆点', '方块', '短横线', '无'].map((label) => ({ label, icon: '•' })),
    numbers: ['1 2 3', 'A B C', '一 二 三'].map((label) => ({ label, icon: '1.' })),
    lineSpacing: ['1.0', '1.15', '1.5', '2.0'].map((label) => ({ label, icon: '↕' })),
    table: ['2 x 2', '3 x 3', '4 x 4', '快速表格'].map((label) => ({ label, icon: '▦' })),
    image: ['此设备', '库存图片', '联机图片'].map((label) => ({ label, icon: '▧' })),
    shapes: ['矩形', '圆形', '箭头', '流程图'].map((label) => ({ label, icon: '◇' })),
    heading: [
      { label: '标题 1', toolId: 'heading', icon: 'H1' },
      { label: '标题 2', toolId: 'title', icon: 'H2', kind: 'ambiguous' },
      { label: '副标题', toolId: 'title', icon: 'T', kind: 'ambiguous' },
      { label: '强调', toolId: currentLevel().track === 'ppt' ? 'emphasis' : 'bold', icon: '!' },
      { label: '清除样式', toolId: 'clearFormat', icon: 'Tx', kind: 'wrong' },
      { label: '样式检查器', toolId: 'review', icon: '✓', kind: 'utility' },
    ],
    theme: ['Office', '切片', '离子', '自然'].map((label) => ({ label, icon: '▨' })),
    colors: [
      { label: '蓝色系', swatch: '#185abd' },
      { label: '橙色系', swatch: '#b7472a' },
      { label: '绿色系', swatch: '#2f7d52' },
    ],
    transition: ['无', '淡化', '平滑', '推进'].map((label) => ({ label, icon: '⇄' })),
    animation: ['出现', '淡入', '飞入', '擦除'].map((label) => ({ label, icon: '▶' })),
  }[toolId] || fallback;
}

function tabKeyTip(tabId) {
  const keyTips = {
    file: 'F',
    home: 'H',
    insert: 'N',
    layout: 'P',
    references: 'S',
    review: 'R',
    view: 'W',
    design: 'G',
    transitions: 'K',
    animations: 'A',
    slideshow: 'S',
    'picture-format': 'PF',
    'table-design': 'TD',
    'table-layout-context': 'TL',
    'chart-design': 'CD',
    'chart-format': 'CF',
    'shape-format': 'SF',
  };
  return keyTips[tabId] || tabId.slice(0, 1).toUpperCase();
}

function toolKeyTip(toolId) {
  const explicit = {
    paste: 'V',
    cut: 'X',
    copy: 'C',
    fontFamily: 'FF',
    fontSize: 'FS',
    bold: '1',
    italic: '2',
    underline: '3',
    strikethrough: '4',
    emphasis: '5',
    clearFormat: 'CF',
    fontColor: 'FC',
    highlightColor: 'HC',
    bullets: 'B',
    numbers: 'N',
    indent: 'I',
    lineSpacing: 'LS',
    spacing: 'PS',
    align: 'AL',
    alignLeft: 'AL',
    alignCenter: 'AC',
    alignRight: 'AR',
    title: 'ST',
    heading: 'H1',
    table: 'T',
    image: 'P',
    chart: 'C',
    animation: 'A',
    transition: 'T',
  };
  return explicit[toolId] || tools[toolId].command.slice(0, 2).toUpperCase();
}

function renderWorkspace(level, active) {
  if (state.ribbonTab === 'file') {
    dom.workspace.innerHTML = `
      <div class="office-work-area is-${level.track} is-backstage-mode">
        ${renderBackstage(level)}
      </div>
    `;
    return;
  }

  const renderActive = previewActions(active);
  const classNames = [...renderActive].map((toolId) => `has-${toolId}`).join(' ');
  const selectionClass = objectSelectionClass(level, renderActive);
  const preview = level.track === 'word' ? wordEditorShell(classNames, renderActive, selectionClass) : pptEditorShell(classNames, renderActive, selectionClass);
  const taskPaneVisible = shouldShowTaskPane(level, renderActive);
  dom.workspace.innerHTML = `
    <div class="office-work-area is-${level.track}${taskPaneVisible ? ' has-task-pane' : ''}${state.previewToolId ? ' is-previewing-menu' : ''}">
      ${renderMenuPreviewBadge()}
      ${renderScreenTip(level, 'workspace')}
      ${renderMiniToolbar(level, active)}
      ${renderContextMenu(level)}
      ${renderRibbonDialog(level)}
      ${preview}
      ${renderFullscreenExit()}
      ${taskPaneVisible ? renderTaskPane(level, active) : ''}
    </div>
  `;
}

function renderFullscreenExit() {
  if (!state.workspaceFullscreen) return '';
  return `
    <button class="fullscreen-exit-button" type="button" data-workspace-fullscreen-close aria-label="退出全屏操作">
      退出全屏
    </button>
  `;
}

function renderRibbonDialog(level) {
  if (!state.ribbonDialog) return '';
  const { groupLabel, toolId } = state.ribbonDialog;
  const profile = dialogProfile(level, groupLabel, toolId);
  const activeTab = profile.tabs.includes(state.ribbonDialog.activeTab) ? state.ribbonDialog.activeTab : profile.tabs[0];
  const options = dialogTabOptions(level, profile, activeTab);
  const challengeHidden = challengeJudgmentHidden(level);

  return `
    <div class="ribbon-dialog-backdrop" role="dialog" aria-modal="true" aria-label="${profile.title}">
      <section class="ribbon-dialog is-${level.track}${challengeHidden ? ' is-challenge' : ''}">
        <header>
          <strong>${profile.title}</strong>
          <button type="button" data-dialog-close aria-label="关闭">×</button>
        </header>
        <div class="dialog-tabs" role="tablist" aria-label="${profile.title}选项卡">
          ${profile.tabs
            .map(
              (tab) => `
                <button
                  type="button"
                  class="${tab === activeTab ? 'is-active' : ''}"
                  data-dialog-tab="${tab}"
                  role="tab"
                  aria-selected="${tab === activeTab}"
                >
                  ${tab}
                </button>
              `,
            )
            .join('')}
        </div>
        <div class="dialog-body">
          <div class="dialog-settings-pane">
            <p class="dialog-tab-hint">${dialogTabHint(activeTab, challengeHidden)}</p>
            ${dialogFieldSetMarkup(profile, activeTab)}
            <div class="dialog-option-grid">
              ${options
                .map((option) => {
                  const visibleKind = challengeHidden ? 'unknown' : option.kind;
                  return `
                    <button
                      type="button"
                      class="dialog-option is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}"
                      data-dialog-option
                      data-tool-id="${option.toolId}"
                      data-dialog-label="${option.label}"
                      ${optionKindAttrs('dialog-option', option.toolId, option.label, option.kind, challengeHidden, 'dialog')}
                    >
                      ${officeIconMarkup(option.toolId, 'is-dialog-icon')}
                      <strong>${option.label}</strong>
                      <span>${dialogOptionDescription(option, challengeHidden)}</span>
                      <em>${judgmentLabel(option.kind, challengeHidden)}</em>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
          <aside class="dialog-preview-pane" aria-label="${profile.title}预览">
            <strong>预览</strong>
            <div class="dialog-preview-surface is-${level.track}">
              <span></span>
              <i></i>
              <em>${profile.title}</em>
            </div>
            <small>${challengeHidden ? '挑战模式隐藏选项判断' : '单击选项后才应用到当前关卡'}</small>
          </aside>
        </div>
        <footer>
          <button type="button" data-dialog-option data-tool-id="zoom" data-dialog-label="设为默认值" ${optionKindAttrs('dialog-default', 'zoom', '设为默认值', 'utility', challengeHidden, 'dialog')}>设为默认值</button>
          <button type="button" data-dialog-close>取消</button>
          <button type="button" class="is-primary" data-dialog-option data-tool-id="${profile.primary.toolId}" data-dialog-label="${profile.primary.label}" ${optionKindAttrs('dialog-primary', profile.primary.toolId, profile.primary.label, profile.primary.kind, challengeHidden, 'dialog')}>
            ${profile.primary.label}
          </button>
        </footer>
      </section>
    </div>
  `;
}

function dialogProfile(level, groupLabel, fallbackToolId) {
  const defaults = {
    title: `${groupLabel}设置`,
    tabs: ['常规', '高级'],
    primary: { toolId: fallbackToolId, label: '确定', kind: classifyAction(level, fallbackToolId) },
    options: [
      { toolId: fallbackToolId, label: `${groupLabel}默认设置`, desc: '应用当前分组的常用设置。', kind: classifyAction(level, fallbackToolId) },
      { toolId: 'zoom', label: '更多选项', desc: '打开更多设置，通常只增加探索成本。', kind: 'utility' },
      { toolId: level.track === 'word' ? 'clearFormat' : 'resetSlide', label: '重置设置', desc: '高风险：可能覆盖已完成效果。', kind: 'wrong' },
    ],
  };

  const profiles = {
    剪贴板: {
      title: '剪贴板',
      tabs: ['剪贴板', '粘贴选项'],
      primary: { toolId: 'paste', label: '确定', kind: classifyAction(level, 'paste') },
      options: [
        { toolId: 'paste', label: '保留源格式', desc: '可能带入多余格式。', kind: classifyAction(level, 'paste') },
        { toolId: 'formatPainter', label: '格式刷', desc: '复制现有格式，通常是辅助。', kind: classifyAction(level, 'formatPainter') },
        { toolId: 'cut', label: '剪切内容', desc: '高风险：可能移除目标内容。', kind: 'wrong' },
      ],
    },
    字体: {
      title: '字体',
      tabs: ['字体', '字符间距', '文字效果'],
      primary: { toolId: 'fontColor', label: '确定', kind: classifyAction(level, 'fontColor') },
      options: [
        { toolId: 'bold', label: '加粗', desc: '强化关键词，常用于目标文本。', kind: classifyAction(level, 'bold') },
        { toolId: 'fontColor', label: '字体颜色', desc: '改变文字颜色，可能是目标或辅助。', kind: classifyAction(level, 'fontColor') },
        { toolId: 'clearFormat', label: '清除所有格式', desc: '高风险：会破坏标题和强调。', kind: 'wrong' },
      ],
    },
    段落: {
      title: '段落',
      tabs: ['缩进和间距', '换行和分页'],
      primary: { toolId: 'spacing', label: '确定', kind: classifyAction(level, 'spacing') },
      options: [
        { toolId: 'lineSpacing', label: '行距', desc: '调整段落可读性。', kind: classifyAction(level, 'lineSpacing') },
        { toolId: 'indent', label: '特殊格式缩进', desc: '可能帮助列表层级，也可能制造噪声。', kind: 'ambiguous' },
        { toolId: 'columns', label: '分栏', desc: '高风险：长文档目录和正文可能被打乱。', kind: 'wrong' },
      ],
    },
    样式: {
      title: '样式',
      tabs: ['样式', '管理样式'],
      primary: { toolId: 'heading', label: '确定', kind: classifyAction(level, 'heading') },
      options: [
        { toolId: 'title', label: '标题', desc: '设置主标题层级。', kind: classifyAction(level, 'title') },
        { toolId: 'heading', label: '标题 1', desc: '用于结构和目录。', kind: classifyAction(level, 'heading') },
        { toolId: 'clearFormat', label: '清除样式', desc: '高风险：可能破坏结构。', kind: 'wrong' },
      ],
    },
    编辑: {
      title: '查找和替换',
      tabs: ['查找', '替换', '定位'],
      primary: { toolId: 'find', label: '查找下一个', kind: classifyAction(level, 'find') },
      options: [
        { toolId: 'find', label: '查找', desc: '辅助定位内容，不完成格式目标。', kind: classifyAction(level, 'find') },
        { toolId: 'replace', label: '全部替换', desc: '高风险：可能误改文本。', kind: 'wrong' },
        { toolId: 'comments', label: '添加批注', desc: '协作入口，通常是干扰。', kind: classifyAction(level, 'comments') },
      ],
    },
    插图: {
      title: '插图',
      tabs: ['图片', '图标', 'SmartArt'],
      primary: { toolId: 'image', label: '插入', kind: classifyAction(level, 'image') },
      options: [
        { toolId: 'image', label: '此设备', desc: '插入图片对象。', kind: classifyAction(level, 'image') },
        { toolId: 'smartArt', label: 'SmartArt', desc: '看起来相关，但可能改变版式重点。', kind: classifyAction(level, 'smartArt') },
        { toolId: 'shapes', label: '形状', desc: '可能制造额外对象。', kind: classifyAction(level, 'shapes') },
      ],
    },
    主题: {
      title: '主题',
      tabs: ['主题', '变体'],
      primary: { toolId: 'theme', label: '确定', kind: classifyAction(level, 'theme') },
      options: [
        { toolId: 'theme', label: 'Office', desc: '套用主题外观。', kind: classifyAction(level, 'theme') },
        { toolId: 'colors', label: '主题色', desc: '统一配色，可能是母版目标。', kind: classifyAction(level, 'colors') },
        { toolId: 'designIdeas', label: '设计灵感', desc: '高风险：可能覆盖当前结构。', kind: 'wrong' },
      ],
    },
    页面设置: {
      title: '页面设置',
      tabs: ['页边距', '纸张', '版式'],
      primary: { toolId: 'pageMargins', label: '确定', kind: classifyAction(level, 'pageMargins') },
      options: [
        { toolId: 'pageMargins', label: '普通页边距', desc: '改变页面版心，通常不是当前目标。', kind: classifyAction(level, 'pageMargins') },
        { toolId: 'orientation', label: '横向', desc: '高风险：破坏当前版式。', kind: 'wrong' },
        { toolId: 'sectionBreak', label: '分节符', desc: '长文档目录关卡可能需要。', kind: classifyAction(level, 'sectionBreak') },
      ],
    },
    动画: {
      title: '动画窗格',
      tabs: ['效果', '计时', '文本动画'],
      primary: { toolId: 'animation', label: '确定', kind: classifyAction(level, 'animation') },
      options: [
        { toolId: 'animation', label: '进入动画', desc: '控制元素出现节奏。', kind: classifyAction(level, 'animation') },
        { toolId: 'animationPane', label: '动画窗格', desc: '打开更多控制项，会增加操作复杂度。', kind: classifyAction(level, 'animationPane') },
        { toolId: 'rehearse', label: '自动计时', desc: '容易偏离当前目标。', kind: 'distractor' },
      ],
    },
    母版视图: {
      title: '幻灯片母版',
      tabs: ['母版', '版式', '主题'],
      primary: { toolId: 'master', label: '确定', kind: classifyAction(level, 'master') },
      options: [
        { toolId: 'master', label: '幻灯片母版', desc: '统一整套演示。', kind: classifyAction(level, 'master') },
        { toolId: 'footer', label: '页脚', desc: '添加固定页脚信息。', kind: classifyAction(level, 'footer') },
        { toolId: 'designIdeas', label: '套用设计灵感', desc: '高风险：可能覆盖母版规则。', kind: 'wrong' },
      ],
    },
    图表布局: {
      title: '图表布局',
      tabs: ['布局', '坐标轴', '数据标签'],
      primary: { toolId: 'chartStyle', label: '确定', kind: classifyAction(level, 'chartStyle') },
      options: [
        { toolId: 'dataLabels', label: '数据标签', desc: '可能帮助读数。', kind: classifyAction(level, 'dataLabels') },
        { toolId: 'chartStyle', label: '图表样式', desc: '视觉辅助，未必是目标。', kind: classifyAction(level, 'chartStyle') },
        { toolId: 'chartLayout', label: '快速布局', desc: '高风险：可能挤掉数据来源。', kind: 'wrong' },
      ],
    },
  };

  return profiles[groupLabel] || defaults;
}

function dialogFieldSetMarkup(profile, activeTab) {
  const fields = dialogFields(profile.title, activeTab);
  return `
    <div class="dialog-fieldset" aria-label="${profile.title}表单设置">
      ${fields
        .map(
          (field) => `
            <label class="dialog-field-row">
              <span>${field.label}</span>
              <b>${field.value}</b>
              ${field.control === 'check' ? '<i class="dialog-checkbox" aria-hidden="true">✓</i>' : '<i aria-hidden="true">▾</i>'}
            </label>
          `,
        )
        .join('')}
    </div>
  `;
}

function dialogFields(title, activeTab) {
  if (title.includes('字体')) {
    return [
      { label: '中文字体', value: '微软雅黑' },
      { label: '字形', value: activeTab === '文字效果' ? '发光' : '常规' },
      { label: '字号', value: '11' },
      { label: '效果', value: activeTab },
    ];
  }
  if (title.includes('段落')) {
    return [
      { label: '对齐方式', value: '左对齐' },
      { label: '大纲级别', value: '正文文本' },
      { label: '段前', value: '0 行' },
      { label: '行距', value: '多倍行距' },
    ];
  }
  if (title.includes('页面') || title.includes('版式')) {
    return [
      { label: '上边距', value: '2.54 厘米' },
      { label: '下边距', value: '2.54 厘米' },
      { label: '方向', value: '纵向' },
      { label: '应用于', value: '整篇文档' },
    ];
  }
  if (title.includes('动画')) {
    return [
      { label: '开始', value: '单击时' },
      { label: '持续时间', value: '00.50' },
      { label: '延迟', value: '00.00' },
      { label: '平滑开始', value: activeTab, control: 'check' },
    ];
  }
  return [
    { label: '范围', value: activeTab },
    { label: '应用到', value: '当前选择' },
    { label: '保留预览', value: '开启', control: 'check' },
  ];
}

function dialogTabOptions(level, profile, activeTab) {
  const tabExtras = {
    高级: [
      { toolId: 'zoom', label: '高级设置', desc: '查看更多控制项，通常只增加探索成本。', kind: 'utility' },
      { toolId: level.track === 'word' ? 'clearFormat' : 'resetSlide', label: '重置为默认值', desc: '高风险：可能覆盖已完成效果。', kind: 'wrong' },
    ],
    粘贴选项: [
      { toolId: 'paste', label: '仅保留文本', desc: '可能清掉必要格式。', kind: 'distractor' },
      { toolId: 'formatPainter', label: '设为默认粘贴', desc: '更改后续行为，通常不是当前目标。', kind: 'ambiguous' },
    ],
    字符间距: [
      { toolId: 'fontSize', label: '缩放 100%', desc: '调整字符宽度，容易和字号混淆。', kind: 'ambiguous' },
      { toolId: 'clearFormat', label: '标准间距', desc: '可能移除已有强调。', kind: 'wrong' },
    ],
    文字效果: [
      { toolId: 'fontColor', label: '发光', desc: '视觉效果强，但不一定服务目标。', kind: 'distractor' },
      { toolId: 'highlightColor', label: '文本轮廓', desc: '看似强调，可能制造噪声。', kind: 'ambiguous' },
    ],
    换行和分页: [
      { toolId: 'sectionBreak', label: '段前分页', desc: '可能影响目录和页码。', kind: classifyAction(level, 'sectionBreak') },
      { toolId: 'columns', label: '孤行控制', desc: '高级排版项，容易偏离当前目标。', kind: 'ambiguous' },
    ],
    管理样式: [
      { toolId: 'heading', label: '修改样式', desc: '可能统一标题层级。', kind: classifyAction(level, 'heading') },
      { toolId: 'clearFormat', label: '删除样式', desc: '高风险：破坏文档结构。', kind: 'wrong' },
    ],
    替换: [
      { toolId: 'replace', label: '全部替换', desc: '高风险：可能误改目标文本。', kind: 'wrong' },
      { toolId: 'find', label: '区分大小写', desc: '辅助定位，不完成格式目标。', kind: 'utility' },
    ],
    定位: [
      { toolId: 'find', label: '转到页面', desc: '定位工具，不直接完成格式目标。', kind: 'utility' },
      { toolId: 'comments', label: '转到批注', desc: '协作入口，通常是干扰。', kind: classifyAction(level, 'comments') },
    ],
    图标: [
      { toolId: 'icons', label: '库存图标', desc: '插入图标，可能和图片目标混淆。', kind: classifyAction(level, 'icons') },
      { toolId: 'shapes', label: '形状替代', desc: '可能制造额外对象。', kind: classifyAction(level, 'shapes') },
    ],
    SmartArt: [
      { toolId: 'smartArt', label: '流程 SmartArt', desc: '看似结构化，可能改变版式重点。', kind: classifyAction(level, 'smartArt') },
      { toolId: 'designIdeas', label: '自动设计', desc: '高风险：可能覆盖当前布局。', kind: 'wrong' },
    ],
    变体: [
      { toolId: 'colors', label: '颜色变体', desc: '统一配色，可能是目标或辅助。', kind: classifyAction(level, 'colors') },
      { toolId: 'designIdeas', label: '自动变体', desc: '高风险：可能覆盖母版规则。', kind: 'wrong' },
    ],
    纸张: [
      { toolId: 'orientation', label: '纸张方向', desc: '可能破坏当前版式。', kind: 'wrong' },
      { toolId: 'pageMargins', label: '纸张大小', desc: '页面设置入口，通常是工具项。', kind: classifyAction(level, 'pageMargins') },
    ],
    计时: [
      { toolId: 'rehearse', label: '自动计时', desc: '演示辅助，容易偏离动画目标。', kind: 'distractor' },
      { toolId: 'animationPane', label: '延迟 0.5 秒', desc: '更细的动画设置，可能是辅助。', kind: classifyAction(level, 'animationPane') },
    ],
    文本动画: [
      { toolId: 'animation', label: '按段落播放', desc: '控制讲述节奏。', kind: classifyAction(level, 'animation') },
      { toolId: 'fade', label: '淡入文本', desc: '容易和切换效果混淆。', kind: 'distractor' },
    ],
    版式: [
      { toolId: level.track === 'ppt' ? 'layout' : 'sectionBreak', label: '版式默认值', desc: '可能影响页面结构。', kind: classifyAction(level, level.track === 'ppt' ? 'layout' : 'sectionBreak') },
      { toolId: level.track === 'ppt' ? 'resetSlide' : 'columns', label: '重置版式', desc: '高风险：可能覆盖已完成布局。', kind: 'wrong' },
    ],
    坐标轴: [
      { toolId: 'chartLayout', label: '快速布局', desc: '高风险：可能挤掉数据来源。', kind: 'wrong' },
      { toolId: 'dataLabels', label: '显示坐标轴标签', desc: '辅助读数。', kind: classifyAction(level, 'dataLabels') },
    ],
    数据标签: [
      { toolId: 'dataLabels', label: '外侧数据标签', desc: '可能帮助读数。', kind: classifyAction(level, 'dataLabels') },
      { toolId: 'chartStyle', label: '图表样式', desc: '视觉辅助，未必是目标。', kind: classifyAction(level, 'chartStyle') },
    ],
  };

  const extras = tabExtras[activeTab] || [];
  if (!extras.length || activeTab === profile.tabs[0]) return profile.options;
  return [...extras, ...profile.options].slice(0, 4);
}

function dialogOptionDescription(option, challengeHidden = false) {
  if (!challengeHidden) return option.desc;
  return '此选项会改变当前对象或设置范围。请结合预览和目标判断是否应用。';
}

function dialogTabHint(activeTab, challengeHidden = false) {
  if (challengeHidden) {
    return '挑战模式隐藏选项判断。切换标签页会增加探索成本，单击选项后才真正应用。';
  }

  return {
    高级: '高级标签页会混入重置、默认值和更多设置，挑战模式下切换会产生探索成本。',
    字符间距: '字符间距和字号很容易混淆，先判断当前目标是否真的需要它。',
    文字效果: '文字效果更偏视觉装饰，可能提升观感，也可能制造噪声。',
    换行和分页: '这些选项影响分页、目录和版式，错误选择的后果更重。',
    管理样式: '管理样式会影响整篇文档结构，适合练习标题和目录判断。',
    替换: '替换类命令很强，但误用会快速造成高风险操作。',
    定位: '定位只帮助查找位置，通常不直接完成格式目标。',
    变体: '变体常和主题、母版、设计灵感混在一起，需要判断作用范围。',
    计时: '计时控制演示节奏，和动画效果本身不是一回事。',
    文本动画: '文本动画会改变出现顺序，容易和普通动画混淆。',
    坐标轴: '图表坐标和数据标签相近，但对来源标注目标影响不同。',
    数据标签: '数据标签帮助读数，但可能挤占图表空间。',
  }[activeTab] || '切换标签页只查看更多设置；单击选项后才真正应用。';
}

function previewActions(active) {
  const renderActive = new Set(active);
  if (state.previewToolId && visualEffectTools.has(state.previewToolId)) {
    renderActive.add(state.previewToolId);
  }
  return renderActive;
}

function renderMenuPreviewBadge() {
  if (!state.previewToolId) return '';
  const challengeHidden = challengeJudgmentHidden(currentLevel());
  const visibleKind = challengeHidden ? 'unknown' : state.previewKind;
  return `
    <div class="menu-preview-badge is-${visibleKind}${challengeHidden ? ' is-challenge' : ''}" aria-live="polite">
      <strong>实时预览</strong>
      <span>${state.previewLabel || tools[state.previewToolId].label}</span>
      <em>${judgmentLabel(state.previewKind, challengeHidden)}，单击后才应用</em>
    </div>
  `;
}

function shouldShowTaskPane(level, active) {
  const paneTools =
    level.track === 'word'
      ? ['review', 'comments', 'find', 'replace', 'altText']
      : ['designIdeas', 'theme', 'colors', 'master', 'comments'];
  const paneTabOpen =
    (level.track === 'word' && state.ribbonTab === 'review') ||
    (level.track === 'ppt' && ['design', 'slideshow'].includes(state.ribbonTab));
  return paneTabOpen || paneTools.some((toolId) => active.has(toolId));
}

function objectSelectionClass(level, active) {
  if (level.track === 'word') {
    if (active.has('table')) return 'select-table';
    if (['image', 'icons', 'smartArt', 'shapes'].some((toolId) => active.has(toolId))) return 'select-picture';
    return '';
  }

  if (active.has('chart') || active.has('highlight')) return 'select-chart';
  if (['shapes', 'textBox', 'smartArt', 'icons'].some((toolId) => active.has(toolId))) return 'select-shape';
  return '';
}

function wordEditorShell(classNames, active, selectionClass) {
  return `
    <section class="word-editor-shell" aria-label="Word 编辑区">
      <div class="word-ruler horizontal" aria-hidden="true">
        ${Array.from({ length: 13 }, (_, index) => `<span>${index + 1}</span>`).join('')}
      </div>
      <div class="word-page-strip">
        <div class="word-ruler vertical" aria-hidden="true">
          ${Array.from({ length: 9 }, (_, index) => `<span>${index + 1}</span>`).join('')}
        </div>
        ${wordPreview(`${classNames} ${selectionClass}`)}
      </div>
      ${officeStatusBar('word', active)}
    </section>
  `;
}

function pptEditorShell(classNames, active, selectionClass) {
  return `
    <section class="ppt-editor-shell" aria-label="PowerPoint 编辑区">
      <aside class="slide-thumbnail-rail" aria-label="幻灯片缩略图">
        ${[1, 2, 3, 4].map((item) => `<button class="slide-thumbnail${item === 1 ? ' is-current' : ''}" type="button" data-tool-id="${item === 1 ? 'layout' : 'duplicateSlide'}"><span>${item}</span><em></em></button>`).join('')}
      </aside>
      <div class="ppt-main-edit">
        ${pptPreview(`${classNames} ${selectionClass}`)}
        <div class="speaker-notes-pane">单击以添加备注</div>
        ${officeStatusBar('ppt', active)}
      </div>
    </section>
  `;
}

function officeStatusBar(track, active) {
  const selectionLabel = escapeHtml(selectionStatusLabel());
  const wordStatus = `
    <span>第 1 页，共 1 页</span>
    <span>${active.size} 个活动效果</span>
    <span>${selectionLabel}</span>
    <span>中文(中国)</span>
    <button type="button" data-tool-id="review">可访问性：良好</button>
    <button type="button" data-tool-id="comments">批注</button>
    <span class="status-view-buttons">
      <button type="button" data-tool-id="zoom" title="阅读模式" aria-label="阅读模式">▤</button>
      <button type="button" data-tool-id="zoom" title="页面视图" aria-label="页面视图">□</button>
      <button type="button" data-tool-id="zoom" title="Web 版式" aria-label="Web 版式">☷</button>
    </span>
    <span class="status-zoom"><button type="button" data-tool-id="zoom">−</button><i></i><button type="button" data-tool-id="zoom">＋</button><b>100%</b></span>
  `;
  const pptStatus = `
    <span>幻灯片 1 / 4</span>
    <span>${active.size} 个活动效果</span>
    <span>${selectionLabel}</span>
    <button type="button" data-tool-id="notes">备注</button>
    <button type="button" data-tool-id="comments">批注</button>
    <span class="status-view-buttons">
      <button type="button" data-tool-id="layout" title="普通视图" aria-label="普通视图">▣</button>
      <button type="button" data-tool-id="duplicateSlide" title="幻灯片浏览" aria-label="幻灯片浏览">▦</button>
      <button type="button" data-tool-id="presenter" title="阅读视图" aria-label="阅读视图">▷</button>
    </span>
    <span class="status-zoom"><button type="button" data-tool-id="zoom">−</button><i></i><button type="button" data-tool-id="zoom">＋</button><b>适应窗口</b></span>
  `;

  return `<footer class="office-status-bar is-${track}">${track === 'word' ? wordStatus : pptStatus}</footer>`;
}

function renderContextMenu(level) {
  if (!state.contextMenuVisible) return '';
  const commands =
    level.track === 'word'
      ? ['copy', 'paste', 'bold', 'fontColor', 'bullets', 'comments', 'clearFormat']
      : ['copy', 'paste', 'layout', 'textBox', 'shapes', 'animation', 'resetSlide'];
  const style = `left:${state.contextMenuPoint.x}px; top:${state.contextMenuPoint.y}px;`;

  return `
    <div class="office-context-menu is-${level.track}" style="${style}" role="menu" aria-label="右键菜单">
      ${commands
        .map(
          (toolId) => `
            <button class="context-menu-command" type="button" data-tool-id="${toolId}" role="menuitem">
              ${officeIconMarkup(toolId, 'is-context-icon')}
              <em>${tools[toolId].label}</em>
              ${menuRibbonTools.has(toolId) ? '<strong>›</strong>' : ''}
            </button>
          `,
        )
        .join('')}
    </div>
  `;
}

function renderTaskPane(level, active) {
  const paneTitle = level.track === 'word' ? '编辑器' : '设计器';
  const challengeHidden = challengeJudgmentHidden(level);
  const paneCommands =
    level.track === 'word'
      ? ['review', 'comments', 'find', 'replace']
      : ['designIdeas', 'theme', 'colors', 'master'];

  return `
    <aside class="office-task-pane is-${level.track}" aria-label="${paneTitle}任务窗格">
      <header>
        <strong>${paneTitle}</strong>
        <button type="button" data-tool-id="comments" aria-label="关闭任务窗格">×</button>
      </header>
      <div class="task-pane-preview">
        <span>${level.track === 'word' ? '文档建议' : '设计建议'}</span>
        <p>${level.track === 'word' ? '检查层级、样式、引用和可访问性。' : '尝试主题、配色、版式和母版统一。'}</p>
      </div>
      <div class="task-pane-cards">
        ${taskPaneCards(level, challengeHidden)
          .map(
            (card) => `
              <button type="button" data-tool-id="${card.toolId}">
                ${officeIconMarkup(card.toolId, 'is-pane-icon')}
                <strong>${card.title}</strong>
                <span>${card.desc}</span>
              </button>
            `,
          )
          .join('')}
      </div>
      <div class="task-pane-actions">
        ${paneCommands.map((toolId) => `<button type="button" data-tool-id="${toolId}">${officeIconMarkup(toolId, 'is-pane-chip-icon')}${tools[toolId].label}</button>`).join('')}
      </div>
      <small>当前活动效果：${active.size}</small>
    </aside>
  `;
}

function taskPaneCards(level, challengeHidden = false) {
  const neutral = (desc) => (challengeHidden ? '建议项会改变当前对象或页面结构，请先观察预览再决定。' : desc);
  if (level.track === 'word') {
    return [
      { toolId: 'heading', title: '改进标题层级', desc: neutral('可能帮助目录和结构检查。') },
      { toolId: 'clearFormat', title: '清除复杂格式', desc: neutral('高风险：可能破坏已完成目标。') },
      { toolId: 'comments', title: '添加批注', desc: neutral('审阅入口，通常不是通关必需。') },
    ];
  }

  return [
    { toolId: 'designIdeas', title: '尝试设计灵感', desc: neutral('高风险：可能偏离当前目标。') },
    { toolId: 'theme', title: '套用主题', desc: neutral('可能改变整体视觉风格。') },
    { toolId: 'master', title: '检查母版', desc: neutral('适合统一整套演示。') },
  ];
}

function renderMiniToolbar(level, active) {
  if (!state.miniToolbarVisible) return '';
  const commands =
    level.track === 'word'
      ? ['bold', 'italic', 'underline', 'fontColor', 'highlightColor', 'bullets', 'copy', 'formatPainter']
      : ['bold', 'italic', 'underline', 'emphasis', 'fontColor', 'bullets', 'alignCenter', 'copy'];

  const style = `left:${state.miniToolbarPoint.x}px; top:${state.miniToolbarPoint.y}px;`;
  return `
    <div class="mini-toolbar is-${level.track}" style="${style}" aria-label="迷你工具栏">
      <div class="mini-toolbar-row">
        ${commands
          .map(
            (toolId) => `
              <button
                class="mini-tool${active.has(toolId) ? ' is-active' : ''}"
                type="button"
                data-tool-id="${toolId}"
                title="${tools[toolId].label}"
                aria-label="${tools[toolId].label}"
              >
                ${officeIconMarkup(toolId, 'is-mini-icon')}
              </button>
            `,
          )
          .join('')}
      </div>
      <div class="mini-toolbar-fonts">
        <span>${escapeHtml(selectionStatusLabel(level))}</span>
        <span>微软雅黑</span>
        <span>11</span>
      </div>
    </div>
  `;
}

function wordPreview(classNames) {
  const level = currentLevel();
  return `
    <article class="doc-page ${classNames}" aria-label="Word 文档预览">
      <h2 class="${editableTargetClasses(level, 'word-title', 'doc-title')}" ${editTargetAttrs('word-title', '文档主标题')}>季度学习计划复盘</h2>
      <div class="doc-toc">
        目录<br />
        1. 学习目标 ................................ 1<br />
        2. 执行过程 ................................ 2<br />
        3. 后续动作 ................................ 4
      </div>
      <h3 class="${editableTargetClasses(level, 'word-heading', 'doc-heading')}" ${editTargetAttrs('word-heading', '章节标题')}>一、学习目标</h3>
      <p class="${editableTargetClasses(level, 'word-body-1', 'doc-paragraph')}" ${editTargetAttrs('word-body-1', '正文段落 1')}>
        这份文档需要从散乱记录变成可交付报告。当前重点是让读者快速看到
        <span class="${editableTargetClasses(level, 'word-keyword', 'doc-keyword')}" ${editTargetAttrs('word-keyword', '关键词核心结论')}>核心结论</span>，并知道每个部分的层级关系。
      </p>
      <figure class="doc-figure">流程示意图</figure>
      <figcaption class="doc-caption">图 1：学习任务从收集、整理到交付的流程</figcaption>
      <p class="${editableTargetClasses(level, 'word-body-2', 'doc-paragraph')}" ${editTargetAttrs('word-body-2', '正文段落 2')}>
        操作按钮会实时改变这张页面。你可以像输入命令一样逐步应用标题、列表、图文和目录能力。
      </p>
      <ul class="doc-list">
        <li>收集原始资料</li>
        <li>归纳章节结构</li>
        <li>输出可检查版本</li>
      </ul>
      <div class="doc-table">
        <span class="doc-cell">能力</span>
        <span class="doc-cell">状态</span>
        <span class="doc-cell">下一步</span>
        <span class="doc-cell">排版</span>
        <span class="doc-cell">已练习</span>
        <span class="doc-cell">复用样式</span>
        <span class="doc-cell">目录</span>
        <span class="doc-cell">待确认</span>
        <span class="doc-cell">更新页码</span>
      </div>
      <p class="${editableTargetClasses(level, 'word-summary', 'doc-summary')}" ${editTargetAttrs('word-summary', '结论句')}>结论：把结构先做对，再处理视觉细节，文档会更稳定。</p>
      <span class="doc-footer">第 1 页</span>
    </article>
  `;
}

function pptPreview(classNames) {
  const level = currentLevel();
  return `
    <article class="slide-canvas ${classNames}" aria-label="PPT 幻灯片预览">
      <span class="slide-badge">统一母版</span>
      <span class="slide-footer">Office Quest · 2026</span>
      <div class="slide-copy">
        <h2 class="${editableTargetClasses(level, 'ppt-title', 'slide-title')}" ${editTargetAttrs('ppt-title', '幻灯片标题')}>让观众先看到<span class="${editableTargetClasses(level, 'ppt-title-keyword', 'slide-keyword')}" ${editTargetAttrs('ppt-title-keyword', '标题关键词结论')}>结论</span></h2>
        <ul class="slide-bullets">
          <li class="${editableTargetClasses(level, 'ppt-bullet-1')}" ${editTargetAttrs('ppt-bullet-1', '要点 1')}>先给观点，再给支撑</li>
          <li class="${editableTargetClasses(level, 'ppt-bullet-2')}" ${editTargetAttrs('ppt-bullet-2', '要点 2')}>每页只处理一个问题</li>
          <li class="${editableTargetClasses(level, 'ppt-bullet-3')}" ${editTargetAttrs('ppt-bullet-3', '要点 3')}>视觉重点服务讲述节奏</li>
        </ul>
      </div>
      <div class="slide-visual">
        <div class="visual-box">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </div>
      </div>
      <span class="${editableTargetClasses(level, 'ppt-note', 'slide-note')}" ${editTargetAttrs('ppt-note', '演讲备注')}>备注：开场先说明本页结论</span>
      <span class="slide-source">来源：练习数据</span>
      <span class="slide-animation">按节奏进入</span>
    </article>
  `;
}

function renderInspector(level, active) {
  const session = levelSession(level);
  const doneCount = level.required.filter(([toolId]) => active.has(toolId)).length;
  const complete = doneCount === level.required.length;
  const challengeHidden = challengeJudgmentHidden(level);

  dom.missionTitle.textContent = level.goal;
  dom.missionDesc.textContent = level.mission;
  dom.missionHint.textContent = operationHintText(level, active, session);
  dom.checkCount.textContent = `${doneCount} / ${level.required.length}`;
  dom.scoreStrip.innerHTML = renderScoreStrip(session, challengeHidden);
  renderChallengeStatus(level, session, complete);
  dom.checkList.innerHTML = renderCheckItems(level, active, session);

  dom.statusPill.textContent = complete ? '已完成' : '进行中';
  dom.statusPill.classList.toggle('is-complete', complete);
  dom.feedbackText.textContent = state.previewToolId
    ? `实时预览：${state.previewLabel || tools[state.previewToolId].label}。类型：${judgmentLabel(state.previewKind, challengeHidden)}。当前只是悬停预览，单击菜单项后才会计入本关操作和评分。`
    : complete
    ? `完成。本关得分 ${session.score}，评级 ${starRating(session.score)}。可以进入下一关，或者重置后挑战更高分。`
    : session.comboFailure
      ? `组合风险：${challengeHidden ? '已触发，请撤销或重置后重新判断。' : session.comboFailure}`
      : nextHint(level, active, session);
  renderFloatingMission(level, active, session, complete);
}

function renderCheckItems(level, active, session = levelSession(level)) {
  return level.required
    .map(([toolId, label], index) => {
      const done = active.has(toolId);
      const hiddenByChallenge = session.challenge.enabled && !done && !session.challenge.failed;
      const targetLabel = hiddenByChallenge ? `隐藏目标 ${index + 1}` : `目标 ${index + 1}：${label}`;
      const detailLabel = hiddenByChallenge
        ? '挑战模式中隐藏具体要求，请根据成品目标判断'
        : done
          ? '已达成'
          : '未达成，请在功能区中自行判断命令位置';
      return `
        <li class="check-item${done ? ' is-done' : ''}${hiddenByChallenge ? ' is-hidden-target' : ''}">
          <span class="check-dot" aria-hidden="true">✓</span>
          <span>${targetLabel}<br /><small>${detailLabel}</small></span>
        </li>
      `;
    })
    .join('');
}

function renderFloatingMission(level, active, session = levelSession(level), complete = false) {
  if (!dom.floatingMission) return;
  if (!state.missionWindowVisible) {
    dom.floatingMission.hidden = true;
    return;
  }

  state.missionWindowPoint = clampMissionWindowPoint(state.missionWindowPoint.x, state.missionWindowPoint.y);
  dom.floatingMission.hidden = false;
  dom.floatingMission.style.left = `${state.missionWindowPoint.x}px`;
  dom.floatingMission.style.top = `${state.missionWindowPoint.y}px`;
  dom.floatingMission.innerHTML = `
    <header class="floating-mission-header" data-floating-mission-handle>
      <div>
        <span>${level.track === 'word' ? 'Word 任务' : 'PPT 任务'}</span>
        <strong>${level.order}. ${escapeHtml(level.title)}</strong>
      </div>
      <button type="button" data-floating-mission-close aria-label="关闭任务浮窗">×</button>
    </header>
    <div class="floating-mission-body">
      <p class="eyebrow">当前目标</p>
      <h2>${escapeHtml(level.goal)}</h2>
      <p>${escapeHtml(level.mission)}</p>
      <p class="mission-hint">${escapeHtml(operationHintText(level, active, session))}</p>
      <div class="floating-mission-score">
        <span>${complete ? '已完成' : '进行中'}</span>
        <span>分数 ${session.score}</span>
        <span>${starRating(session.score)}</span>
      </div>
      <ul class="check-list">${renderCheckItems(level, active, session)}</ul>
    </div>
  `;
}

function operationHintText(level, active, session = levelSession(level)) {
  const next = nextRequiredTool(level, active);
  const target = selectedEditableTarget(level);
  if (!next) return '本关目标已经完成。你可以进入下一关，或重置后重新练习完整流程。';
  if (challengeJudgmentHidden(level)) {
    return '挑战模式会隐藏具体答案。先观察成品目标，再谨慎选择功能区命令；错误组合可能导致挑战失败。';
  }

  const targetText = target ? `当前选中的是“${target.label}”。` : '可以先单击中间页面里的标题、正文或关键词。';
  const commandPath = `${next.location.tab} > ${next.location.group} > ${tools[next.toolId].label}`;
  if (state.operationHintVisible) {
    return `${targetText} 下一步要完成“${next.label}”，已在功能区高亮：${commandPath}。`;
  }

  const noiseText = session.mistakes + session.distractors >= 2 ? '如果已经试错较多，建议先按提示按钮高亮正确入口。' : '需要更明确的位置时，点顶部“?”按钮高亮下一步命令。';
  return `${targetText} 下一步要完成“${next.label}”，入口通常在 ${commandPath}。${noiseText}`;
}

function renderScoreStrip(session, challengeHidden) {
  if (challengeHidden) {
    const explorationCost =
      session.menuOpens +
      session.panelOpens +
      session.dialogOpens +
      session.dialogChoices +
      session.screenTips +
      session.searchQueries +
      session.searchSelections +
      session.usedKeyTips;
    return `
      <span>分数 ${session.score}</span>
      <span>${starRating(session.score)}</span>
      <span>探索 ${explorationCost}</span>
      ${session.usedKeyTips ? `<span class="expert-score">KeyTips ${session.usedKeyTips}</span>` : ''}
      ${session.screenTips ? `<span class="expert-score">ScreenTip ${session.screenTips}</span>` : ''}
      ${session.menuOpens ? `<span class="expert-score">菜单 ${session.menuOpens}</span>` : ''}
      ${session.panelOpens ? `<span class="expert-score">面板 ${session.panelOpens}</span>` : ''}
      ${session.dialogOpens || session.dialogChoices ? `<span class="expert-score">对话框 ${session.dialogOpens + session.dialogChoices}</span>` : ''}
      ${session.searchQueries || session.searchSelections ? `<span class="expert-score">搜索 ${session.searchQueries + session.searchSelections}</span>` : ''}
      ${state.previewToolId ? '<span class="expert-score">预览 需要判断</span>' : ''}
      ${session.expertPenalty ? `<span class="danger-score">专家扣分 ${session.expertPenalty}</span>` : ''}
    `;
  }

  return `
    <span>分数 ${session.score}</span>
    <span>${starRating(session.score)}</span>
    <span>错误 ${session.mistakes}</span>
    <span>干扰 ${session.distractors}</span>
    ${session.usedKeyTips ? `<span class="expert-score">KeyTips ${session.usedKeyTips}</span>` : ''}
    ${session.screenTips ? `<span class="expert-score">ScreenTip ${session.screenTips}</span>` : ''}
    ${session.menuOpens ? `<span class="expert-score">菜单 ${session.menuOpens}</span>` : ''}
    ${session.panelOpens ? `<span class="expert-score">面板 ${session.panelOpens}</span>` : ''}
    ${session.dialogOpens ? `<span class="expert-score">启动器 ${session.dialogOpens}</span>` : ''}
    ${session.dialogChoices ? `<span class="expert-score">对话框 ${session.dialogChoices}</span>` : ''}
    ${session.searchQueries ? `<span class="expert-score">搜索 ${session.searchQueries}</span>` : ''}
    ${session.searchSelections ? `<span class="expert-score">搜索执行 ${session.searchSelections}</span>` : ''}
    ${session.ambiguousChoices ? `<span class="danger-score">模糊 ${session.ambiguousChoices}</span>` : ''}
    ${state.previewToolId ? `<span class="expert-score">预览 ${judgmentLabel(state.previewKind, challengeHidden)}</span>` : ''}
    ${session.wrongStreak ? `<span class="danger-score">连错 ${session.wrongStreak}</span>` : ''}
    ${session.expertPenalty ? `<span class="danger-score">专家扣分 ${session.expertPenalty}</span>` : ''}
    ${session.comboFailure ? `<span class="danger-score">组合风险</span>` : ''}
  `;
}

function renderChallengeStatus(level, session, complete) {
  const attempts =
    session.attempts.length + session.menuOpens + session.panelOpens + session.dialogOpens + session.dialogChoices + session.screenTips;
  const remaining = challengeRemainingSeconds(session);
  dom.challengeToggle.textContent = session.challenge.enabled ? '关闭挑战' : '开启挑战';
  dom.challengeToggle.classList.toggle('is-active', session.challenge.enabled);

  if (!session.challenge.enabled) {
    dom.challengeStatus.textContent = `不限时练习；挑战限制 ${challengeClickLimit(level)} 次操作，菜单、面板和 ScreenTip 都有成本`;
    return;
  }

  if (complete) {
    dom.challengeStatus.textContent = `挑战完成：用时 ${session.challenge.timeLimitSeconds - remaining}s，操作 ${attempts}/${session.challenge.clickLimit}，KeyTips ${session.usedKeyTips}`;
    return;
  }

  if (session.challenge.failed) {
    dom.challengeStatus.textContent = `挑战失败：${session.challenge.failReason}`;
    return;
  }

  dom.challengeStatus.textContent = `剩余 ${remaining}s，操作 ${attempts}/${session.challenge.clickLimit}；菜单/面板/ScreenTip 扣分，连错 4 次失败`;
}

function renderHistory() {
  if (!state.history.length) {
    dom.historyLog.innerHTML = '<span class="history-item">等待操作</span>';
    return;
  }

  const hidden = challengeJudgmentHidden(currentLevel());
  dom.historyLog.innerHTML = state.history
    .map((item) => `<span class="history-item">${hidden ? challengeHistoryText(item) : item}</span>`)
    .join('');
}

function challengeHistoryText(item) {
  return item
    .replace(/^(正确|辅助|错误|工具|干扰)：/, '执行：')
    .replace(/^组合风险：.+$/, '组合风险：已触发')
    .replace(/^强提示：.+$/, '强提示：已隐藏')
    .replace(/^中提示：.+$/, '中提示：已隐藏')
    .replace(/^弱提示：.+$/, '弱提示：已隐藏');
}

function nextHint(level, active, session) {
  const next = level.required.find(([toolId]) => !active.has(toolId));
  if (!next) return '继续观察预览区，确认操作是否符合你的交付习惯。';
  const [toolId, label] = next;
  const location = toolLocation(level.track, toolId);
  const totalNoise = session.mistakes + session.distractors;
  const challengeOffset = session.challenge.enabled ? 3 : 0;

  if (challengeJudgmentHidden(level)) {
    return `挑战模式已隐藏目标细节。观察成品目标和预览变化，谨慎使用完整功能区；错误组合会直接导致失败。`;
  }

  if (totalNoise >= 6 + challengeOffset) {
    return `强提示：目标是“${label}”，可尝试 ${location.tab} > ${location.group} > ${tools[toolId].label}。`;
  }

  if (totalNoise >= 4 + challengeOffset) {
    return `中提示：目标是“${label}”，相关命令通常在 ${location.tab} > ${location.group}。`;
  }

  if (totalNoise >= 2 + challengeOffset) {
    return `弱提示：目标是“${label}”，先去 ${location.tab} 标签里找。`;
  }

  return `当前功能区已完整开放。先读目标，再判断应该进入哪个标签和分组。错误操作会扣分。`;
}

function toolLocation(track, toolId) {
  for (const tab of ribbonTabs[track]) {
    for (const group of tab.groups) {
      if (group.tools.includes(toolId)) {
        return { tab: tab.label, tabId: tab.id, group: group.label };
      }
    }
  }

  return { tab: '开始', tabId: 'home', group: '常用命令' };
}

function currentLevel() {
  return getLevel(state.levelId) || levels[0];
}

function getLevel(levelId) {
  return levels.find((level) => level.id === levelId);
}

function levelsForTrack(track) {
  return levels.filter((level) => level.track === track).sort((a, b) => a.order - b.order);
}

function firstLevelInTrack(track) {
  return levelsForTrack(track)[0];
}

function ensureRibbonTab(level) {
  const tabs = [...ribbonTabs[level.track], ...contextualTabs(level, activeActions(level))];
  const current = tabs.find((tab) => tab.id === state.ribbonTab);
  if (current) return;

  chooseRibbonTabForLevel(level);
}

function chooseRibbonTabForLevel(level) {
  const tabs = ribbonTabs[level.track];
  const firstRequiredTool = level.required[0]?.[0];
  const tabWithRequiredTool = tabs.find((tab) =>
    tab.groups.some((group) => group.tools.includes(firstRequiredTool)),
  );
  const recommended = tabs.find((tab) => tab.groups.some((group) => group.tools.some((toolId) => level.tools.includes(toolId))));
  state.ribbonTab = (tabWithRequiredTool || recommended || tabs[0]).id;
}
