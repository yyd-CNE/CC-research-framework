# 第一次组会报告：缺氧响应受体掩蔽型抗体-聚合物纳米颗粒

**报告人**：[Name]
**日期**：2026-05-19
**项目周期**：2026–2028

---

## 一、研究背景与立项依据

### 1.1 核心问题

抗体疗法（免疫检查点阻断、ADC等）面临的核心矛盾：
- **疗效**：抗体在肿瘤部位结合靶点，激活抗肿瘤免疫
- **毒性**：抗体在正常组织中的脱靶结合导致免疫相关不良事件（irAEs）

**关键需求**：实现抗体活性的空间控制——在肿瘤中"开"，正常组织中"关"。

### 1.2 现有策略的局限性

| 策略 | 代表工作 | 局限 |
|------|---------|------|
| pH响应抗体掩蔽 | Song et al., *ACS Nano* 2023 | pH 6.5非肿瘤特有（胃肠道、炎症部位也有酸性环境） |
| 缺氧响应前药 | Hao et al., *ACS Nano* 2022 | 释放小分子化疗药，未涉及大分子抗体功能控制 |
| 常规抗体-PEG修饰 | 临床常用 | PEG永久修饰，无法实现条件性激活 |

### 1.3 本项目的切入点

**将两个领域融合**：
- 从 **Hao (2022)、Xiao (2024)** 借用"PEG-偶氮苯缺氧裂解"的**化学开关**
- 从 **Song (2023)** 借用"聚合物掩蔽抗体"的**生物界面策略**
- 融合创造新概念：**"缺氧响应的抗体功能开关"**

---

## 二、项目目标与创新点

### 2.1 核心概念

**缺氧微环境门控免疫识别（Microenvironment-Gated Immunorecognition）**

设计一种纳米颗粒平台，其表面抗体被PEG屏蔽层"掩蔽"（OFF态），仅在肿瘤缺氧条件下通过偶氮苯（AZO）还原裂解释放PEG，恢复抗体结合功能（ON态）。

### 2.2 创新性论证

| 维度 | Song (2023) | Hao (2022) | **本项目** |
|------|-------------|------------|-----------|
| 触发条件 | pH（酸性） | 缺氧 | **缺氧** |
| 响应机制 | 聚合物质子化（可逆） | AZO裂解（不可逆） | **AZO裂解（不可逆）** |
| 被控对象 | 抗体活性 | 药物释放 | **抗体活性** |
| 平台 | 抗体-聚合物偶联物 | 前药自组装 | **纳米颗粒平台** |
| 文献报道 | 已报道 | 已报道 | **未见报道** |

### 2.3 研究假设

| 编号 | 假设 | 优先级 |
|------|------|--------|
| H1 | PEG-AZO层在常氧下遮蔽抗体，缺氧下AZO裂解释放PEG，恢复抗体结合 | P0 |
| H2 | PEG分子量（2k/5k/10k）影响遮蔽效率 | P1 |
| H3 | AZO连接键在常氧/生理条件下≥72h稳定（自发裂解<5%） | P1 |
| H4 | 抗体经EDC/NHS偶联后活性保留率>50% | P1 |
| H5 | 完整纳米平台在PBS/血清中24h无聚集 | P2 |

---

## 三、文献调研总结

### 3.1 检索概况

- **检索日期**：2026-05-19
- **数据库**：谷歌学术
- **纳入文献**：18篇（A级7篇，B级11篇）
- **时间范围**：2017–2026

### 3.2 四大主题文献矩阵

| 主题 | 关键文献 | 对本项目的支撑 |
|------|---------|--------------|
| **1. AZO缺氧裂解机制** | Cheng 2021 (*Adv. Mater.*), Eom 2018 (*Biomaterials*), Xiao 2024 (*Angew. Chem.*) | 裂解机理清晰，有标准化表征方法（UV-Vis 340nm, HPLC, GPC） |
| **2. 缺氧响应纳米平台** | Hao 2022 (*ACS Nano*), Lee 2022 (*Pharmaceutics*), Xu 2020 (*Biomater. Sci.*) | "PEG-AZO-活性分子"三单元设计已验证体内可行性 |
| **3. 表面功能化与抗体偶联** | Zou 2024 (*Chem. Rev.*), Adam 2023 (*Nanomaterials*), Maddahfar 2021 (*Bioconjugate Chem.*) | 多种成熟抗体固定化策略可选择 |
| **4. 抗体掩蔽策略** | Song 2023 (*ACS Nano*), Wu 2022 (*Adv. Mater.*) | **核心参考**：掩蔽>95%、毒性降低3-5倍、疗效保持 |

