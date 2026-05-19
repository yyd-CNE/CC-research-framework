# literature-review — 文献调研全流程

## 描述

执行完整的文献调研流程：检索→筛选→阅读分析→质量分级→生成文献矩阵→撰写综述。

## 适用场景

- 新项目开始时的文献背景调研
- 定期（如每月）的领域最新文献追踪
- 论文撰写前的系统性文献回顾
- 实验设计前的相关方法调研

## 前置条件

- `user_input/requirements/` 中有项目研究方向和关键词
- 可访问谷歌学术

## 执行步骤

### 第一步：明确检索策略
1. 询问用户确认或补充：
   - 核心关键词（中英文）
   - 检索时间范围（默认近5年）
   - 是否有已知关键文献需要纳入
2. 记录检索策略至 `literature/search_records/`

### 第二步：检索
1. **仅使用谷歌学术** (https://scholar.google.com) 进行检索
2. 记录每次检索的关键词组合和结果数量
3. 将初步检索结果保存

### 第三步：筛选
1. 制定纳入标准（根据项目需求）
2. 制定排除标准
3. 按标题→摘要→全文逐层筛选
4. 记录筛选过程和结果
5. 生成筛选流程图（文字描述）

### 第四步：深度阅读
1. 对 A/B 级文献阅读全文或至少检查方法和结果
2. 提取：DOI、作者、年份、期刊、方法、关键数据、结论、局限性
3. 对每篇文献写阅读笔记至 `literature/reading_notes/`
4. 下载 citation：进入文章官网下载 RIS 格式文件
5. 所有 RIS 整合至 `literature/citations/all_citations.ris`

### 第五步：质量分级
对每篇文献标注等级：
- **A**：高影响力/高度相关/方法可靠
- **B**：相关但证据有限
- **C**：背景参考
- **D**：低可信/仅供警惕

### 第六步：生成文献矩阵
保存至 `literature/literature_matrix/`，包含：
- 文献对比表（方法、结果、样本量、局限性）
- 领域研究热点与趋势
- 未解决问题与争议
- 本项目的创新切入点

### 第七步：输出报告
生成摘要报告，包含：
- 检索策略与结果
- 纳入文献概览
- 关键发现
- 对项目的启示
- 需要用户确认的事项

## 调用 Agent

- `literature-researcher`：执行检索和阅读
- `fact-checker`：复核文献结论的准确性

## 输出文件

- `literature/search_records/YYYY-MM-DD_search.md`
- `literature/reading_notes/第一作者_年份.md`（每篇）
- `literature/literature_matrix/YYYY-MM-DD_matrix.md`
- `literature/citations/all_citations.ris`

## 注意事项

- 重要论文不要仅看摘要
- 区分文献事实与作者观点
- 所有文献必须记录 DOI
