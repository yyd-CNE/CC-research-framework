# 只读区规则

## 只读目录

以下目录中的文件**绝对不得**修改、删除、移动、覆盖或重命名：

1. `user_input/` — 用户提供的所有原始资料
   - `user_input/ideas/`
   - `user_input/raw_data/`
   - `user_input/references/`
   - `user_input/meeting_notes/`
   - `user_input/requirements/`

2. `data/raw_data/` — 原始实验数据

## 允许的操作

- **读取**：所有 agent 可以读取只读区中的文件
- **复制**：可以将文件复制到其他工作区（`data/processed_data/`、`analysis/` 等）进行加工
- **引用**：可以在报告中引用只读区文件路径

## 违规检测

`supervisor` agent 每次检查时必须扫描只读区的文件状态：
- 检查文件修改时间是否变化
- 检查文件数量是否变化
- 检查文件内容哈希是否变化
- 任何变化（非用户操作）视为违规

## 违规后果

- 只读区违规属于 **P0** 级别问题
- 必须立即报告用户
- 记录到 `audit/change_log/`
- 恢复文件（如可能）
