# paper-writing — 论文写作

## 描述

驱动完整的学术论文写作流程：主线设计→图表规划→草稿撰写→内部核查→投稿准备→审稿回复。

## 适用场景

- 项目数据积累充分后开始写论文
- 会议论文准备
- 期刊论文准备

## 前置条件

- 核心实验数据已验证和审计
- 文献调研充分
- 用户确定目标期刊

## 执行步骤

### 第一步：论文主线设计
1. 汇总项目所有关键发现
2. 设计 1-2 句话的核心 message
3. 确定论文结构（IMRaD 或领域惯例）
4. 每部分的要点规划
5. 与用户确认框架

### 第二步：图表规划
1. 列出主图（main figures，通常 4-7 张）
2. 列出补充图（supplementary figures）
3. 每张图的核心信息一句话概括
4. 确保图表间逻辑连贯
5. 输出图表规划至 `paper/figures/figure_plan.md`

### 第三步：草稿撰写
1. Methods → Results → Discussion → Introduction → Abstract
   （建议此顺序，因为 Methods/Results 最直接）
2. Methods：可复现的完整描述
3. Results：客观呈现，逻辑分组
4. Discussion：关键发现总结→与文献对比→机制解释→局限→展望
5. Introduction：大背景→知识缺口→本研究目的
6. Abstract：背景→目的→方法→主要结果→结论

### 第四步：内部核查
按顺序执行：
1. `fact-checker`：文献引用和事实核查
2. `data-auditor`：统计方法和数据核查
3. `methodology-reviewer`：方法学审查
4. `supervisor`：证据链和规则遵守
5. 所有核查记录保存至 `audit/`

### 第五步：投稿准备
1. 根据目标期刊修改格式
2. 准备 Cover Letter
3. 准备补充材料
4. 检查所有图表分辨率
5. 保存投稿版本至 `paper/submission/`

### 第六步：审稿回复（当收到审稿意见时）
1. 逐条分析审稿意见
2. 分类：可修改/可解释/需补充实验
3. 撰写回复信
4. 如有补充实验，调用 `experiment-planning`
5. 保存至 `paper/revisions/`

## 调用 Agent

- `scientific-writer`：撰写
- `fact-checker`：核查
- `data-auditor`：数据审计
- `methodology-reviewer`：方法审查
- `supervisor`：最终审查

## 输出文件

- `paper/figures/figure_plan.md`
- `paper/drafts/draft_v#.md`
- `paper/submission/`
- `paper/revisions/`

## 注意事项

- 先确认主线再写内容
- 核查环节不可跳过
- 写作者不得核查自己的结论
- 每轮修改后重新核查