### 3.3 研究空白确认

> **核心空白**：将"缺氧响应（AZO裂解）"与"抗体功能掩蔽"整合于同一纳米平台——即利用缺氧作为"钥匙"解锁被PEG屏蔽的抗体——在现有文献中**未见直接报道**。

---

## 四、平台设计与合成策略

### 4.1 纳米颗粒架构（四层结构）

```
外层：PEG-AZO 屏蔽层（缺氧响应，可脱落）
  ↓ 通过NHS酯-胺偶联
中间层：Dopamine 锚定层（提供-NH₂）
  ↓ 通过儿茶酚-SiOH粘附
功能层：Anti-FITC 抗体（模型抗体）
  ↓ 通过EDC/NHS偶联
基底层：APTES 氨基化层（提供-NH₂）
  ↓ 共价键
核壳：IONP@SiO₂（~120 nm核 + 可调SiO₂壳）
```

### 4.2 关键设计决策

| 决策点 | 方案选择 | 理由 |
|--------|---------|------|
| 模型抗体 | Anti-FITC / FITC-BSA | ELISA体系成熟，便于概念验证 |
| 表面涂层 | **Dopamine**（替代DOPAC） | 提供-NH₂而非-COOH，可直接与NHS-PEG-AZO反应，避免二次EDC/NHS活化抗体 |
| PEG偶联策略 | **NHS-PEG-AZO预活化酯**（替代EDC/NHS原位活化） | NHS酯直接与-NH₂反应，全程无EDC/NHS，消除抗体被活化的风险 |
| 合成顺序 | IONP→SiO₂→APTES→**Ab→Dopamine→PEG-AZO** | 抗体在内层，PEG在外层，确保PEG能有效遮蔽抗体 |

### 4.3 缺氧响应机制

- **开关分子**：Azobenzene (-N=N-)
- **响应条件**：缺氧 → 偶氮还原酶（NQO1等）↑ + NADPH → AZO还原裂解为两个伯胺
- **裂解产物**：PEG-NH₂ + H₂N-苯甲酸-纳米颗粒（PEG脱落）
- **检测方法**：UV-Vis ~340 nm特征吸收衰减
- **预期动力学**：t₁/₂ ≈ 4–6 h（化学还原），8–12 h（GSH）

---

## 五、实验方案总览

### 5.1 三阶段实验计划

| 阶段 | 内容 | 预计耗时 |
|------|------|---------|
| **Phase 1**：纳米颗粒合成与表征 | IONP水热合成 → SiO₂包覆 → APTES氨基化 | ~1周 |
| **Phase 2**：功能化组装与验证 | PEG-AZO合成 → 抗体偶联 → Dopamine涂层 → PEG遮蔽 | ~3–4周 |
| **Phase 3**：功能验证 | 遮蔽效率ELISA → 缺氧去遮蔽验证 → PEG分子量优化 | ~2–3周 |

### 5.2 详细实验流程

