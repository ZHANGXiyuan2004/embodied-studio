# Animate UI

本站采用 Next.js、React 和 Motion 12。交互组件与动画图标基于同一份 [Animate UI 官方 registry](https://github.com/imskyleen/animate-ui/tree/efeb96ffd7a3b7a4868667e4ac3c346620fb3044/apps/www/registry)，许可证随[本地源码](../components/animate-ui/LICENSE.md)提供。原有组件目录和构建方式源自[个人主页](https://github.com/ZHANGXiyuan2004/ZHANGXiyuan2004.github.io/tree/e0cab6988f5c1828354b324742975f6898f1dd69)。

| 站内交互 | 实现方式 |
| --- | --- |
| 桌面章节导航和手机菜单 | 章节链接使用共享高亮和下划线，手机菜单使用 Radix Popover、Button 和 Menu |
| 首页标题与章节出现 | SplittingText、Fade |
| 工作室简介与抓放演示 | 简介使用 Radix Accordion 和 ChevronDown，演示使用 Button、Play 和 LoaderCircle |
| 首页按钮 | 三个入口使用 Highlight。微信复制参考 [Copy Button](https://animate-ui.com/docs/primitives/animate-ui/copy-button)，复制成功时在原位切换 Copy 和 Check，剪贴板不可用时提供手动复制框 |
| [项目展示](https://xingzhi-embodied-studio.pages.dev/#projects) | 项目卡片、详情页返回入口和外链使用 ArrowRight、ArrowLeft 和 ExternalLink |
| [活动举办](https://xingzhi-embodied-studio.pages.dev/#events) | 活动入口使用 PartyPopper |
| [内容产出](https://xingzhi-embodied-studio.pages.dev/#outputs) | 入门教程、共建知识库和大群干货总结分别使用 ClipboardList、Layers 和 UsersRound 的 `resource` 动画。悬停或键盘聚焦整行时，清单逐行绘制、图层收拢再展开、两个人像依次轻动。各播放一次，标题保持原位 |
| [合作伙伴](https://xingzhi-embodied-studio.pages.dev/#partners) | 标识和文字位置固定，悬停或键盘聚焦时名称变色，下划线从中心展开 |

## 交互与时长

[ActionGroup](../components/action-group.tsx) 使用 [Animate UI Highlight](https://animate-ui.com/docs/primitives/animate-ui/highlight) 的 parent 模式。组内共用一层背景，鼠标经过按钮之间的空隙时保持高亮。移出后优先返回键盘焦点，再返回当前章节。触屏点按不触发悬停。[本地 Highlight](../components/animate-ui/primitives/effects/highlight/index.tsx) 参考了[上游实现](https://github.com/imskyleen/animate-ui/blob/bb02a8258a0d50908c940b9d2cf17ef89ce3400b/packages/react/src/primitives/effects/highlight/index.tsx)的受控状态与尺寸监听，复制反馈变长或窗口缩放后会重新对齐。

[lib/motion.ts](../lib/motion.ts) 同时提供 Motion 参数和页面 CSS 变量。修改时长时只需修改这里。

| 时长 | 用途 |
| --- | --- |
| 220 ms | 高亮滑动、文字变色、下划线、链接图标、复制反馈与手机菜单 |
| 360 ms | 简介展开和收起、章节淡入、内容产出图标。桌面标题、简介和箭头共用一个进度值 |
| 480 ms | 项目列表与详情间的转场。封面移动和新页面入场同时完成 |

## 维护

在 [lib/studio.ts](../lib/studio.ts) 中维护 `projects`、`events`、`outputs` 和 `partners`。项目封面放在 [public/projects/](../public/projects/)，列表与详情页共用同一张图片。

增加图标时，从上述版本的 `icons/<name>/index.tsx` 取对应文件放入 `components/animate-ui/icons/<name>/`，将 registry 导入指向同目录下的本地组件。图标路径与动画变体沿用上游。ActionLink 将整条链接的悬停和键盘焦点传给 AnimateIcon。启用「减少动态效果」时，保留静态图形和焦点提示。

首页通过 Three.js 加载 [MuJoCo Menagerie 的 Franka Emika Panda 模型](https://github.com/google-deepmind/mujoco_menagerie/tree/370c43965323c0944b433b202aac5058b5f907a9/franka_emika_panda)。模型保留七轴关节和双指夹爪，网格经过简化与合并，采用 meshoptimizer 压缩为 GLB。场景从右前方斜俯视工作台。夹爪的逆运动学计入了底板厚度，落点通过相机射线与桌面求交获得。静态预览图从同一场景的初始姿态渲染，材质来源见[影像与数据来源](MEDIA.md)。鼠标或触屏先选中橙色方块，再点台面放置。键盘使用回车抓放、方向键定位。项目详情进退参考 [Isle & Thorne Collective](https://github.com/codrops/isle-thorne-collective)，支持跨文档 View Transitions 的浏览器会连接列表封面与详情封面。
