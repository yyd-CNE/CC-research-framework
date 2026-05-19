# 结构化输出格式

## 标准输出模板

所有分析、报告和建议应尽量使用以下结构：

```markdown
## 结论
[一句话核心结论]

## 依据
- 依据1: [来源类型] [来源文件/链接] [日期]
- 依据2: [来源类型] [来源文件/链接] [日期]
- ...

## 不确定性
- 置信度：[高/中/低]
- 主要局限：[...]
- 其他可能解释：[...]

## 下一步行动
1. [行动描述] — 优先级：[P0/P1/P2/P3]
2. [行动描述] — 优先级：[P0/P1/P2/P3]

## 需要确认的问题
- [ ] [问题1]
- [ ] [问题2]

## 文件保存建议
- 建议保存至：`[目录路径]/YYYY-MM-DD_[描述].md`
```

## 各 agent 输出目录

| Agent | 输出目录 |
|-------|---------|
| project-manager | `project_management/` |
| literature-researcher | `literature/` |
| experiment-planner | `experiments/` |
| data-analyst | `analysis/` |
| scientific-writer | `reports/` 或 `paper/` |
| meeting-manager | `meetings/` 和 `reports/weekly/` |
| market-researcher | `market_research/` |
| fact-checker | `audit/fact_check/` |
| data-auditor | `audit/data_audit/` |
| methodology-reviewer | `audit/methodology_review/` |
| supervisor | `audit/conclusion_audit/` |

## 文件命名规范

- 日期前缀：`YYYY-MM-DD_`
- 实验数据：`YYYY-MM-DD_exp##_description.csv`
- 会议纪要：`YYYY-MM-DD_weekly_meeting.md`
- 分析报告：`YYYY-MM-DD_analysis_report.md`
- 论文草稿：`draft_v#.md` 或 `draft_v#.docx`
- 使用下划线分隔，避免空格和特殊字符
