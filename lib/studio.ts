export const repository = 'ZHANGXiyuan2004/embodied-studio';
export const github = 'https://github.com/' + repository;
export const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const studioName = '行知具身工作室';
export const studioEnglishName = 'Xingzhi Embodied AI Studio';
export const associationUrl = 'https://uestc-ia.github.io/';
export const wechatId = 'DeepSeekv4flash0731';
export const ideasFeed = github + '/issues?q=is%3Aissue+label%3Aidea';
export function collaborate(title: string) {
  return (
    github +
    '/issues/new?' +
    new URLSearchParams({
      template: 'collaborate.yml',
      title: '[合作] ' + title,
      project: title,
    })
  );
}

type Photo = { file: string; alt: string };
export type Project = {
  slug: string;
  title: string;
  collection: string;
  topic: string;
  members?: string;
  content: string;
  approach: string;
  focus: string;
  focusTitle: string;
  image: Photo;
  adjacent?: Photo;
  fit?: 'contain' | 'product';
  credit: string;
  links?: { title: string; href: string }[];
  clips?: { file: string; poster: string; caption: string }[];
  figures?: (Photo & { caption: string; href?: string })[];
  results?: { task: string; successes: number; total: number }[];
};

const fastWam = 'https://github.com/fengyixun666/Fast-WAM-LIBERO';
const lingBot = 'https://github.com/fengyixun666/LingBot-VA-UR5';

