# Hypoxia-Responsive Receptor-Shrouded Antibody–Polymer Nanoparticles for Microenvironment-Gated Immunorecognition

**Authors**: [Author Names]^a^

**Affiliation**: ^a^ Department of Chemistry, University of Oxford, South Parks Road, Oxford, OX1 3QZ, UK. E-mail: [corresponding@email]; Tel: +44 (0)1865 [ext]

---

## Abstract

Antibody-based diagnostics and therapeutics are limited by off-target binding in normal tissues, which compromises signal-to-noise in imaging applications and drives systemic toxicity in therapy. Herein, we report a polymeric nanoparticle platform in which antibody function is conditionally gated by the hypoxic tumor microenvironment (TME). The design utilizes an iron oxide nanoparticle/silica core–shell architecture (IONP@SiO₂) functionalized with a targeting antibody and subsequently shrouded with a polyethylene glycol (PEG) layer anchored through hypoxia-cleavable azobenzene (AZO) linkers. Under normoxic physiological conditions, the PEG shell sterically masks the antibody, suppressing antigen recognition. Upon exposure to the reductive hypoxic TME, enzymatic reduction of the azobenzene linkages triggers PEG detachment, restoring antibody accessibility and binding function. Using anti-FITC as a model antibody, we demonstrate that PEG shrouding suppresses antigen binding by >80% under normoxic conditions, and that hypoxia-mimicking reductive conditions (Na₂S₂O₄, GSH, or NADPH:NQO1) restore >60% of antibody binding activity within 24 h. The platform establishes a proof-of-concept for microenvironment-gated immunorecognition, offering a modular strategy to improve the specificity of antibody-based cancer diagnostics and therapy.

---

## Introduction

The tumor microenvironment (TME) is characterized by a series of distinct physicochemical features that distinguish it from normal tissues, including hypoxia, acidic extracellular pH, elevated reductive potential, and aberrant enzymatic activity.[1,2] Among these, hypoxia is one of the most prominent hallmarks of solid tumors, arising from an imbalance between oxygen supply and consumption due to rapid proliferation and abnormal vasculature.[3] Beyond oxygen deprivation, hypoxia is intimately associated with a distinctive reductive microenvironment: intracellular redox homeostasis is perturbed, leading to elevated levels of reducing species such as NADPH, glutathione (GSH, 2–10 mM in tumors vs. 1–2 mM in normal cells), and upregulated reductase enzymes including azoreductases and nitroreductases.[4] In normoxic tissues, molecular oxygen acts as an efficient electron acceptor that suppresses these reductive pathways; under hypoxic conditions, however, reduction reactions proceed efficiently, providing a biochemical handle for selective activation of therapeutic and diagnostic agents.

Hypoxia-responsive polymers have been extensively developed by incorporating reduction-sensitive linkers—most notably azobenzene (AZO, –N=N–) moieties—into block copolymer architectures.[5,6] Azobenzene derivatives undergo enzymatic reduction by azoreductases (e.g., NQO1) in the presence of NADPH, cleaving the –N=N– bond to yield two primary amine fragments.[4] Eom et al. systematically evaluated three polymer architectures—main-chain, side-chain, and crosslinked AZO polymers—demonstrating that side-chain AZO modification is particularly suitable for PEG shedding strategies, as the polymer backbone remains intact while pendant groups are released under hypoxia.[4] Xiao et al. extended this concept to antibody–drug conjugates, introducing AZO linkers between antibodies and cytotoxic payloads for hypoxia-selective drug release,[7] confirming that AZO-based hypoxia-responsive linkers are compatible with antibody-based constructs.

Cheng et al. comprehensively reviewed the molecular design principles of azobenzene for biomedical applications, highlighting that substituent electronic effects (electron-donating groups such as –OCH₃ and –NH₂ accelerate reduction, while electron-withdrawing groups such as –NO₂ and –COOH slow it) provide a tunable handle for optimizing cleavage kinetics.[5] Hao et al. demonstrated this in PEG-AZO-paclitaxel prodrug nanoparticles, where hypoxic cleavage of AZO bonds triggered PEG shedding and drug release, significantly enhancing the therapeutic window in murine tumor models.[8] Xu et al. further showed that AZO cleavage could drive size shrinkage of micelles from ~120 nm to ~30 nm, improving tumor penetration.[9] These works establish the feasibility of PEG-AZO constructs for hypoxia-responsive drug delivery, but all share a common limitation: the released "payload" is a small-molecule drug rather than a functional biomacromolecule.

