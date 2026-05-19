# data-analysis — 数据分析流程

## 描述

执行完整的实验数据分析流程：数据加载→预处理→统计→图表→解读→报告。

## 适用场景

- 新实验数据产出后
- 阶段性数据分析
- 论文图表准备
- 异常数据排查

## 前置条件

- `data/raw_data/` 或 `data/processed_data/` 中有数据
- `data/metadata/` 中有数据说明

## 执行步骤

### 第一步：数据理解
1. 读取数据，确认格式
2. 读取 metadata 了解变量含义
3. 检查数据完整性（缺失值、格式问题）

### 第二步：数据预处理
1. 处理缺失值（记录方法）
2. 异常值检测（IQR/Z-score）
3. 数据标准化（如需要，说明方法）
4. 保存处理后数据至 `data/processed_data/`

### 第三步：统计方法选择
1. 根据数据特征和实验设计选择方法
2. 检验统计假设（正态性、方差齐性等）
3. 执行统计分析
4. 保存脚本至 `analysis/scripts/`

### 第四步：图表生成
1. 生成出版物质量图表
2. 每个误差棒标注含义
3. 保存至 `analysis/figures/`

### 第五步：结果解读
1. 客观描述统计结果
2. 不过度推断因果
3. 标注不确定性

### 第六步：生成报告
使用数据分析模板生成完整报告

## 调用 Agent

- `data-analyst`：执行分析
- `data-auditor`：复核分析结果

## 输出文件

- `data/processed_data/YYYY-MM-DD_processed.csv`
- `analysis/scripts/YYYY-MM-DD_analysis.py`
- `analysis/figures/YYYY-MM-DD_figure#.png`
- `analysis/results/YYYY-MM-DD_analysis_report.md`

## 注意事项

- 原始数据不修改
- 报告所有结果（含不显著的）
- 区分统计显著与科学重要
