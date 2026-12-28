# 软件定义汽车（SDV）最新进展

更新：2026-12-28。状态：行业进展综述加 6 篇论文全文精读（5 篇 OA 加 1 篇用户 inbox 入库，2026-12-28 完成），逐篇结论见文末。

## 一句话结论

SDV 已从概念期进入量产架构切换期：中央计算加区域控制（zonal）成为主流终局形态，竞争焦点从「能不能 OTA」转到软件平台、虚拟化与验证、功能安全与网络安全合规、以及 AI 定义汽车（AIDV）的衔接。

## 主要进展

### 1. E/E 架构：中央计算 + 区域控制量产化

- 行业调查显示超过 90% 的 OEM 已承诺 zonal 架构，约 80% 已开始迁移，Tesla、Rivian 和中国新势力（NIO、BYD 等）领先。
- 终局不是一台中央电脑：计算向中央 HPC 集中，配电和确定性实时控制留在区域控制器。BMW Neue Klasse 为四台中央电脑加三台区域控制器，线束缩短约 600 米。
- 大众中国 CEA 区域架构已投产，首车计划 2026 年一季度上路，从立项到投产约 18 个月。
- 中国车企进入中央集成阶段：中央计算平台 + 区域控制器 + 高速以太骨干 + SOA/AI OS + 安全冗余 + 车云协同，舱驾一体和全域 OTA 成标配叙事。

### 2. 软件平台：各家自研 OS 并行，开源基础层成形

- OEM 平台：GM Ultifi、Stellantis STLA Brain、Mercedes MB.OS、Toyota Arene OS、Hyundai Pleos/ccNC、大众 CARIAD 与 Rivian 合资的 zonal 平台（2027 年量产目标）。
- Stellantis 于 2026 年 5 月扩大与 Applied Intuition 的合作，把 Vehicle OS、座舱智能和自动驾驶系统带入下一代 STLA Brain，重点是软件开发、仿真、验证和部署加速。
- 开源与标准：AUTOSAR Classic 与 Adaptive 长期共存，Adaptive 管 HPC 上的服务化软件，Classic 管硬实时 ECU。Eclipse SDV 的 S-CORE 开源安全核心栈 2026 年推进到 0.8/0.9 版，目标是可安全认证的 1.0；德国 VDA 备忘录签约方从 2025 年 6 月的 11 家增至 2026 年 1 月约 32 家。SOAFEE 把云原生容器与编排带入车载计算。

### 3. 虚拟化、仿真与验证成为瓶颈和机会

- 中央化使软件集成复杂度、混合关键性调度和实时验证要求显著上升，OTA 持续部署与 ISO 26262 传统认证流程冲突。
- 与用户背景直接相关的论文方向：SDV 虚拟化与微服务架构评估、模块化参考架构与联合仿真平台、汽车数字孪生建模语言综述。
- 工具链 AI 化开始落地，如需求到代码、AUTOSAR 配置辅助和带 MISRA/AUTOSAR 感知的静态分析。

### 4. 合规：软件质量变成可认证的车队级义务

- UNECE R155（网络安全）与 R156（软件更新）扩展到最后批准类别，欧盟 Cyber Resilience Act 带来 SBOM 与事件报告义务，中国 GB 44495/44496 成为市场门槛。
- ISO 26262 第三版为 AI 与 SDV 时代修订中，SOTIF 成为 ADAS 型式批准的事实要求。

### 5. 下一站：AI 定义汽车（AIDV）

- 行业叙事从 SDV 转向 AIDV：端侧大模型/VLA 常驻、统一算力池、车云协同、48V 加智能配电、线控底盘与 EEA 融合。
- 风险点：组织与技能短板（软件和集成人才）被调查列为比技术更陡的障碍；各家 OS 互不兼容，平台碎片化类似智能手机早期。

## 候选论文（2026-12-28 检索）

见同目录 manifest.json。推荐 5 篇已下载精读，另 2 篇 OA 候选（Android Automotive、SDV 漏洞管理）未下载；缺全文 3 篇中 Jiang 2024（SAE E/E 架构）已由用户 inbox PDF 补齐精读，余 2 篇见 missing-fulltext.md。

## 阅读顺序建议

1. The Rise of the Software-Defined Vehicle（总览）
2. Virtualization & Microservice Architecture for SDVs（虚拟化）
3. A Modular Reference Architecture and Co-Simulation Platform（联合仿真）
4. AI-Driven ADAS in SDVs（安全与生命周期）
5. A Survey of Modeling Languages for Automotive Digital Twins（数字孪生）

## 已精读 6 篇的一句话结论（2026-12-28）

1. **Liotou et al. 2026（总览）**：SDV 本质是软件成为实现、修改和扩展车辆功能的主要机制，中央计算加区域控制、SOA/中间件和 OTA 生命周期管理是技术底座，功能安全再认证、网络安全、互操作和数据规模是未闭合的系统级挑战。
2. **Wen et al. 2024（虚拟化）**：容器与 KVM 相对裸机的 CPU/内存/网络损失大多 0–5%，主要代价在磁盘 I/O（容器约 5–15%、KVM 最高约 35%）；Autoware 拆成适量容器用 k3s 编排，amd64 启动甚至比裸机快约 18%，拆太细（26 个）或 ARM64 上则变慢，容器粒度必须实测标定。
3. **Li et al. 2026（联合仿真）**：把 SDV 拆成感知、通信、决策、执行四个带类型接口的可替换模块，嵌入云-雾-边 SD-IoV 框架，在 OMNeT++/SUMO/Veins 上做 SiL 联合仿真试验台；证明机制按设计工作，不是性能基准或安全保证，多条路径未行使。
4. **Vishnoi et al. 2026（AI ADAS）**：可信部署关键不在感知模型，而在 AI 性能监控、SOTIF、网络安全、场景验证和以人为中心设计的全生命周期治理闭环；该文为定性综述，无实验定量对比。
5. **Pfeiffer et al. 2026（数字孪生建模）**：专家眼中数字孪生最有价值的是运行期 as-operated 表示；建模语言真实图景是领域专用、多模型并存、工具碎片化，UML/SysML 使用远低于文献预期，模型与工具集成是落地瓶颈。

6. **Jiang 2024（E/E 架构，SAE）**：区域化 E/E 架构加中央 HPC 是 SDV 最合适的底座，HPC 动态资源分配、Adaptive AUTOSAR 加 hypervisor、车载以太网/TSN、OTA、全生命周期网络安全五项关键技术缺一不可，量产过渡期最现实的是域控与区域混合架构。

逐篇笔记在 notes/ 下，PDF 在 pdfs/ 下，BibTeX 为 references.bib。
