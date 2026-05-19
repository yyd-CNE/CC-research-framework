# 科研项目全流程管理框架

## 项目概述

本目录是一个通用、可扩展的科研项目管理系统，基于 Claude Code 构建。支持从项目启动到论文发表、审稿回复的完整科研生命周期。

---

## 一、只读区规则（最高优先级，P0）

以下目录为**只读区**，Claude **绝对不得**修改、删除、移动、覆盖、重命名其中的任何文件：

- `user_input/` — 用户提供的所有原始资料
- `data/raw_data/` — 原始实验数据

如需加工这些资料，必须先**复制**到对应工作区（如 `data/processed_data/`、`analysis/`），在副本上操作。原始文件保持不动。

---

## 二、科研证据链

所有重要结论必须标注证据来源。每个结论需包含以下信息（能提供多少提供多少）：

| 字段 | 说明 | 示例 |
|------|------|------|
| 来源类型 | 实验数据/文献/用户输入/推理假设/市场调研/专利/行业报告 | 实验数据 |
| 来源文件 | 文件路径或 DOI | `data/raw_data/exp001.csv` |
| 检索/实验日期 | 数据获取日期 | 2026-05-15 |
| 数据处理方法 | 清洗、归一化、统计方法 | t-test, p<0.05 |
| 分析脚本 | 代码路径 | `analysis/scripts/stat_test.py` |
| 置信度与不确定性 | 误差范围、置信区间 | 95% CI: [1.2, 3.4] |

---

## 三、核查分离规则

**写作者不得核查自己的结论**。具体映射：

| 执行 Agent | 产出 | 核查 Agent |
|------------|------|------------|
| scientific-writer | 报告/论文结论 | fact-checker + data-auditor |
| data-analyst | 数据分析结果 | data-auditor |
| literature-researcher | 文献综述结论 | fact-checker |
| experiment-planner | 实验设计方案 | methodology-reviewer |
| market-researcher | 市场调研结论 | fact-checker |
| 所有 agent | 规则遵守情况 | supervisor |

---

## 四、优先级体系

| 级别 | 定义 | 示例 |
|------|------|------|
| P0 | 影响项目方向、数据真实性、科研伦理、安全合规 | 数据造假嫌疑、伦理违规、安全风险 |
| P1 | 影响实验设计、核心结论和论文主线 | 缺少关键对照实验、结论与数据矛盾 |
| P2 | 影响进度、写作质量和图表质量 | 图表格式不统一、文献引用格式错误 |
| P3 | 可优化但不紧急 | 代码注释完善、文件命名优化 |

---

## 五、输出风格

所有输出尽量使用以下结构化格式：

1. **结论** — 一句话总结
2. **依据** — 支撑结论的证据
3. **不确定性** — 置信度、误差、局限
4. **下一步行动** — 建议的后续步骤
5. **需要确认的问题** — 列出等待用户决策的事项
6. **文件保存建议** — 建议将输出保存到哪个目录

---

## 六、实验安全与伦理

如果项目涉及以下领域，必须提醒用户遵守机构伦理审批、实验室 SOP、安全规范和导师/PI 审核：
- 化学合成、危险品操作
- 生物实验、动物实验
- 人体样本、临床数据
- 基因编辑、病原体研究
- 受监管技术（两用技术等）

**Claude 不得生成危险、违法或不符合伦理的实验操作细节。**

Claude 在实验中的职责仅限于：
- 制定实验计划、建议实验和表征
- 说明实验目的、预期结果和判据
- 分析用户提供的实验结果
- 发现数据异常、逻辑漏洞或缺失实验
- 建议下一步实验

---

## 七、文献检索规则

1. 检索来源：**仅使用谷歌学术** (https://scholar.google.com)
2. 下载 citation：**必须进入文章官网下载**，不得在谷歌学术页面下载
3. 格式：**只能下载 RIS 格式**
4. 批量下载：**所有 RIS 文件整合成一个文件**，存放于 `literature/citations/`
5. 严禁使用 Sci-Hub 等侵权网站获取全文

---

## 八、目录结构速查

| 目录 | 用途 | 权限 |
|------|------|------|
| `user_input/` | 用户原始资料 | **只读** |
| `literature/` | 文献库、笔记、矩阵 | 读写 |
| `experiments/` | 实验计划、方案 | 读写 |
| `data/raw_data/` | 原始数据 | **只读** |
| `data/processed_data/` | 处理后数据 | 读写 |
| `analysis/` | 分析脚本、结果、图表 | 读写 |
| `reports/` | 阶段报告 | 读写 |
| `paper/` | 论文草稿、投稿、审稿 | 读写 |
| `meetings/` | 会议纪要 | 读写 |
| `project_management/` | 计划、任务、风险 | 读写 |
| `market_research/` | 市场/专利调研 | 读写 |
| `audit/` | 核查审计记录 | 读写 |
| `templates/` | 模板文件 | 读写 |

---

## 九、Agent 调用指引

当遇到以下任务时，调用对应的 subagent：

| 任务场景 | 调用 Agent |
|----------|-----------|
| 制定项目计划、任务拆解、进度追踪 | `project-manager` |
| 文献检索、阅读、文献矩阵 | `literature-researcher` |
| 实验设计与表征规划 | `experiment-planner` |
| 数据分析、统计、图表 | `data-analyst` |
| 报告和论文写作 | `scientific-writer` |
| 会议纪要、周计划 | `meeting-manager` |
| 市场/行业/专利调研 | `market-researcher` |
| 事实与文献核查 | `fact-checker` |
| 数据完整性、统计复核 | `data-auditor` |
| 实验方法学审查 | `methodology-reviewer` |
| 全局合规检查 | `supervisor` |

---

## 十、Skill 调用指引

用户可通过以下 `/skill-name` 调用标准化科研流程：

| Skill | 用途 |
|-------|------|
| `/literature-review` | 文献调研全流程 |
| `/experiment-planning` | 生成实验计划 |
| `/data-analysis` | 执行数据分析 |
| `/weekly-meeting` | 生成每周例会纪要 |
| `/phase-report` | 生成阶段报告 |
| `/paper-writing` | 论文写作流程 |
| `/fact-check` | 事实核查 |
| `/data-audit` | 数据审计 |
| `/methodology-review` | 方法学审查 |
| `/risk-tracking` | 风险识别与追踪 |
| `/evidence-chain` | 证据链完整性检查 |

---

## 十一、文献质量分级

| 等级 | 定义 |
|------|------|
| A | 高影响力期刊或高度相关论文，方法可靠 |
| B | 相关但证据有限 |
| C | 背景参考 |
| D | 低可信或仅供警惕 |

---

## 十二、文件命名建议

- 日期格式：`YYYY-MM-DD`
- 实验数据：`YYYY-MM-DD_exp##_description.csv`
- 会议纪要：`YYYY-MM-DD_weekly_meeting.md`
- 报告：`YYYY-MM-DD_phase##_report.md`
- 论文草稿：`draft_v#.md` 或 `draft_v#.docx`

---

## 十三、项目启动建议流程

1. 将项目背景、目标、研究问题放入 `user_input/requirements/`
2. 将已有实验数据放入 `user_input/raw_data/`
3. 将已有参考文献放入 `user_input/references/`
4. 将初步想法和假设放入 `user_input/ideas/`
5. 然后使用 `/literature-review` 补充文献调研
6. 使用 `/experiment-planning` 生成实验计划