const demos: Project[] = [
  {
    slug: 'agibot-x2',
    title: '智元机器人共建项目',
    collection: '仿真取物',
    topic: '智元灵犀 X2',
    members: '梁宇琦（抓取与递送）、朱晨（运动控制储备方向）',
    content: '听到“把水杯拿给我”，灵犀 X2 要从一桌物品中找到水杯，抓稳后送回发出指令的人身边，放在托盘上。',
    approach: '在 Unity 中随机摆放物品，沿用现有的指令解析和导航。到达桌前后，让机器人智能体（RUA）调用工具或操作网页来控制双臂。另用视觉语言动作模型（VLA）直接生成动作、用世界模型预测不同抓法的结果，作为对照。',
    focusTitle: '本期仿真目标',
    focus: '在有干扰物和无干扰物的场景中，各完成至少一次完整递送并录屏。对比各方法的成功率、决策频率和失败原因。下一阶段再上真机。',
    image: { file: 'x2.webp', alt: '智元灵犀 X2 在 MWC 2026 展示现场举手挥动' },
    credit: 'MWC 2026 · JJxFile',
    links: [{ title: '智元灵犀 X2', href: 'https://www.agibot.com.cn/products/X2' }],
  },
  {
    slug: 'piper',
    title: '松灵 PiPER 抓取',
    collection: '真机调试',
    topic: '机械臂控制',
    content: '在仿真里规划夹爪从哪里接近物体，再把轨迹带到真实的松灵 PiPER 机械臂上调试。',
    approach: '把桌面抓取拆成接近、闭合和提起三个阶段。在仿真里先检查腕部朝向和夹爪的开口，再到实物台架上逐段调试。',
    focusTitle: '对照仿真和实物',
    focus: '在相同摆放条件下，对照仿真中的接触位置和实物夹持点。改变物体位置后，观察夹爪是否碰到物体边缘、提起时是否发生滑动。',
    image: { file: 'piper.webp', alt: '松灵 PiPER 六轴机械臂产品图' },
    fit: 'product',
    credit: '松灵 PiPER',
    links: [{ title: 'PiPER 产品页', href: 'https://www.agilex.ai/products/piper-6-dof-robotic-arm' }],
  },
  {
    slug: 'fast-wam',
    title: 'Fast-WAM × LIBERO',
    collection: '开源复现',
    topic: '仿真评测',
    content: '用公开权重在 LIBERO 上测试 40 项任务。2,000 轮中成功 1,943 轮，整体成功率为 97.15%。',
    approach: '把 40 项任务分成空间关系、物体识别、目标变化和长程操作四组，每组 10 项。每项从 50 个初始状态开始，按任务是否完成计分。',
    focusTitle: '哪类任务最难',
    focus: '物体识别只有 1 轮失败。长程操作需要连续完成多步动作，在全部 57 轮失败中占了 26 轮。下面的统计来自主评测。双壶上灶、白杯和布丁两段录像来自单独进行的首帧模式对照实验。',
    image: { file: 'spatial.jpg', alt: 'LIBERO 仿真中机械臂在桌面物品之间定位夹爪' },
    adjacent: { file: 'long.jpg', alt: '机械臂将银色摩卡壶移向炉灶' },
    credit: 'LIBERO 仿真画面',
    links: [
      { title: '复现仓库', href: fastWam },
      { title: '任务日志', href: fastWam + '/blob/main/data/tasks.csv' },
    ],
    results: [
      { task: '空间关系', successes: 487, total: 500 },
      { task: '物体识别', successes: 499, total: 500 },
      { task: '目标变化', successes: 483, total: 500 },
      { task: '长程操作', successes: 474, total: 500 },
    ],
    figures: [
      {
        file: 'fast-pair.webp',
        alt: '外部相机拍到机械臂夹着摩卡壶，腕部相机对准炉灶',
        caption: '双壶上灶 · 左侧为外部相机，右侧为腕部相机。',
        href: fastWam + '/blob/main/assets/media/moka-pots.mp4',
      },
      {
        file: 'mug-pair.webp',
        alt: '两路同步相机画面显示夹爪正把白杯放上餐盘',
        caption: '摆放白杯和布丁 · 先放好白杯，再把布丁放到盘子右侧。',
        href: fastWam + '/blob/main/assets/media/mug-pudding.mp4',
      },
    ],
  },
  {
    slug: 'lingbot-ur5',
    title: 'LingBot-VA × UR5',
    collection: '开源复现',
    topic: '真机测试',
    content: '先把红柱放进棕盒，再把绿柱放进黑盒。在同一台架上用固定指令测试 20 轮，13 轮按顺序完成分拣。',
    approach: '团队用全局相机和腕部相机采集 65 条示教轨迹，60 条用于微调，5 条用于验证。判分时逐轮核对两路录像中的物体、容器和放置顺序。',
    focusTitle: '一次抓错物体的松爪',
    focus: '第 10 轮，夹爪在黑盒上方正常松开，落下的却是黄色星形块。另有 3 轮耗尽动作预算、3 轮中止。完整任务成功率为 65%，结果限于这组台架和指令。',
    image: { file: 'green.jpg', alt: '红柱已经入棕盒，UR5 机械臂夹起绿色圆柱' },
    credit: 'UR5 真机实拍',
    links: [
      { title: '复现仓库', href: lingBot },
      { title: '逐轮日志', href: lingBot + '/blob/main/data/trials.csv' },
      { title: '双视角实拍', href: lingBot + '/blob/main/assets/media/trials.mp4' },
    ],
    results: [
      { task: '红柱入棕盒', successes: 20, total: 20 },
      { task: '夹起绿柱', successes: 17, total: 20 },
      { task: '绿柱入黑盒', successes: 13, total: 20 },
    ],
    figures: [
      { file: 'red.jpg', alt: '夹爪夹住红柱移向左侧棕盒', caption: '第一步，抓取红柱。' },
      { file: 'green.jpg', alt: '夹爪从桌面拾起绿柱', caption: '红柱入盒后，抓取绿柱。' },
      { file: 'place.jpg', alt: '机械臂在右侧黑盒上方放下绿柱', caption: '最后，将绿柱放进黑盒。' },
    ],
  },
  {
    slug: 'real2sim',
    title: 'Real2SimLab',
    collection: 'Real2Sim2Real',
    topic: '仿真重建',
    content: '给出一段落球录像，哪种方法能在仿真里还原运动轨迹？用一条命令在相同条件下比较重建效果。',
    approach: '方法和评测基准各接入一次，就能组合测试。平台记录输入和运行配置，在隔离环境中执行程序，再离线重复运行，检查结果能否复现。',
    focusTitle: 'Awesome-Real2Sim 研究地图',
    focus: '从近 300 篇论文中，按建模方法、物理现象或评测方式查找相关工作。例如，想复现一个球的弹跳过程，可以从运动轨迹和物理参数估计两条线索入手。',
    image: { file: 'benchmarks.png', alt: '论文图 5 对比多米诺骨牌、落球和机械臂操作等评测任务' },
    fit: 'contain',
    credit: 'Real2SimLab 论文 · 图 5',
    links: [
      { title: 'Real2SimLab', href: 'https://github.com/Real2SimHub/Real2SimLab' },
      { title: 'Awesome-Real2Sim', href: 'https://github.com/Real2SimHub/Awesome-Real2Sim' },
      { title: '阅读论文', href: 'https://arxiv.org/pdf/2611.34849' },
    ],
    figures: [
      { file: 'roadmap.png', alt: '实景转仿真研究方向与代表性方法分类', caption: 'Awesome-Real2Sim 研究地图，见 Yongchang Zhang 等人论文图 3（CC BY 4.0）。' },
    ],
  },
  {
    slug: 'robot-use-agent',
    title: 'Robot Use Agent',
    collection: '仿真演示',
    topic: '工具使用与界面操控',
    content: '机械手怎样扣动喷壶扳机？智能体怎样按中文指令切换到指尖视角？两段录像展示从界面到动作的过程。',
    approach: '先看 DexJoCo 的喷壶浇花示范。机械手要握住瓶身、扣动扳机，让喷嘴连续 30 个控制步对准盆栽，才算完成任务。',
    focusTitle: '谁在控制长销抓取',
    focus: 'Skydive 根据中文指令切换相机并启动网页内置的抓取演示。控制器按预设轨迹驱动手腕和手指。自主规划动作、根据画面纠偏和真机控制仍待验证。',
    image: { file: 'water.jpg', alt: '仿真机械手持红色喷壶对准盆栽' },
    credit: 'DexJoCo 仿真示范',
    clips: [
      { file: 'water.mp4', poster: 'water.jpg', caption: '喷壶浇花 · 双视角观察手指如何握住瓶身、扣动扳机。' },
      { file: 'pin.mp4', poster: 'pin.jpg', caption: '长销抓取 · 四个同步视角记录指尖闭合、长销离开桌面的过程。' },
    ],
  },
  {
    slug: 'assembly',
    title: '双手插销装配',
    collection: '仿真演示',
    topic: '双臂协作',
    content: '左手抵住底座，右手对准孔位插入销钉。两只手都撤离后，橙色销钉还能稳稳留在孔里吗？',
    approach: '在 MuJoCo 中给两台 Franka 机械臂各装一只 Allegro 四指手。左手用三指抵住蓝色底座，右手握紧橙色插销，将它竖直送进孔内。',
    focusTitle: '松手后再看结果',
    focus: '装配录像保留了双手松开、撤离的过程，可以观察到底座保持稳定，销钉留在孔内。片中也记录了长销搬运和两指捏取方块。',
    image: { file: 'assembly.jpg', alt: '两只四指手配合，将橙色插销插进蓝色底座' },
    credit: 'MuJoCo 仿真录像',
    clips: [{ file: 'assembly.mp4', poster: 'assembly.jpg', caption: '从单手搬运到双手装配 · 长销搬运、方块捏取和插销装配。' }],
  },
  {
    slug: 'tactile',
    title: 'TacCoRL 触觉反馈',
    collection: '触觉感知',
    topic: '仿真到真机',
    content: '夹爪挡住视线时，机器人还能感觉到试管碰到了孔沿。TacCoRL 让机器人借助指尖的反馈调整动作。',
    approach: '将触觉信号引入视觉语言动作模型，在仿真环境中通过强化学习调整抓取策略，再用带触觉传感器的双臂平台测试拼块、试管插入和双臂交接等任务。',
    focusTitle: '试管插入实验',
    focus: '在论文报告的真机试管插入实验中，经过强化学习后，使用视觉的策略成功率为 35%，加入触觉反馈后为 70%。图中展示的是同一研究中的双臂交接任务。',
    image: { file: 'taccorl-fig5-handover.jpg', alt: '两只带有橙色触觉指尖的夹爪交接试管' },
    credit: 'TacCoRL 论文 · 图 5',
    links: [
      { title: 'TacCoRL 项目与演示', href: 'https://tac-corl.github.io/' },
      { title: '阅读论文', href: 'https://tac-corl.github.io/assets/TacCoRL_260911.pdf' },
    ],
    figures: [
      { file: 'taccorl-figure8a.jpg', alt: '两台 PiPER 机械臂和居中的前视相机', caption: '松灵 PiPER 双臂实验平台，见 Siyu Ma 等人论文图 8(a)（CC BY 4.0）。' },
    ],
  },
];