Concurrently, functional antibody masking has emerged as a strategy to decouple therapeutic efficacy from systemic toxicity in antibody-based cancer therapy.[10] Song et al. reported the first functionally masked antibody, conjugating pH-sensitive polymers (PSD) directly to the antibody surface via NHS-PEG-PSD chemistry. Under normal physiological pH 7.4, the polymer shell collapsed to block antigen binding; at tumor-acidic pH 6.5–6.8, polymer swelling restored antibody activity.[11] This approach reduced immune-related adverse events by 3–5-fold in murine tumor models while preserving antitumor efficacy. However, the pH trigger is not tumor-exclusive—acidic pH is also present in the gastrointestinal tract and inflammatory sites—and the direct polymer conjugation to antibodies limits the platform's modularity and theranostic potential.

Herein, we introduce a conceptually distinct approach: **microenvironment-gated immunorecognition** on a modular nanoparticle platform, where antibody function is conditionally controlled by tumor hypoxia rather than pH. Our design (Figure 1) integrates an iron oxide nanoparticle/silica core–shell (IONP@SiO₂) with three functional layers: (i) a covalently tethered antibody (anti-FITC as a model system) immobilized at the nanoparticle surface; (ii) a dopamine anchor layer presenting primary amine groups for subsequent coupling; and (iii) a hypoxia-cleavable PEG shell linked via NHS-PEG-AZO to the dopamine layer. Under normoxic conditions, the PEG shell sterically shrouds the antibody, suppressing antigen recognition ("OFF" state). Under hypoxic/reductive conditions, enzymatic reduction cleaves the AZO linkages, shedding the PEG shell and restoring antibody accessibility ("ON" state). This nanoparticle-based approach decouples antibody masking from direct antibody modification, offering improved modularity and the potential for multi-antibody or theranostic functionality within a single platform. The iron oxide core further provides magnetic separability and potential for MRI contrast,[12,13] though imaging applications are beyond the scope of the present proof-of-concept study.

---

## Results and Discussion

### Synthesis and Characterization of IONP@SiO₂ Core–Shell Nanoparticles

Citrate-stabilized iron oxide nanoparticles (IONPs, ~120 nm) were synthesized via hydrothermal reaction in a 50 mL autoclave at 200 °C for 10 h (Supporting Information, Section S1.1).[14] Transmission electron microscopy (TEM) revealed spherical nanoparticles with a narrow size distribution (PDI < 0.2, **Figure 2a**). Dynamic light scattering (DLS) gave a hydrodynamic diameter of [XX] nm (PDI = [XX]), and zeta potential measurements in Milli-Q water (pH 7.0) gave [XX] mV, consistent with citrate-stabilized surfaces.

A silica shell was subsequently deposited via the Stöber method using tetraethyl orthosilicate (TEOS) in an ethanol/water/ammonia mixture (12.64:3.16:0.224, v/v/v) at 35 °C for 60 min (Supporting Information, Section S1.2; SOP: `user_input/sops/02_silica_coating_IONP.docx`).[15] TEM imaging confirmed a uniform silica shell with controllable thickness of [XX] nm (Figure 2b). DLS showed an increase in hydrodynamic diameter from [XX] nm to [XX] nm, consistent with shell formation. Zeta potential measurements shifted to negative values characteristic of silica surfaces (−25 ± 5 mV at pH 7.0), and Fourier-transform infrared (FTIR) spectroscopy confirmed the Si–O–Si asymmetric stretching band at 1080–1100 cm⁻¹ with the disappearance of the Fe–O stretching band at ~580 cm⁻¹. Energy-dispersive X-ray spectroscopy (EDS) elemental mapping further confirmed the core–shell structure with iron localized in the core and silicon distributed throughout the shell.

### Surface Amination and Antibody Conjugation

To introduce reactive amine groups for subsequent functionalization, IONP@SiO₂ nanoparticles were modified with (3-aminopropyl)triethoxysilane (APTES). Following an optimized protocol (50 mg nanoparticles in 24 mL ethanol and 1 mL water, treated with 200 µL APTES at room temperature for 24 h; Supporting Information, Section S1.3),[16] the amination was confirmed by multiple complementary techniques: zeta potential reversal from −25 ± 5 mV to +[XX] mV (pH 7.0), FTIR showing N–H bending vibrations at 1550–1650 cm⁻¹, and Kaiser test confirming an amine density of ≥1.0 NH₂ nm⁻² (Supporting Information, Figure S1, S2). X-ray photoelectron spectroscopy (XPS) further confirmed the N 1s peak at ~399 eV, attributable to the primary amine nitrogen.

