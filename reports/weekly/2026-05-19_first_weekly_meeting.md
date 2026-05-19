# 第一次周会 — 项目熟悉与框架介绍

**日期**：2026-05-19
**项目**：Hypoxia-Responsive Receptor-Shrouded Antibody–Polymer Nanoparticles
**类型**：首次项目熟悉周会（Onboarding）

---

## 一、本周目标回顾

由于是项目启动周，无上周计划。本阶段主要目标：

| 目标 | 状态 | 说明 |
|------|------|------|
| 项目初始化 | ✅ 完成 | 框架搭建、仓库初始化、GitHub推送 |
| 文献调研 | ✅ 完成 | 18篇文献深度综述 + 文献矩阵 |
| 实验方案设计 | ✅ 完成 | 3阶段9实验，SOP校准，方法学审查通过 |
| 论文框架撰写 | ✅ 完成 | Manuscript + ESI（.md + .docx） |
| 组会报告 | ✅ 完成 | 第一次组会报告已生成 |

---

## 二、项目框架总览（Onboarding）

### 2.1 目录结构

```
CC-research-framework-master/
├── user_input/          ⚠️ 只读 — 你的原始资料（ideas, SOPs, 模板, 参考文献）
├── data/
│   ├── raw_data/        ⚠️ 只读 — 原始实验数据
│   └── processed_data/  处理后的数据
├── literature/          文献库（综述、矩阵、阅读笔记、引用文件）
├── experiments/
│   ├── plans/           实验计划
│   ├── protocols/       详细实验步骤
│   └── characterization/ 表征方案
├── analysis/
│   ├── scripts/         分析脚本
│   ├── results/         分析结果
│   ├── figures/         图表输出
│   └── statistics/      统计分析
├── paper/               论文草稿、投稿、审稿
│   ├── draft_v1_manuscript.md/docx
│   ├── draft_v1_ESI.md/docx
│   └── generate_docx.js
├── meetings/            会议纪要
├── reports/             阶段报告和周报
├── project_management/  任务、决策、风险追踪
├── audit/               审计记录（方法学审查、数据审计、事实核查）
├── market_research/     市场/专利调研
├── templates/           模板文件
├── .claude/             Claude配置（agents, skills, rules）
│   ├── agents/          子Agent定义（11个）
│   ├── skills/          CLI技能（20个）
│   └── rules/           规则（8条）
└── CLAUDE.md            项目配置文件（规则中心）
```

### 2.2 目录权限速查

| 权限 | 目录 | 说明 |
|------|------|------|
| 🔒 **只读** | `user_input/`, `data/raw_data/` | Claude 绝对不得修改 |
| ✏️ 读写 | 其余所有目录 | Claude 可在你的许可下修改 |

---

## 三、Agent 介绍

Claude Code 有 **11 个子 Agent**，各有专长。调用方式：在任务描述中让 Claude 使用对应 Agent。

### 主 Agent（我，Claude Code）

**能力**：通用的交互式编程助手，可执行文件读写、代码生成、bash 命令、web 搜索等所有工具。

**你在当前窗口直接和我对话即可**，我会根据任务自动决定是否调用子 Agent。

### 子 Agent 列表

| Agent | 职责 | 何时调用 |
|-------|------|---------|
| **literature-researcher** | 文献检索、阅读、文献矩阵 | 需要查文献、下载引用时 |
| **experiment-planner** | 实验方案设计、分组对照 | 设计新实验时 |
| **scientific-writer** | 论文/报告/ESI写作 | 写论文、报告时 |
| **data-analyst** | 数据分析、统计、图表 | 分析实验数据时 |
| **data-auditor** | 数据完整性核验、统计复核 | 审计数据、核实结论时 |
| **fact-checker** | 文献引用和事实核查 | 验证引用是否正确时 |
| **methodology-reviewer** | 实验方法学审查 | 审查实验方案是否合理时 |
| **market-researcher** | 市场/行业/专利调研 | 做市场和专利分析时 |
| **meeting-manager** | 会议纪要生成 | 开周会/组会时 |
| **project-manager** | 任务拆解、进度追踪 | 制定项目计划时 |
| **supervisor** | 全局合规检查 | 检查规则遵守情况时 |

**核心原则**（核查分离）：写者不查，查者不写。
- scientific-writer 写完后由 fact-checker + data-auditor 核查
- experiment-planner 的方案由 methodology-reviewer 审查
- supervisor 监督所有人

---

## 四、你可以使用的命令（Skills）

你可以通过 `/skill-name` 调用标准化流程。共有 **20 个 skill**：

### 科研核心流程

| 命令 | 用途 | 示例场景 |
|------|------|---------|
| `/literature-review` | 文献调研全流程 | "帮我查一下缺氧响应纳米颗粒的最新文献" |
| `/experiment-planning` | 生成实验计划 | "基于这个假设设计一个实验方案" |
| `/data-analysis` | 执行数据分析 | "分析这批 ELISA 数据" |
| `/paper-writing` | 论文写作流程 | "帮我写论文的 Introduction" |
| `/phase-report` | 阶段报告 | "写一份 Phase 1 的总结报告" |
| `/weekly-meeting` | 每周例会（即当前所调用） | "开周会" |
| `/evidence-chain` | 证据链完整性检查 | "检查这个结论有没有数据支撑" |