```
Phase 1 ──────────────────────────────────────────────────
  实验1a: IONP水热合成（SOP 01 → 200°C, 10h, ~120nm）
     ↓ QC: TEM + DLS + Zeta + VSM
  实验1b: SiO₂包覆（SOP 02 → Stöber, 35°C, 60min）
     ↓ QC: TEM + DLS + Zeta + FTIR
  实验2: APTES氨基化（SOP 03 → RT 24h / 50°C 12h）
     ↓ QC: Zeta + FTIR + Kaiser Test

Phase 2 ──────────────────────────────────────────────────
  实验4: PEG-AZO-NH₂ / NHS-PEG-AZO合成（3种MW: 2k, 5k, 10k）
     ↓ QC: ¹H NMR + UV-Vis + MALDI-TOF
  实验3: 抗体偶联（Anti-FITC → EDC/NHS → Ab-IONP@SiO₂）
     ↓ QC: DLS + Zeta + ELISA ◄── 检查点1
  实验5: Dopamine涂层（1.0 mg/mL, pH 8.0, 4h, 避光）
     ↓ QC: DLS + Zeta + TGA + TBO ◄── 检查点2
  实验6: NHS-PEG-AZO遮蔽层组装（pH 7.4, 4°C, 12h）
     ↓ QC: DLS + Zeta + UV-Vis + TGA + ELISA ◄── 检查点3

Phase 3 ──────────────────────────────────────────────────
  实验7: 遮蔽效率验证 ELISA（核心实验, n=4）
     8组对照：游离Ab → 无遮蔽 → PEG2k/5k/10k → 不可脱落Ctrl
  实验8: 缺氧去遮蔽验证
     化学还原（Na₂S₂O₄ / GSH）+ 酶促还原（NADPH:NQO1）
     检测：UV-Vis + DLS + Zeta + ELISA（核心终点）
  实验9: PEG分子量效应系统比较
     → 遮蔽效率 vs 去遮蔽速率权衡 → 选择最优MW
```

### 5.3 抗体活性全程监控

设置了**3个检查点**，确保抗体活性在逐级修饰中可控：

| 检查点 | 位置 | 目的 |
|--------|------|------|
| **CP1** | 实验3后（Ab偶联完成） | 建立ELISA基线 |
| **CP2** | 实验5后（Dopamine涂层） | 验证pH 8.0碱性处理是否影响抗体 |
| **CP3** | 实验6后（PEG-AZO组装） | 确认NHS-PEG-AZO偶联后抗体活性保持 |

### 5.4 关键对照设计

- **Ctrl-PEG5k-noAZO**：mPEG-NHS无AZO → 区分遮蔽来自PEG本身而非AZO
- **Ctrl-AbPEG**：游离Ab + NHS-PEG-AZO → SDS-PAGE验证NHS酯是否修饰抗体
- **Ctrl-DA**：仅Dopamine层无PEG → 确认Dopamine本身不遮蔽抗体
- **常氧对照**：72h稳定性 → 验证AZO在无缺氧条件下不裂解

---

## 六、已完成工作

| 工作项 | 状态 | 输出文件 |
|--------|------|---------|
| 项目需求确认 | ✅ 完成 | `user_input/requirements/requirment.md` |
| 研究假设明确 | ✅ 完成 | `user_input/ideas/shrouding polymer plan_5.19.docx` |
| 深度文献综述 | ✅ 完成 | `literature/2026-05-19_deep_literature_review.md`（18篇，A级7篇） |
| 文献矩阵 | ✅ 完成 | `literature/references_list.md`（24篇参考文献） |
| 实验计划（v2） | ✅ 完成 | `experiments/plans/2026-05-19_experiment_plan.md` |
| 表征方案 | ✅ 完成 | `experiments/characterization/2026-05-19_characterization_plan.md` |
| 方法学审查 | ✅ 完成 | `audit/methodology_review/2026-05-19_methodology_review.md` |
| SOP校准 | ✅ 完成 | `user_input/sops/`（3份Oxford SOP已整合） |
| 实验Protocol | ✅ 完成 | `experiments/protocols/`（3份详细步骤） |
| 论文框架（manuscript） | ✅ 完成 | `paper/draft_v1_manuscript.md/.docx` |
| 论文框架（ESI） | ✅ 完成 | `paper/draft_v1_ESI.md/.docx` |

### 6.1 方法学审查要点

审查发现 **2个P0问题** 已在v2实验计划中解决：

1. **P0-1：PEG-AZO可能修饰到抗体上**
   - 解决方案：DOPAC → **Dopamine**（提供-NH₂）+ **NHS-PEG-AZO预活化酯**（全程无EDC/NHS）
   - 新增对照：Ctrl-AbPEG（游离Ab + NHS-PEG-AZO）→ SDS-PAGE验证