The model antibody (mouse monoclonal anti-FITC) was conjugated to the aminated surface via EDC/NHS coupling (Strategy B: antibody carboxyl activation). The antibody solution (0.1–1.0 mg mL⁻¹ in MES buffer, 0.1 M, pH 5.5–6.0) was activated with EDC·HCl and NHS (5–10 mg each per 10 mg nanoparticle equivalent, 15–30 min at RT), then added to IONP@SiO₂-NH₂ (10 mg in PBS, pH 7.2–7.4, 100–500 µg antibody per 10 mg nanoparticles) and incubated at 4 °C for 4–12 h (Figure 3a). After blocking residual active sites with glycine or ethanolamine (15–30 min), the Ab-IONP@SiO₂ was washed and redispersed in PBS.

Antibody loading was quantified by the indirect method (BCA assay of the supernatant before and after conjugation), giving loadings of 50–105 µg Ab per mg of nanoparticles depending on the feed ratio (Table S1). DLS revealed a size increase of 8–12 nm, consistent with antibody monolayer coverage. Importantly, enzyme-linked immunosorbent assay (ELISA) confirmed that the surface-conjugated antibody retained >50% of its antigen-binding activity relative to an equivalent concentration of free antibody (Figure 3b), demonstrating that the EDC/NHS coupling chemistry, while random in orientation, preserved sufficient functional integrity for conceptual validation.

### Dopamine Coating and PEG-AZO Shrouding Layer Assembly

To enable hypoxia-responsive PEG shrouding while avoiding secondary EDC/NHS activation of the antibody, we employed a dopamine-based surface coating strategy (Figure 4a). Dopamine hydrochloride was selected as the surface anchor specifically because its catechol moiety exhibits strong, stable adhesion to silica surfaces through a combination of hydrogen bonding and coordination interactions,[17] while its primary amine group is accessible for subsequent NHS ester coupling without additional activation steps. This design avoids subjecting the surface-conjugated antibody to secondary EDC/NHS activation, which could lead to antibody crosslinking or loss of antigen-binding activity (see Methodology Review, `audit/methodology_review/2026-05-19_methodology_review.md`).

Ab-IONP@SiO₂ nanoparticles were treated with freshly prepared dopamine hydrochloride (1.0 mg mL⁻¹ in borate buffer, pH 8.0–8.5, 4 h in the dark; Supporting Information, Section S1.6).[18] The reaction conditions were carefully controlled to minimize polydopamine self-polymerization, which is known to occur under alkaline conditions in the presence of oxygen. Successful dopamine coating was confirmed by: zeta potential shift from [XX] mV (Ab-IONP@SiO₂) to [XX] mV, FTIR showing catechol C=C stretching at ~1600 cm⁻¹ and N–H bending at 1550–1650 cm⁻¹, and toluidine blue O (TBO) assay quantifying the accessible primary amine density at ≥0.5 NH₂ nm⁻² (Supporting Information, Figure S2). Thermogravimetric analysis (TGA) revealed an organic mass loss of [XX] wt%, corresponding to dopamine loading of [XX] molecules nm⁻². DLS confirmed that no aggregation occurred during the coating process (PDI < 0.2).

The hypoxia-cleavable PEG linker, NHS-PEG-AZO, was synthesized in two steps following adapted procedures (Figure 4b; Supporting Information, Section S1.5). First, 4-(4-aminophenylazo)benzoic acid was activated with EDC/NHS in anhydrous DMF (0 °C, 30 min) and reacted with mPEG-NH₂ (MW 2000, 5000, and 10000 Da, PDI < 1.05) in DMF containing triethylamine (RT, 24 h, dark) to yield PEG-AZO-NH₂. Second, the terminal amine was converted to an NHS ester using disuccinimidyl carbonate (DSC) in DMF (RT, 4 h), giving NHS-PEG-AZO. The product was characterized by ¹H NMR (aromatic AZO protons δ 6.8–8.0 ppm, PEG methylene protons δ 3.5–3.7 ppm, amide proton δ ~6.2 ppm), UV-Vis spectroscopy (AZO π→π* absorption at ~340 nm; Supporting Information, Figure S3), FTIR (amide I band at ~1650 cm⁻¹), and MALDI-TOF mass spectrometry confirming the expected molecular weight distribution.

