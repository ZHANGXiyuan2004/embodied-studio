# 项目影像与数据来源

本页对应[项目展示](https://xingzhi-embodied-studio.pages.dev/#projects)和 [README 图册](../README.md)。[项目素材](../public/projects/)来自工作室介绍、实际实验记录、产品资料和论文。网页中的统计图按表格数据绘制。示范录像、实机测试和设计参考在各项目中分别标注。

## 首页 Franka 抓放工作台

[Franka Panda 模型与预览图](../public/third-party-notices.txt)沿用 Apache-2.0 许可。预览图由交互场景的初始帧直接渲染。三维桌板、固定座、螺栓和线缆由 [Three.js 场景代码](../components/arm/workbench.ts)构建。工作台是仿真演示，室内背景取自以下全景素材。

- `arm/oak.webp` 使用 Jenelle van Heerden 的 [Oak Veneer 03](https://polyhaven.com/a/oak_veneer_03) 漫反射贴图。
- `arm/studio.webp` 使用 Greg Zaal 的 [Poly Haven Studio](https://polyhaven.com/a/poly_haven_studio) 室内全景，转成 sRGB WebP，用于环境反射和背景虚化。两张贴图均遵循 [Poly Haven 的 CC0 许可](https://polyhaven.com/license)。

## Demo 任务演示

| 项目 | 素材和出处 |
| --- | --- |
| 智元机器人共建项目 | `x2.webp` 由 [JJxFile 在 MWC 2026 拍摄的 AGIBOT X2 照片](https://commons.wikimedia.org/wiki/File:AGIBOT-X2-_by_JxFile_MWC26.jpg)等比缩小并转为 WebP，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。该图展示[灵犀 X2](https://www.agibot.com.cn/products/X2)本体，工作室的取物任务处于仿真阶段。 |
| Fast-WAM × LIBERO | `spatial.jpg`、`long.jpg` 来自工作室介绍第 5 页。详情中的两张双视角截图选自 [fengyixun666 的实验录像](https://github.com/fengyixun666/Fast-WAM-LIBERO/blob/d4fecea2ad781181d314c30c80939d2e89ab2024/docs/media.md)，仅截取模拟器的外部与腕部相机观测，保留原帧。 |
| TacCoRL 触觉反馈 | 双臂交接试管和触觉实验台的图片取自 [TacCoRL 论文](#研究项目图片署名)的图 5 和图 8(a)。 |
| LingBot-VA × UR5 | `red.jpg`、`green.jpg`、`place.jpg` 来自工作室介绍第 6 页，按红柱入盒、夹起绿柱和绿柱入盒排序。[原始录像索引](https://github.com/fengyixun666/LingBot-VA-UR5/blob/6986bbde59045799d673fb008f32914863d3967d/docs/media.md)提供 4 轮实拍与时间点，片段省略了部分等待时间。 |

### 统计口径

- **Fast-WAM**　按 [data/tasks.csv](https://github.com/fengyixun666/Fast-WAM-LIBERO/blob/d4fecea2ad781181d314c30c80939d2e89ab2024/data/tasks.csv) 的主评测记录汇总。四组各有 10 个任务，每任务 50 轮。空间关系 487、物体识别 499、目标变化 483、长程操作 474，共成功 1,943 轮，成功率 97.15%。
- **两段对照实验**　`fast-pair.webp` 为[双壶上灶](https://github.com/fengyixun666/Fast-WAM-LIBERO/blob/d4fecea2ad781181d314c30c80939d2e89ab2024/assets/media/moka-pots.mp4)的 Long 8 试次 8、第 148 帧。`mug-pair.webp` 为[摆放白杯和布丁](https://github.com/fengyixun666/Fast-WAM-LIBERO/blob/d4fecea2ad781181d314c30c80939d2e89ab2024/assets/media/mug-pudding.mp4)的 Long 6 试次 2、第 84 帧。帧号从 0 起算。两段均来自 Optional-IDM 的首帧模式，独立于上述 2,000 轮主评测。
- **LingBot-VA**　按 [data/trials.csv](https://github.com/fengyixun666/LingBot-VA-UR5/blob/6986bbde59045799d673fb008f32914863d3967d/data/trials.csv) 的 20 轮固定台架、固定指令测试汇总。20 轮放好红柱，17 轮抓起绿柱，13 轮按序完成分拣。第 10 轮在黑盒上方松爪时拿的是黄星，按失败计。
- **TacCoRL**　试管插入的 35% 和 70% 来自[论文表 2](https://tac-corl.github.io/assets/TacCoRL_260911.pdf#page=7)，对应强化学习后纯视觉和视觉加触觉两种策略的真机测试。

## DIY 自主开发

| 项目 | 素材和出处 |
| --- | --- |
| 导航跟拍机器人 DIY | `beni.webp` 来自工作室介绍第 4 页，转为 WebP。[妙动 Beni](https://www.mondorobotics.com/zh-cn/pages/beni-camera-robot) 与 [Open-Beni](https://github.com/Mondo-Robotics/open-beni) 用于设计参考。28 km/h 和 28 cm 是工作室样机目标。 |
| 轮式手机壳机器人 | `phone.jpg` 来自工作室介绍第 4 页。画面是[荣耀与矽递科技发布会](https://www.honor.com/cn/news/honor-robot-phone-launch/)上的 Robot Phone 与[机甲小车](https://wiki.seeedstudio.com/xiao_robot_kit_getting_started/)。可拆卸轮式手机壳是工作室的设计方向。 |
| 中国移动「掌心云伴」 | `companion.webp` 和 `companion-desk.jpg` 来自工作室介绍第 11 页及「掌心云伴」项目材料，分别展示产品外观和教室场景。 |
| 14 自由度灵巧手 | `hand.jpg` 为工作室介绍第 12 页的样机照片，蓝色结构件由 3D 打印制作。 |

## 研究项目图片署名

**TacCoRL**　Siyu Ma、Yuqi Liang、Chang Yu 等，[《TacCoRL: Integrating Tactile Feedback into VLA via Simulation》](https://tac-corl.github.io/)，CoRL 2026。[OpenReview 论文记录](https://openreview.net/forum?id=H7b56xK590)标注 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。下列照片从项目官网提供的论文 PDF 中原样提取，未作修改。

- `taccorl-fig5-handover.jpg`　[图 5 第一行第三幅](https://tac-corl.github.io/assets/TacCoRL_260911.pdf#page=6)，双臂交接试管。
- `taccorl-figure8a.jpg`　[图 8(a)](https://tac-corl.github.io/assets/TacCoRL_260911.pdf#page=13)，AgileX PiPER 双臂实验平台与前置 RealSense D415 相机。

## 过往展示素材

| 项目 | 素材和出处 |
| --- | --- |
| 松灵 PiPER 抓取 | `piper.webp` 来自《行知具身工作室介绍》第 3 页，转为 WebP。[松灵 PiPER 六轴机械臂](https://www.agilex.ai/products/piper-6-dof-robotic-arm)。 |
| Robot Use Agent | `water.jpg`、`pin.jpg` 来自工作室介绍第 8 页。`water.mp4` 是 DexJoCo 浇花示范回放。`pin.mp4` 为工作室《灵巧手仿真展示材料》中的四视角记录，Skydive 切换视角、启动演示，控制器执行预设轨迹。 |
| 双手插销装配 | `assembly.jpg` 来自工作室介绍第 9 页。`assembly.mp4` 是《灵巧手仿真展示材料》中的 15 秒精华版，使用 MuJoCo、Franka 和 Allegro 四指手。站内三段录像均以 H.264 无声视频提供，保留原时序。 |

**Real2SimLab 与 Awesome-Real2Sim**　Yongchang Zhang 等，[《Real2SimLab: A Unified Platform for Real-to-Simulation Transfer》](https://arxiv.org/abs/2611.34849v1)，2026。论文采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。以下两幅图沿用论文原图，图中第三方标识及数据的来源见 [Real2SimLab NOTICE](https://github.com/Real2SimHub/Real2SimLab/blob/2cebe833f38ffa5065daba5221b918418b8159f7/NOTICE)。

- `benchmarks.png`　[图 5](https://arxiv.org/html/2611.34849v1#S4.F5)，Real2SimLab 支持的评测任务。
- `roadmap.png`　[图 3](https://arxiv.org/html/2611.34849v1#S2.F3)，Awesome-Real2Sim 整理的实景转仿真研究路线图。

## 使用说明

第三方图片、论文及外链录像的权利归各自作者或权利人。引用时请按原始来源的条款使用。工作室代码的权利声明不延伸到这些材料。另见 [Fast-WAM 复现仓库的来源说明](https://github.com/fengyixun666/Fast-WAM-LIBERO/blob/main/PROVENANCE.md)、[LingBot-VA 复现仓库的来源说明](https://github.com/fengyixun666/LingBot-VA-UR5/blob/main/PROVENANCE.md)与[网站依赖及标识署名](../public/third-party-notices.txt)。