2. **P0-2：缺乏抗体活性全程监控**
   - 解决方案：增设**3个ELISA检查点**（CP1/CP2/CP3）

---

## 七、时间线与里程碑

### 7.1 甘特图（预计）

| 月份 | Phase 1 | Phase 2 | Phase 3 | 论文 |
|------|---------|---------|---------|------|
| M1 | ███████ |         |         |      |
| M2 | ██ | █████████ |         |      |
| M3 |    | █████████ | ████     |      |
| M4 |    |          | ████████ | ████ |
| M5 |    |          |         | ████████ |

**关键里程碑**：
- **M1末**：IONP@SiO₂-NH₂合成完成，QC通过
- **M2末**：完整纳米颗粒组装完成，遮蔽ELISA验证
- **M3末**：缺氧去遮蔽验证完成，获得核心数据
- **M4–M5**：数据整理、补实验、论文撰写

### 7.2 当前阶段

> **已进入 Phase 2 准备阶段**。Phase 1 的 SOP 已校准、protocol 已撰写完成，可立即启动合成。

### 7.3 关键试剂准备清单

| 试剂 | 用途 | 建议规格 | 是否需要订购 |
|------|------|---------|------------|
| FeCl₃ (无水) | IONP合成 | ≥98% | SOP 01已有 |
| 柠檬酸三钠 (无水) | IONP稳定剂 | ≥99% | SOP 01已有 |
| TEOS | SiO₂壳层 | ≥99% | SOP 02已有 |
| APTES | 氨基化 | ≥99% | SOP 03已有 |
| Anti-FITC抗体 | 模型抗体 | 已确认 | 需订购 |
| FITC-BSA | ELISA抗原 | — | 需订购 |
| 4-(4-氨基苯基偶氮)苯甲酸 | AZO连接分子 | 合成级 | **需订购** |
| mPEG-NH₂ (2k/5k/10k) | PEG合成前体 | PDI<1.05 | **需订购** |
| Dopamine HCl | 表面涂层 | ≥98% | 需订购 |
| NQO1酶 | 酶促还原 | 生物试剂 | 需订购 |

---

## 八、需要讨论的问题

### 8.1 技术决策

- [ ] **PEG分子量选择**：初步倾向PEG 5k（遮蔽效率与去遮蔽速率的平衡点），组会讨论
- [ ] **缺氧细胞实验**：Phase 3后是否立即进入细胞实验（缺氧培养箱可用性？）
- [ ] **最终应用靶点**：后续目标抗体选择（PD-L1? EGFR? HER2?）
- [ ] **磁性分离 vs 离心**：实验方案中两种方法均列出，根据实际操作条件选择

### 8.2 资源与设备

- [ ] TEM机时预约情况
- [ ] DLS/Zeta仪器的培训与使用权限
- [ ] ELISA读板机可用性
- [ ] 缺氧培养箱是否可用（Phase 3）

### 8.3 论文发表目标

- **目标期刊**：Chemical Science → Angew. Chem. → JACS → Nature Commun.（按梯度投稿）
- **时间目标**：2026年底前完成投稿

---

## 九、附件

| 附件 | 路径 |
|------|------|
| 深度文献综述 | `literature/2026-05-19_deep_literature_review.md` |
| 实验计划（v2） | `experiments/plans/2026-05-19_experiment_plan.md` |
| 表征方案 | `experiments/characterization/2026-05-19_characterization_plan.md` |
| 方法学审查报告 | `audit/methodology_review/2026-05-19_methodology_review.md` |
| SOP 01: IONP合成 | `user_input/sops/01_Iron_Oxide_Nanoparticles.docx` |
| SOP 02: 硅壳包覆 | `user_input/sops/02_silica_coating_IONP.docx` |
| SOP 03: APTES氨基化 | `user_input/sops/03_silica_coating_IONP-NH2.docx` |
| 论文草稿（Manuscript） | `paper/draft_v1_manuscript.md` |
| 论文草稿（ESI） | `paper/draft_v1_ESI.md` |