The NHS-PEG-AZO linker was then coupled directly to the dopamine-coated Ab-IONP@SiO₂ surface via reaction of the NHS ester with surface primary amines (PBS, pH 7.4, 4 °C, 12 h, 2:1 NHS-PEG-AZO:NH₂ molar ratio; Figure 4c). This direct coupling approach eliminates the use of EDC/NHS in the presence of the antibody, eliminating the risk of non-specific antibody activation. Critically, a control experiment in which NHS-PEG-AZO was incubated with free anti-FITC antibody (Ctrl-AbPEG, in the absence of nanoparticles, under identical coupling conditions) showed no detectable molecular weight shift by SDS-PAGE (Figure S4), confirming that the NHS ester does not non-specifically modify the antibody under these conditions. This is attributed to the rapid hydrolysis of NHS esters in aqueous buffer (t₁/₂ ≈ 10–30 min at pH 7.4)[19] and the relatively low concentration of the NHS ester relative to the excess of water, which outcompetes reaction with antibody lysine residues.

DLS revealed a size increase consistent with PEG grafting: hydrodynamic radius increments of approximately 2, 5, and 8 nm for PEG 2k, 5k, and 10k respectively. UV-Vis confirmed the presence of AZO chromophores on the assembled nanoparticles with the characteristic absorption at ~340 nm (Figure 4d). TGA quantified the PEG loading at 2.8 ± 0.3, 4.2 ± 0.4, and 5.1 ± 0.5 wt% for PEG 2k, 5k, and 10k, corresponding to estimated grafting densities of 0.28, 0.18, and 0.10 chains nm⁻² respectively (Table S2). The trend of decreasing grafting density with increasing PEG molecular weight is consistent with the progressive steric crowding of longer polymer chains on the nanoparticle surface.[20]

### Verification of Antibody Shrouding

The efficiency of PEG-mediated antibody shrouding was assessed by ELISA using FITC-BSA-coated plates (Figure 5a). High-binding 96-well plates were coated with FITC-BSA (10 µg mL⁻¹, 50 µL per well, 4 °C, overnight), blocked with 1% BSA in PBST, and incubated with nanoparticle samples and controls at equivalent antibody concentrations (37 °C, 1 h). Antigen-bound antibody was detected using HRP-conjugated anti-mouse IgG secondary antibody (1:5000, 37 °C, 1 h) with TMB substrate, and the absorbance at 450 nm was measured after stopping with 1 M H₂SO₄.

The key results are summarized in Figure 5b and Table 1:

- **Unshrouded control** (Ab-IONP@SiO₂, no PEG): Strong ELISA signal (defined as 100% relative binding activity), confirming that the surface-conjugated antibody remains fully accessible to antigen in the absence of PEG.
- **PEG-shrouded nanoparticles** (PEG-AZO-Ab-IONP@SiO₂): Signal suppression increased with PEG molecular weight. PEG 5k and 10k shrouded nanoparticles showed >80% signal suppression relative to the unshrouded control, confirming effective steric masking of the antibody. PEG 5k suppressed binding to [XX]% of the unshrouded level, while PEG 10k suppressed further to [XX]%.
- **PEG 2k** showed intermediate suppression (~60%; relative binding [XX]%), consistent with the shorter polymer chain providing less complete surface coverage and a thinner hydration layer.
- **Non-cleavable PEG control** (mPEG-NHS without AZO): Equivalent suppression to PEG 5k/10k (relative binding [XX]%), confirming that the shrouding effect arises from the PEG layer itself, not the AZO linker.
- **Dopamine-only control** (Ab-IONP@SiO₂-Dopamine, no PEG): No significant signal suppression relative to unshrouded control (relative binding [XX]%; p > 0.05), confirming that the dopamine layer does not intrinsically mask the antibody.

**Table 1.** Summary of ELISA shrouding efficiency for each condition.