const prototypes: Project[] = [
  {
    slug: 'camera-rover',
    title: '导航跟拍机器人 DIY',
    collection: '方案设计',
    topic: '自主导航',
    members: '肖云帆、陈点、谢兴容',
    content: '参考妙动 Beni 的跟拍方式，设计一台能跟着人移动、绕开障碍并保持取景的小型机器人。',
    approach: '从 Open-Beni 公开的控制算法和仿真模型入手，比较两轮、三轮和四轮底盘。计划拆解样机，研究供电、驱动和关节结构，再集成相机与外壳。',
    focusTitle: '样机设计目标',
    focus: '分别测试跟拍稳定性、避障、速度和越障能力。最高时速 28 km/h 和越过 28 cm 高的障碍物是设计目标，需在样机上逐项验证。',
    image: { file: 'beni.webp', alt: '妙动 Beni 两轮跟拍机器人产品图' },
    fit: 'product',
    credit: '设计参考 · 妙动 Beni',
    links: [
      { title: 'Beni 产品页', href: 'https://www.mondorobotics.com/zh-cn/pages/beni-camera-robot' },
      { title: 'Open-Beni', href: 'https://github.com/Mondo-Robotics/open-beni' },
    ],
  },
  {
    slug: 'phone-rover',
    title: '轮式手机壳机器人',
    collection: '方案设计',
    topic: '桌面跟拍',
    content: '把轮式底盘做进可拆卸的手机壳，让普通手机也能在桌面上移动、转向，跟随人物拍摄。',
    approach: '荣耀与矽递科技在发布会上演示了用 Robot Phone 控制机甲小车。我们借鉴手机与底盘联动的思路，把重点放在可拆卸的外壳和轮架上。',
    focusTitle: '从外壳开始试装',
    focus: '先用 3D 打印制作外壳和轮架，检查轮子能否自由转动、手机能否稳固安装。装上手机后，再观察底盘转向时的画面是否平稳。',
    image: { file: 'phone.jpg', alt: '荣耀与矽递科技发布会现场，Robot Phone 安装在机甲小车上' },
    credit: '设计参考 · 荣耀发布会',
    links: [
      { title: '荣耀 Robot Phone', href: 'https://www.honor.com/cn/phones/honor-robot-phone/' },
      { title: '发布会演示', href: 'https://www.honor.com/cn/news/honor-robot-phone-launch/' },
      { title: '矽递机甲小车', href: 'https://wiki.seeedstudio.com/xiao_robot_kit_getting_started/' },
    ],
  },
  {
    slug: 'palm-companion',
    title: '中国移动「掌心云伴」',
    collection: '嵌入式开发',
    topic: '桌面陪伴',
    content: '把语音、视觉和触摸交互装进桌面机器人。听到说话声，它用屏幕表情和身体动作回应。',
    approach: '终端通过麦克风、摄像头和触控传感器采集信号，先过滤噪声、裁剪图像，再由云端模型分析语义和情绪。',
    focusTitle: '把回应变成动作',
    focus: '终端根据云端返回的信息切换表情、驱动舵机，并读取舵机回传的角度。设计面向儿童学习陪伴和老人的日常提醒。',
    image: { file: 'companion.webp', alt: '掌心云伴白色桌面机器人，正面屏幕显示笑脸' },
    fit: 'product',
    credit: '掌心云伴 · 产品图',
    figures: [{ file: 'companion-desk.jpg', alt: '掌心云伴放在教室课桌的书本旁', caption: '掌心云伴在教室课桌上的实拍。' }],
  },
  {
    slug: 'dexterous-hand',
    title: '14 自由度灵巧手',
    collection: '运动控制',
    topic: '柔顺力控',
    content: '手掌和手指结构件由 3D 打印制作，香橙派负责控制。触觉传感器反馈接触状态，让手指调整抓握力度。',
    approach: '先打印手掌和手指，按关节逐一装配。试装后可以直接修改尺寸，单独打印并更换某一段结构件。',
    focusTitle: '握稳物体要用多大力',
    focus: '香橙派根据指尖触觉反馈控制手指动作。接触物体后，通过柔顺力控调节抓握力度，兼顾抓稳物体与避免过度挤压。',
    image: { file: 'hand.jpg', alt: '工作台上的蓝色 3D 打印灵巧手，指节装有黑色执行器' },
    fit: 'contain',
    credit: '工作室实拍',
  },
];