### 审计与核查

| 命令 | 用途 |
|------|------|
| `/fact-check` | 事实核查 |
| `/data-audit` | 数据审计 |
| `/methodology-review` | 方法学审查 |
| `/risk-tracking` | 风险识别与追踪 |

### 文档与工具

| 命令 | 用途 |
|------|------|
| `/docx` | Word 文档生成和编辑 |
| `/pdf` | PDF 处理 |
| `/pptx` | PPT 生成 |
| `/xlsx` | Excel 处理 |
| `/frontend-design` | 前端/网页设计 |
| `/theme-factory` | 主题美化 |

### 其他

| 命令 | 用途 |
|------|------|
| `/find-skills` | 查找可安装的新 skill |
| `/internal-comms` | 内部通讯撰写 |
| `/skill-creator` | 自定义 skill 开发 |
| `/doc-coauthoring` | 文档协作 |

---

## 五、规则体系

### 8 条核心规则

| 规则 | 文件 | 级别 | 说明 |
|------|------|------|------|
| **只读区保护** | `readonly-zones.md` | **P0** | `user_input/` 和 `data/raw_data/` 不可修改 |
| **证据链** | `evidence-chain.md` | P1 | 结论必须标注来源 |
| **核查分离** | `separation-of-duties.md` | P1 | 写者不查，查者不写 |
| **优先级体系** | `priority-system.md` | P1 | P0/P1/P2/P3 四级 |
| **安全与伦理** | `safety-ethics.md` | P0 | 化学/生物实验安全提醒 |
| **文献引用规范** | `literature-rules.md` | P1 | 谷歌学术 + RIS格式 |
| **数据管理规范** | `data-management.md` | P1 | 原始数据不可删 |
| **结构化输出** | `output-format.md` | P2 | 统一输出格式 |

### 四级优先级

| 级别 | 定义 | 响应时间 |
|------|------|---------|
| **P0** 🚨 | 影响数据真实性、伦理、安全 | 立即 |
| **P1** ⚠️ | 影响实验设计、核心结论 | 24h |
| **P2** 📋 | 影响进度、写作质量 | 本周 |
| **P3** 🔧 | 可优化但不紧急 | 有空时 |

---

## 六、已有产出清单

| 产出 | 路径 | 状态 |
|------|------|------|
| 实验SOP（3份） | `user_input/sops/` | ✅ 已提供 |
| 参考文献（包括 CS 模板） | `user_input/references/` | ✅ 已提供 |
| 研究计划书 | `user_input/ideas/shrouding polymer plan_5.19.docx` | ✅ 已提供 |
| 深度文献综述（18篇） | `literature/2026-05-19_deep_literature_review.md` | ✅ A级7篇 |
| 文献矩阵 | `literature/literature_matrix/` | ✅ |
| 参考文献列表 | `literature/references_list.md` | ✅ 24篇 |
| 实验计划 v2 | `experiments/plans/2026-05-19_experiment_plan.md` | ✅ SOP校准 |
| 实验 Protocol（3份） | `experiments/protocols/` | ✅ |
| 表征方案 | `experiments/characterization/2026-05-19_characterization_plan.md` | ✅ |
| 方法学审查报告 | `audit/methodology_review/2026-05-19_methodology_review.md` | ✅ 2个P0已修复 |
| 论文手稿 | `paper/draft_v1_manuscript.md` | ✅ 框架完成 |
| ESI 补充材料 | `paper/draft_v1_ESI.md` | ✅ 框架完成 |
| Word 文档 | `paper/draft_v1_manuscript.docx` + `draft_v1_ESI.docx` | ✅ |
| 第一次组会报告 | `meetings/2026-05-19_first_group_meeting.md` | ✅ |
| GitHub 仓库 | https://github.com/yyd-CNE/CC-research-framework | ✅ 已推送 |

---

## 七、下周计划

| 任务 | 优先级 | 说明 |
|------|--------|------|
| 启动 IONP 合成（实验 1a） | P0 | 按照 SOP 01 开始水热合成 |
| 准备关键试剂订购清单 | P1 | anti-FITC, mPEG-NH₂, AZO前体等 |
| 熟悉 DLS/Zeta 仪器操作 | P1 | 确认仪器培训和机时 |
| 确定第一批实验时间表 | P1 | 协调合成、表征和设备使用 |

---

## 八、需要你确认的问题

- [ ] **第一步实验启动**：是否准备开始 Phase 1 的 IONP 合成？需要安排高压釜使用时间
- [ ] **试剂订购**：anti-FITC 抗体和 mPEG-NH₂ 等关键试剂是否可以立即订购？预算是否有约束？
- [ ] **TEM 机时**：TEM 表征是院内还是需要外协？
- [ ] **论文数据填充**：你计划何时开始填入实验数据？

---

## 九、归档路径

| 文件 | 路径 |
|------|------|
| 本次周会纪要 | `meetings/2026-05-19_first_weekly_meeting.md` |
| 周报 | `reports/weekly/2026-05-19_weekly_report.md` |