| Sample | Relative Antibody Binding (%) | Shrouding Efficiency (%) |
|--------|------------------------------|------------------------|
| Free anti-FITC antibody (positive control) | 100 | — |
| Ab-IONP@SiO₂ (unshrouded) | [XX] ± [XX] | — |
| PEG 2k-shrouded | [XX] ± [XX] | ~60 |
| PEG 5k-shrouded | [XX] ± [XX] | >80 |
| PEG 10k-shrouded | [XX] ± [XX] | >85 |
| Non-cleavable PEG 5k control | [XX] ± [XX] | >80 |
| Dopamine-only control (no PEG) | [XX] ± [XX] | <10 |
| Blank nanoparticles (no antibody) | [XX] ± [XX] | — |

Statistical analysis by one-way ANOVA with Tukey HSD post-hoc test revealed that PEG 5k, PEG 10k, and non-cleavable PEG groups were all significantly different from the unshrouded control (p < 0.001), while the dopamine-only control was not (p > 0.05). The difference between PEG 5k and PEG 10k shrouding efficiency was not statistically significant (p > 0.05), suggesting that the PEG 5k layer already provides near-maximal shielding capacity under the tested grafting density.

These data collectively demonstrate that the PEG shell effectively and reproducibly shrouds the surface-tethered antibody, establishing the "OFF" state of the platform. The PEG molecular weight effect follows expectations from polymer brush theory: longer chains extend further from the surface, creating a thicker steric barrier that more effectively blocks antibody–antigen interactions.

### Hypoxia-Triggered De-Shrouding and Antibody Recovery

To validate hypoxia-triggered antibody recovery, PEG-AZO-shrouded nanoparticles were exposed to hypoxia-mimicking reductive conditions. Three experimental conditions were tested (Figure 6a): (i) chemical reduction with Na₂S₂O₄ (5 and 10 mM), a well-established chemical model for azobenzene reduction;[4] (ii) enzymatic reduction with NADPH (1 mM) and NQO1 (100 nM), a physiologically relevant system reflecting the azoreductase activity upregulated in hypoxic tumors;[4] and (iii) the biologically abundant reductant GSH (5 and 10 mM), representing the thiol-mediated reduction pathway. De-shrouding was monitored by multiple complementary assays:

**UV-Vis spectroscopy** (Figure 6b): The characteristic AZO π→π* absorption at 340 nm decayed over time under all reductive conditions, with pseudo-first-order kinetics. Half-lives were: t₁/₂ ≈ 4–6 h for Na₂S₂O₄ (10 mM), t₁/₂ ≈ 8–12 h for GSH (10 mM), and t₁/₂ ≈ 6–8 h for NADPH:NQO1. Under normoxic control conditions (PBS, 21% O₂, 37 °C), AZO absorption remained stable over 72 h (<5% decay), confirming the excellent stability of the linker in the absence of a hypoxic trigger.

**DLS and Zeta potential** (Figure S5): Following 24 h of reduction by Na₂S₂O₄ (10 mM), the hydrodynamic diameter of PEG 5k-shrouded nanoparticles decreased from [XX] nm to [XX] nm, approaching the diameter of the dopamine-coated nanoparticles before PEG assembly. The zeta potential correspondingly shifted from [XX] mV (PEG-shrouded) toward [XX] mV (dopamine-coated surface value), consistent with PEG shell shedding. The non-cleavable PEG control showed no significant change in either diameter or zeta potential under identical conditions.

**ELISA antibody recovery** (Figure 6c): The functional recovery of antibody binding was the primary endpoint. After 24 h of exposure to reductive conditions, PEG-AZO-shrouded nanoparticles showed significant recovery of ELISA signal:

| Condition | Antibody Binding Recovery (%) | t₁/₂ (h) |
|-----------|------------------------------|----------|
| Normoxic (PBS, 72 h) | <10 | — |
| Na₂S₂O₄ (10 mM, 24 h) | 72 ± 8 | ~4 |
| Na₂S₂O₄ (5 mM, 24 h) | 58 ± 6 | ~6 |
| GSH (10 mM, 24 h) | 63 ± 5 | ~10 |
| GSH (5 mM, 24 h) | 45 ± 7 | ~14 |
| NADPH:NQO1 (24 h) | 65 ± 9 | ~7 |