export const projectGroups = [
  {
    id: 'demo',
    name: 'Demo',
    title: '任务演示',
    description: '给现有机器人一个具体任务，在仿真或真机上测试它能否完成。从听指令取物到双手装配，我们记录操作过程，也复盘失败的原因。',
    projects: demos,
  },
  {
    id: 'diy',
    name: 'DIY',
    title: '自主开发',
    description: '从跟拍、陪伴和抓握等需求出发，自己设计结构、电路和控制程序。用 3D 打印做出原型，再根据实测结果改进。',
    projects: prototypes,
  },
];

export const projects = projectGroups.flatMap(group => group.projects);

type StudioEvent = {
  id: string;
  title: string;
  date: string;
  status: '暂定' | '已确定' | '已结束';
  description: string;
} & (
  | { action: 'contact' }
  | { action: 'project'; projectSlug: string }
  | { action?: undefined }
);

export const events: StudioEvent[] = [
  {
    id: 'robomeetparty',
    title: '行知具身工作室 RoboMeetParty',
    date: '2026 年 12 月底',
    status: '暂定',
    description: '嘉宾分享、开放麦和茶歇交流。带上你想做的项目，聊聊遇到的难题，认识愿意一起动手的伙伴。想上台分享，欢迎联系工作室。',
    action: 'contact',
  },
  {
    id: 'agibot-demoday',
    title: '智元 × 行知 DemoDay',
    date: '2027 年春学期',
    status: '暂定',
    description: '计划把“听指令取物”搬到真机上，现场展示灵犀 X2 如何找到指定物品、抓起并送回。',
    action: 'project',
    projectSlug: 'agibot-x2',
  },
];

