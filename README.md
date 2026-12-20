# 行知具身工作室 · Xingzhi Embodied AI Studio

行知具身工作室依托[电子科技大学交叉学科协会](https://uestc-ia.github.io/)成立，面向全校开展具身智能研究和机器人开发。开源社区有 **700+** 名成员，核心团队有 **40+** 人。研究生和高年级本科生带着新成员复现开源模型、设计机械结构，在仿真中测试抓取策略，再到真机上验证。

[工作室官网](https://xingzhi-embodied-studio.pages.dev/) · [项目展示](#项目展示) · [活动举办](#活动举办) · [内容产出](#内容产出) · [合作伙伴](#合作伙伴) · [如何参与](#如何参与)

## 项目展示

点击图片或项目名称查看详情。图下标明了原型设计参考、实验记录和演示来源，完整署名见[图片与视频来源](docs/MEDIA.md)。

### Demo 任务演示

在现有机器人和仿真平台上测试取物、分拣与装配，结合录像和实验日志分析机器人在哪一步遇到了困难。

<table>
  <tr>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/agibot-x2/"><img src="public/projects/x2.webp" height="100" alt="智元灵犀 X2 在 MWC 2026 展示现场挥手，JJxFile 摄"><br><strong>智元机器人共建项目</strong></a><br>
      在仿真中听指令取物<br>
      <a href="https://www.agibot.com.cn/products/X2">灵犀 X2 产品介绍</a>
    </td>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/piper/"><img src="public/projects/piper.webp" height="100" alt="松灵 PiPER 六轴机械臂产品图"><br><strong>松灵 PiPER 抓取</strong></a><br>
      在仿真中规划轨迹，用真机试抓<br>
      <a href="https://www.agilex.ai/products/piper-6-dof-robotic-arm">松灵 PiPER 产品介绍</a>
    </td>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/fast-wam/"><img src="public/projects/long.jpg" height="100" alt="LIBERO 长程任务中，机械臂将摩卡壶放到炉灶上"><br><strong>Fast-WAM × LIBERO</strong></a><br>
      仿真评测 · 1,943 / 2,000 轮成功<br>
      <a href="https://github.com/fengyixun666/Fast-WAM-LIBERO/blob/main/data/tasks.csv">逐任务结果</a>
    </td>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/lingbot-ur5/"><img src="public/projects/red.jpg" height="100" alt="UR5 夹起红柱，准备放入棕盒"><br><strong>LingBot-VA × UR5</strong></a><br>
      真机分拣 · 13 / 20 轮按序完成<br>
      <a href="https://github.com/fengyixun666/LingBot-VA-UR5/blob/main/data/trials.csv">逐轮结果</a>
    </td>
  </tr>
  <tr>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/real2sim/"><img src="public/projects/roadmap.png" height="100" alt="Awesome-Real2Sim 的实景转仿真研究路线图"><br><strong>Real2SimLab</strong></a><br>
      从实拍录像重建仿真场景<br>
      <a href="https://github.com/Real2SimHub/Real2SimLab">平台代码</a>
    </td>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/robot-use-agent/"><img src="public/projects/pin.jpg" height="100" alt="仿真中的四个同步视角记录机械手抓起长销"><br><strong>Robot Use Agent</strong></a><br>
      用中文指令操作仿真界面<br>
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/pin.mp4">长销抓取录像</a>
    </td>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/assembly/"><img src="public/projects/assembly.jpg" height="100" alt="两只 Allegro 灵巧手配合将插销送入底座"><br><strong>双手插销装配</strong></a><br>
      左手固定底座，右手对准孔位<br>
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/assembly.mp4">双手装配录像</a>
    </td>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/tactile/"><img src="public/projects/taccorl-fig5-handover.jpg" height="100" alt="TacCoRL 论文中两只夹爪交接试管的真机画面"><br><strong>TacCoRL 触觉反馈</strong></a><br>
      借助指尖触觉调整试管姿态<br>
      <a href="https://tac-corl.github.io/">论文与真机演示</a>
    </td>
  </tr>
</table>

#### 实验日志与演示

- **Fast-WAM 仿真评测**　四个任务套件各运行 500 轮，整体成功率为 97.15%。57 次失败中，26 次发生在长程任务。另一组实验固定 Optional-IDM 权重，比较只用首帧和生成未来视频两种推理方式。详见[实验日志](https://github.com/fengyixun666/Fast-WAM-LIBERO/blob/main/docs/engineering.zh-CN.md)和[双壶上灶对照录像](https://github.com/fengyixun666/Fast-WAM-LIBERO/blob/main/assets/media/moka-pots.mp4)。
- **LingBot-VA 真机分拣**　用双相机采集 65 条示教轨迹，60 条用于微调，5 条用于验证。在同一台架上，机器人按指令先把红柱放进棕盒、再把绿柱放进黑盒的成功率为 65%。对照[逐段日志](https://github.com/fengyixun666/LingBot-VA-UR5/blob/main/data/chunks.csv)和[四轮实拍](https://github.com/fengyixun666/LingBot-VA-UR5/blob/main/assets/media/trials.mp4)，可以看到第 10 轮虽然在黑盒上方松了爪，放进去的却是黄星。
- **Real2SimLab**　[平台论文](https://arxiv.org/pdf/2611.34849)介绍怎样统一实验条件、离线复现并比较不同方法。[Awesome-Real2Sim](https://github.com/Real2SimHub/Awesome-Real2Sim) 整理了近 300 篇相关论文，可按建模方法、物理现象和评测方式查找。
- **Robot Use Agent**　[喷壶浇花](https://xingzhi-embodied-studio.pages.dev/projects/water.mp4)来自 DexJoCo 示范录像。[长销抓取](https://xingzhi-embodied-studio.pages.dev/projects/pin.mp4)中，Skydive 根据中文指令切换到指尖相机并启动演示，控制器按预设轨迹驱动机械臂和手指。

### DIY 自主开发

从跟拍、桌面陪伴和抓握等需求出发，设计产品外形、机械结构和控制系统。

<table>
  <tr>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/camera-rover/"><img src="public/projects/beni.webp" height="100" alt="妙动 Beni 跟拍机器人参考图"><br><strong>导航跟拍机器人 DIY</strong></a><br>
      让底盘跟随人物移动并避障<br>
      <a href="https://www.mondorobotics.com/zh-cn/pages/beni-camera-robot">设计参考 · 妙动 Beni</a>
    </td>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/phone-rover/"><img src="public/projects/phone.jpg" height="100" alt="荣耀与矽递科技在发布会演示手机控制机甲小车"><br><strong>轮式手机壳机器人</strong></a><br>
      把轮式底盘装进可拆卸手机壳<br>
      <a href="https://www.honor.com/cn/news/honor-robot-phone-launch/">设计参考 · 荣耀 × 矽递科技</a>
    </td>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/palm-companion/"><img src="public/projects/companion.webp" height="100" alt="掌心云伴桌面机器人的表情屏和外壳"><br><strong>中国移动「掌心云伴」</strong></a><br>
      用表情和动作回应语音与触摸<br>
      桌面陪伴机器人原型
    </td>
    <td width="25%" align="center" valign="top">
      <a href="https://xingzhi-embodied-studio.pages.dev/projects/dexterous-hand/"><img src="public/projects/hand.jpg" height="100" alt="3D 打印的灵巧手手掌、手指及关节"><br><strong>14 自由度灵巧手</strong></a><br>
      根据触觉信号调整抓握力度<br>
      3D 打印与柔顺力控
    </td>
  </tr>
</table>

我们围绕 RoboMaster、嵌入式芯片与系统设计竞赛、电子设计竞赛和物联网设计竞赛，开展嵌入式与运动控制设计。在 14 自由度灵巧手上，香橙派主控根据触觉传感器反馈调节抓握力度，手掌与手指结构件均由 3D 打印制作。

## 活动举办

- **行知具身工作室 RoboMeetParty**（暂定 2026 年 12 月底）　通过嘉宾分享和开放麦，聊聊你想做的机器人项目，认识可以一起动手的伙伴。
- **智元 × 行知 DemoDay**（暂定 2027 年春学期）　计划用真机展示智元机器人共建项目。

## 内容产出

以下资料在飞书中维护，访问时可能需要登录。

- [具身智能入门教程](https://aq9xx9qvcb.feishu.cn/wiki/Qx8kwPDWGiF9ZYkjjWLcQLibnSe)　从机器人本体和运动控制入门，了解仿真、真机部署与视觉语言动作模型。
- [共建知识库](https://aq9xx9qvcb.feishu.cn/wiki/MWBpwbiTeipH5EkWVzsc1CO3nQb)　查阅算力配置、实验环境和设备选型建议，也欢迎补充自己的笔记。
- [大群干货总结](https://aq9xx9qvcb.feishu.cn/wiki/IoCdwFVjZiLP9LkH4cncNfTFnlb)　回看工作室开源社区关于机械臂排障、数据采集和科创赛事的讨论。

## 合作伙伴

我们与[智元机器人](https://www.agibot.com/)达成了初步合作意向，正在商谈真机支持和定期项目交流。企业和社区伙伴还包括[阿里云](https://www.aliyun.com/)、[Xbotics 社区](https://github.com/Xbotics-Embodied-AI-club)和[舜行奇点](https://ori.hangzhou.com.cn/ornews/content/2026-09/30/content_9325259.htm)。

电子科技大学英才实验学院、生命科学与技术学院和电子科技大学杭州校友会为工作室提供资源支持。校内伙伴还包括[电子科技大学立人班](https://news.uestc.edu.cn/info/1004/37771.htm)和[电子科技大学英才科协](https://news.uestc.edu.cn/info/1004/2696.htm)。

## 如何参与

工作室计划由研究生和高年级本科生带新成员选题、做原型、参加路演。已有原型的团队也可以邀请企业和经管方向的伙伴一起验证需求、打磨产品。

- **同学分享想法或 Demo**　描述一个具体问题、已经试过什么，以及下一步需要哪类帮助。有原型时附上仓库、演示链接和项目许可，方便其他同学接手一项具体任务。[分享想法或 Demo](https://github.com/ZHANGXiyuan2004/embodied-studio/issues/new?template=idea.yml)
- **企业、教师和社区伙伴**　可以从项目详情的「交流想法」联系团队，也可以直接提出测试场景、技术指导或合作课题。需要私下沟通时，官网首页的「联系我们」可复制工作室微信号。[参与项目](https://github.com/ZHANGXiyuan2004/embodied-studio/issues/new?template=collaborate.yml)

在[官网首页](https://xingzhi-embodied-studio.pages.dev/)可以操作 Franka Panda 机械臂抓放方块。想找伙伴一起做项目，也可以[浏览社区投稿](https://github.com/ZHANGXiyuan2004/embodied-studio/issues?q=is%3Aissue+label%3Aidea)。

## 本地预览

使用 Node.js 22 或更新版本。

```sh
npm ci
npm run dev
```

开发预览地址为 <http://127.0.0.1:3000>。运行 `npm test` 校验器材状态流转，`npm run build` 生成静态网站到 `out/`。

开发服务器启动后，运行 `npx playwright test tests/hero-actions.spec.ts` 可复查首页标题排版、按钮交互和合作伙伴链接。首次使用可运行 `npx playwright install chromium` 安装测试浏览器。

## 更新网站内容

首页的四个栏目由 [lib/studio.ts](lib/studio.ts) 维护。各项目的 `slug` 和各列表中的 `id` 需保持唯一、稳定，以便已有链接继续有效。

- **项目展示**　分别在 `demos` 和 `prototypes` 中维护项目、人员和介绍，在 `projectGroups` 中维护分组及顺序。`demo` 对应「Demo 任务演示」，`diy` 对应「DIY 自主开发」。`projects` 由两组项目按展示顺序合并而成，无需单独维护。图片与视频放在 [public/projects/](public/projects/)，同时填写图片描述，在 [docs/MEDIA.md](docs/MEDIA.md) 记录来源，并同步更新上方图册。构建时会为每个项目生成 `/projects/<slug>/` 详情页。
- **活动举办**　在 `events` 中更新活动名称、时间和内容。日期尚未确定时标明「暂定」。
- **内容产出**　在 `outputs` 中维护资料标题和飞书文档直链。发布前检查链接和访问权限。
- **合作伙伴**　在 `partners` 中维护名称与链接。标识放在 [public/partners/](public/partners/)，图片来源记录在[第三方许可汇编](public/third-party-notices.txt)中。

## Cloudflare Pages

使用 Next.js 静态导出，网站从独立地址的根路径提供服务。以下命令使用已登录的 Wrangler 部署网站。

```sh
npm ci
npm run build
npx wrangler@4 pages deploy out --project-name xingzhi-embodied-studio --branch main
```

## 许可与署名

工作室及相应贡献者对各自的原创站点代码、Demo、教程和影音作品保留权利。欢迎体验在线演示、分享链接。企业希望把工作室原创 Demo 集成到产品中，或使用原创教程、视频开展培训，请先与相应权利人约定授权范围。附上作品链接、预期用途和分发方式即可发起洽谈。[完整权利声明](LICENSE) · [洽谈授权](https://xingzhi-embodied-studio.pages.dev/license/)

成员投稿和外链项目沿用各自的许可，作者保留其享有的权利。项目未标许可、或许可未涵盖拟议用途时，请先联系权利人。Franka Panda 模型及预览图遵循 Apache-2.0。工作室及合作伙伴标识的复用请与相应权利人联系。

本站的交互组件与动画图标取自 Animate UI 官方 registry。Animate UI 保留 Elliot Sutton 的 MIT + Commons Clause 条款。Lucide 图标沿用发行包的 ISC 声明，其中源自 Feather 的图标适用 MIT。参考主页的构建配置和工具保留来源说明。更新运行依赖或复制组件时，请同步核对随网页分发的版权及许可全文。[第三方许可汇编](public/third-party-notices.txt) · [Animate UI 来源](docs/ANIMATE_UI.md)