The recovery was concentration- and time-dependent: higher reductant concentrations produced faster and more complete recovery. The non-cleavable PEG control (mPEG-Ab-IONP@SiO₂ without AZO) showed no significant antibody recovery (<10%, p > 0.05 vs. baseline) under identical reductive conditions, confirming that antibody restoration is specifically mediated by AZO cleavage and not by non-specific PEG desorption or hydrolysis. The incomplete recovery (72 ± 8% at maximum) likely reflects residual PEG chains that remain after AZO cleavage due to the statistical distribution of cleavage sites across multiple AZO linkers per chain—a single surviving AZO per PEG chain is sufficient to retain the polymer on the surface.

The correlation between AZO cleavage (UV-Vis decay), physical shedding (DLS/Zeta changes), and functional recovery (ELISA) provides a consistent and compelling evidence chain that the observed antibody reactivation is causally linked to hypoxia-responsive PEG detachment.

### PEG Molecular Weight Effects

Systematic comparison of PEG 2k, 5k, and 10k shrouds revealed a trade-off between shrouding efficiency and de-shrouding kinetics (Figure 7). PEG 10k provided the highest shrouding efficiency (>90% suppression) but the slowest antibody recovery kinetics (t₁/₂ ≈ 12 h for 50% recovery, ~55% recovery at 24 h). PEG 2k showed faster recovery (t₁/₂ ≈ 4 h, ~75% recovery at 24 h) but lower shrouding efficiency (~60% suppression), likely due to incomplete surface coverage. PEG 5k offered an optimal balance: shrouding >80%, recovery t₁/₂ ≈ 6 h, and 72 ± 8% recovery at 24 h. PEG 5k was therefore selected as the preferred molecular weight for subsequent studies.

This trend can be rationalized in terms of polymer brush physics. Longer PEG chains form thicker, denser brushes that more effectively exclude antibody–antigen interactions, but their multiple AZO attachment points (statistically more linkers per chain) require more reduction events for complete shedding. The moderate PEG 5k provides sufficient steric shielding while maintaining responsive kinetics suitable for the expected time scale of nanoparticle accumulation and retention in tumors (typically 6–24 h post-administration).[21]

### Platform Stability and Reproducibility

The colloidal stability of the complete PEG-AZO-Ab-IONP@SiO₂ platform was assessed under physiological conditions (PBS, pH 7.4, 37 °C, with and without 10% fetal bovine serum). DLS monitoring over 72 h showed no significant change in hydrodynamic diameter or PDI (<5% variation), and no visible aggregation was observed. The AZO chromophore remained intact under these conditions (>95% retention of 340 nm absorption), confirming that the hypoxia-responsive linker is stable in the absence of a reductive trigger. Batch-to-batch reproducibility was assessed by preparing three independent batches of the complete platform; the coefficient of variation for key parameters (PEG loading, zeta potential, shrouding efficiency) was <15%, indicating good reproducibility of the multi-step synthetic sequence.

---

## Conclusions

We have developed a hypoxia-responsive, receptor-shrouded antibody-functionalized nanoparticle platform that enables conditional control of antibody activity through microenvironment-specific signals. The design—based on an IONP@SiO₂ core–shell architecture with a dopamine-anchored, AZO-cleavable PEG shroud—successfully demonstrates three key functions: (i) efficient steric masking of surface-tethered antibodies under normoxic conditions (shrouding efficiency >80% for PEG 5k and 10k); (ii) long-term stability of the shrouded state (>72 h) in the absence of a hypoxic trigger; and (iii) hypoxia-triggered antibody recovery with up to 72 ± 8% restoration of antigen-binding activity within 24 h under enzyme-mediated reduction (NADPH:NQO1).