const wiki = 'https://aq9xx9qvcb.feishu.cn/wiki/';
export const outputs = [
  {
    id: 'guide',
    title: '具身智能入门教程',
    body: '从机器人本体、运动控制读到视觉语言动作模型，了解仿真和真机部署的学习路径。',
    href: wiki + 'Qx8kwPDWGiF9ZYkjjWLcQLibnSe',
  },
  {
    id: 'library',
    title: '共建知识库',
    body: '查找算力配置、实验环境和设备选型建议，也欢迎补充自己用过的工具和资料。',
    href: wiki + 'MWBpwbiTeipH5EkWVzsc1CO3nQb',
  },
  {
    id: 'digest',
    title: '大群干货总结',
    body: '从社区讨论中整理的实操经验，涵盖机械臂排障、数据采集、技术路线和科创赛事。',
    href: wiki + 'IoCdwFVjZiLP9LkH4cncNfTFnlb',
  },
] as const;

export type DirectoryEntry = {
  id: string;
  name: string;
  link?: { href: string; logo: string; title?: string };
};

export const partners: DirectoryEntry[] = [
  {
    id: 'agibot',
    name: '智元机器人',
    link: { href: 'https://www.agibot.com/', logo: '/partners/agibot.png' },
  },
  {
    id: 'aliyun',
    name: '阿里云',
    link: { href: 'https://www.aliyun.com/', logo: '/partners/aliyun.svg' },
  },
  {
    id: 'xbotics',
    name: 'Xbotics 社区',
    link: {
      href: 'https://github.com/Xbotics-Embodied-AI-club',
      logo: '/partners/xbotics.png',
    },
  },
  {
    id: 'synxion',
    name: '舜行奇点',
    link: {
      href: 'https://ori.hangzhou.com.cn/ornews/content/2026-09/30/content_9325259.htm',
      logo: '/partners/synxion.webp',
      title: '杭州网关于舜行奇点创始人郭继舜发言的报道',
    },
  },
  {
    id: 'uestc-liren',
    name: '电子科技大学立人班',
    link: {
      href: 'https://news.uestc.edu.cn/info/1004/37771.htm',
      logo: '/partners/liren.png',
      title: '电子科技大学栋梁工程·立人班',
    },
  },
  {
    id: 'uestc-yingcai',
    name: '电子科技大学英才科协',
    link: {
      href: 'https://news.uestc.edu.cn/info/1004/2696.htm',
      logo: '/partners/yingcai.png',
      title: '电子科技大学对英才科协的介绍，配图为英才实验学院院徽',
    },
  },
];