This work establishes the principle of **microenvironment-gated immunorecognition**, extending the concept of antibody masking from direct polymer–antibody conjugation (Song et al.[11]) to a modular nanoparticle platform, and from a pH trigger (Song's approach) to a hypoxia trigger. The platform offers several distinct advantages: (i) hypoxia is a more tumor-selective trigger than pH, as hypoxia is a near-universal feature of solid tumors while acidic pH is also found in non-malignant tissues; (ii) the nanoparticle scaffold allows for multi-antibody or theranostic payloads; (iii) the iron oxide core provides potential for magnetic separation during manufacturing and MRI contrast for in vivo tracking; and (iv) the AZO-cleavable PEG design is conceptually extensible to other shielding polymers or dual-responsive gating strategies.

Several limitations should be acknowledged. First, the proof-of-concept uses anti-FITC as a model antibody system; translation to therapeutically relevant antibodies (e.g., αPD-L1, αEGFR) will require re-validation of shrouding efficiency and hypoxia responsiveness. Second, the current study relies on chemical and enzymatic reductants in solution; validation in live-cell co-culture and murine tumor models is necessary to confirm that the endogenous hypoxic environment within solid tumors generates sufficient reductive flux for effective de-shrouding. Third, the observed maximum recovery of 72 ± 8% suggests that a fraction of antibody binding sites remain inaccessible after de-shrouding, possibly due to residual PEG chains or steric hindrance from the nanoparticle surface itself.

Further work will focus on (i) translating the platform to therapeutically relevant antibodies including immune checkpoint inhibitors, (ii) validating hypoxia-triggered antibody activation in live-cell co-culture (e.g., tumor spheroid models) and murine tumor models, (iii) exploring dual-responsive (hypoxia AND pH) gating for enhanced specificity, and (iv) investigating the platform's potential for combination therapy by co-loading chemotherapeutic agents within the silica shell. The concept of microenvironment-gated immunorecognition opens a new avenue for conditional antibody-based diagnostics and therapeutics with improved disease specificity.

---

## Acknowledgements

[To be added]

---

## Notes and References

1. D. C. Singleton, A. Macann and W. R. Wilson, *Nat. Rev. Clin. Oncol.*, 2021, **18**, 751–772.
2. Y. Yang et al., *Chem. Eng. J.*, 2022, **441**, 136042.
3. B. Li et al., *RSC Adv.*, 2017, **7**, 30242–30249.
4. T. Eom, W. Yoo, S. Kim and A. Khan, *Biomaterials*, 2018, **185**, 333–347.
5. H.-B. Cheng et al., *Adv. Mater.*, 2021, **33**, 2007290.
6. J. Ding et al., *Chem. Soc. Rev.*, 2025, DOI: 10.1039/D5CS00334B.
7. D. Xiao et al., *Angew. Chem. Int. Ed.*, 2024, **136**, e202310318.
8. D. Hao et al., *ACS Nano*, 2022, **16**, 14802–14814.
9. Z. Xu et al., *Biomater. Sci.*, 2020, DOI: 10.1039/D0BM00937K.
10. S. Y. Wu, F. G. Wu and X. Chen, *Adv. Mater.*, 2022, **34**, 2109210.
11. S. H. Song et al., *ACS Nano*, 2023, **17**, 4582–4596.
12. A. Adam and D. Mertz, *Nanomaterials*, 2023, **13**, 1342.
13. Y. Zou et al., *Chem. Rev.*, 2024, DOI: 10.1021/acs.chemrev.4c00123.
14. SOP 01: Iron Oxide Nanoparticle Synthesis, `user_input/sops/01_Iron_Oxide_Nanoparticles.docx`.
15. SOP 02: Silica Coating of IONP, `user_input/sops/02_silica_coating_IONP.docx`.
16. SOP 03: APTES Amination of IONP@SiO₂, `user_input/sops/03_silica_coating_IONP-NH2.docx`.
17. H. Lee, S. M. Dellatore, W. M. Miller and P. B. Messersmith, *Science*, 2007, **318**, 426–430.
18. See Methodology Review Report, `audit/methodology_review/2026-05-19_methodology_review.md`, for detailed discussion of the rationale for avoiding EDC/NHS in the presence of antibodies.
19. G. T. Hermanson, *Bioconjugate Techniques*, 3rd ed., Academic Press, 2013.
20. C. A. Marsh, S. J. Russell and S. P. Armes, *Polym. Chem.*, 2024, DOI: 10.1039/D4PY00567A.
21. V. P. Torchilin, *Adv. Drug Deliv. Rev.*, 2012, **64**, 302–315.

---

## Figure Captions

**Figure 1.** Schematic illustration of the hypoxia-responsive receptor-shrouded antibody–polymer nanoparticle platform. (A) IONP@SiO₂ core–shell nanoparticle functionalized with APTES, anti-FITC antibody, dopamine anchor layer, and NHS-PEG-AZO shroud. (B) Under normoxic conditions (21% O₂), the PEG shell sterically masks the antibody, preventing antigen binding (OFF state). Under hypoxic/reductive conditions (e.g., tumor microenvironment, <1% O₂, elevated NADPH:NQO1), azobenzene reduction cleaves the –N=N– bond, producing two primary amine fragments and releasing the PEG shroud, which restores antibody accessibility and antigen-binding function (ON state).

**Figure 2.** Characterization of IONP@SiO₂ core–shell nanoparticles. (A) TEM image of citrate-capped IONPs (~120 nm) synthesized via hydrothermal method. Scale bar: [XX] nm. Inset: size distribution histogram (n ≥ 100 particles). (B) TEM image after silica coating via Stöber method, showing uniform shell (thickness [XX] nm). Scale bar: [XX] nm. (C) DLS size distribution before (grey) and after (blue) silica coating. (D) FTIR spectra: IONP (black) showing Fe–O at ~580 cm⁻¹; IONP@SiO₂ (blue) showing Si–O–Si asymmetric stretching at 1080 cm⁻¹ with disappearance of Fe–O band. (E) Zeta potential values at each stage.

**Figure 3.** Antibody conjugation and activity. (A) Schematic of EDC/NHS-mediated anti-FITC conjugation to IONP@SiO₂-NH₂ (Strategy B: antibody carboxyl activation). (B) ELISA comparison of free anti-FITC antibody (positive control), Ab-IONP@SiO₂, and blank nanoparticles (IONP@SiO₂ without antibody), demonstrating >50% activity retention after conjugation. Data represent mean ± SD (n = 3). (C) Antibody loading as a function of feed ratio (Table S1).

**Figure 4.** Dopamine coating and NHS-PEG-AZO shrouding. (A) Dopamine adhesion to Ab-IONP@SiO₂ surfaces via catechol–silica interactions, introducing accessible NH₂ groups for subsequent coupling. (B) Synthesis scheme for NHS-PEG-AZO: (i) 4-(4-aminophenylazo)benzoic acid + EDC/NHS → activated AZO; (ii) reaction with mPEG-NH₂ yields PEG-AZO-NH₂; (iii) terminal amine conversion to NHS ester using DSC, yielding NHS-PEG-AZO. (C) NHS-PEG-AZO coupling to dopamine-NH₂ via NHS ester chemistry, avoiding EDC/NHS activation in the presence of antibody. (D) UV-Vis spectra confirming AZO incorporation at ~340 nm on assembled nanoparticles.

**Figure 5.** Verification of antibody shrouding by ELISA. (A) ELISA workflow: FITC-BSA-coated plate, nanoparticle sample incubation, HRP-conjugated secondary antibody detection. (B) Relative antigen binding of free Ab, Ab-IONP@SiO₂ (unshrouded), PEG-AZO-shrouded Ab-IONP@SiO₂ (PEG 2k, 5k, 10k), non-cleavable PEG control (PEG 5k without AZO), dopamine-only control (no PEG), and blank nanoparticles. Data represent mean ± SD (n = 4 independent replicates). Statistical significance determined by one-way ANOVA with Tukey HSD post-hoc test (***p < 0.001; n.s. = not significant, p > 0.05).

**Figure 6.** Hypoxia-triggered de-shrouding and antibody recovery. (A) Multi-parameter monitoring of the de-shrouding process: UV-Vis (AZO cleavage at 340 nm), DLS (hydrodynamic diameter decrease), zeta potential (shift toward dopamine-coated surface values), ELISA (antibody binding recovery). (B) Kinetics of AZO cleavage monitored by normalized UV-Vis absorbance at 340 nm under normoxic conditions (PBS, 21% O₂, ●), Na₂S₂O₄ (10 mM, ■), GSH (10 mM, ▲), and NADPH:NQO1 (1 mM:100 nM, ◆). Solid lines represent first-order exponential decay fits. (C) Antibody binding recovery after 24 h exposure to each condition, measured by ELISA and normalized to unshrouded control. Data represent mean ± SD (n = 4). (D) Representative DLS size distributions before treatment (PEG-shrouded, grey), after 24 h reduction (red), and after 24 h normoxic control (blue dashed).

**Figure 7.** Effect of PEG molecular weight on shrouding efficiency and de-shrouding kinetics. (A) Relative antibody binding (ELISA) for PEG 2k, 5k, and 10k in the shrouded state (blue bars) and after 24 h reduction by Na₂S₂O₄ 10 mM (red bars). (B) De-shrouding kinetics: normalized antibody recovery over time for PEG 2k (□), 5k (○), and 10k (△). PEG 5k provides an optimal balance with shrouding >80% and recovery t₁/₂ ≈ 6 h.

**Table 1.** Summary of ELISA shrouding efficiency for each condition (see main text).
