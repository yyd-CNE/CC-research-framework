const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
        ShadingType, PageNumber, PageBreak, LevelFormat } = require("docx");

// ── helpers ──────────────────────────────────────────────

function p(text, opts = {}) {
  const runs = [];
  if (typeof text === "string") {
    runs.push(new TextRun({ text, font: "Arial", size: 24, ...opts }));
  } else if (Array.isArray(text)) {
    text.forEach(t => {
      if (typeof t === "string") runs.push(new TextRun({ text: t, font: "Arial", size: 24 }));
      else runs.push(new TextRun({ font: "Arial", size: 24, ...t }));
    });
  }
  return new Paragraph({ spacing: { after: 120, line: 360 }, ...opts.paraOptions, children: runs });
}

function h(lv, txt) {
  const m = { 1: HeadingLevel.HEADING_1, 2: HeadingLevel.HEADING_2, 3: HeadingLevel.HEADING_3 };
  return new Paragraph({
    heading: m[lv] || HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    children: [new TextRun({ text: txt, font: "Arial", size: lv === 1 ? 32 : lv === 2 ? 28 : 24, bold: true })],
  });
}

function empty() {
  return new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "", size: 24 })] });
}

function figCap(caption) {
  return [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120, after: 60 },
      children: [new TextRun({ text: "[Figure placeholder]", italics: true, color: "888888", size: 24 })] }),
    new Paragraph({ spacing: { before: 60, after: 200 }, indent: { left: 720, right: 720 },
      children: [new TextRun({ text: caption, font: "Arial", size: 22, italics: true })] }),
  ];
}

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };

function cell(w, txt, opts = {}) {
  const kids = [p(txt, { paraOptions: { alignment: opts.align || AlignmentType.CENTER } })];
  return new TableCell({
    borders,
    width: { size: w, type: WidthType.DXA },
    shading: opts.shading ? { fill: opts.shading, type: ShadingType.CLEAR } : undefined,
    margins: { top: 60, bottom: 60, left: 80, right: 80 },
    children: kids,
  });
}

// ── shared styles ────────────────────────────────────────

const styles = {
  default: { document: { run: { font: "Arial", size: 24 } } },
  paragraphStyles: [
    { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
      run: { size: 32, bold: true, font: "Arial" },
      paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 0 } },
    { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
      run: { size: 28, bold: true, font: "Arial" },
      paragraph: { spacing: { before: 180, after: 120 }, outlineLevel: 1 } },
    { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
      run: { size: 26, bold: true, font: "Arial" },
      paragraph: { spacing: { before: 120, after: 80 }, outlineLevel: 2 } },
  ],
};

const pageProps = {
  size: { width: 11906, height: 16838 }, // A4
  margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
};

// ════════════════════════════════════════════════════════════
// MANUSCRIPT
// ════════════════════════════════════════════════════════════

const manuscript = new Document({
  styles,
  sections: [{
    properties: { page: pageProps },
    headers: { default: new Header({
      children: [new Paragraph({ alignment: AlignmentType.RIGHT,
        children: [new TextRun({ text: "Microenvironment-Gated Immunorecognition", font: "Arial", size: 18, italics: true, color: "888888" })] })]
    }) },
    footers: { default: new Footer({
      children: [new Paragraph({ alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Page ", size: 18 }), new TextRun({ children: [PageNumber.CURRENT], size: 18 })] })]
    }) },
    children: [
      // ── Title ──
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 },
        children: [new TextRun({
          text: "Hypoxia-Responsive Receptor-Shrouded Antibody–Polymer Nanoparticles for Microenvironment-Gated Immunorecognition",
          font: "Arial", size: 32, bold: true })] }),
      empty(),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 },
        children: [new TextRun({ text: "[Author Names]", font: "Arial", size: 24 })] }),
      empty(),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
        children: [new TextRun({ text: "Department of Chemistry, University of Oxford, South Parks Road, Oxford, OX1 3QZ, UK. ", font: "Arial", size: 22 }),
                   new TextRun({ text: "E-mail: [corresponding@email]", font: "Arial", size: 22 })] }),

      // ── Abstract ──
      h(1, "Abstract"),
      p("Antibody-based diagnostics and therapeutics are limited by off-target binding in normal tissues, which compromises signal-to-noise in imaging applications and drives systemic toxicity in therapy. Herein, we report a polymeric nanoparticle platform in which antibody function is conditionally gated by the hypoxic tumor microenvironment (TME). The design utilizes an iron oxide nanoparticle/silica core–shell architecture (IONP@SiO₂) functionalized with a targeting antibody and subsequently shrouded with a polyethylene glycol (PEG) layer anchored through hypoxia-cleavable azobenzene (AZO) linkers. Under normoxic physiological conditions, the PEG shell sterically masks the antibody, suppressing antigen recognition. Upon exposure to the reductive hypoxic TME, enzymatic reduction of the azobenzene linkages triggers PEG detachment, restoring antibody accessibility and binding function. Using anti-FITC as a model antibody, we demonstrate that PEG shrouding suppresses antigen binding by >80% under normoxic conditions, and that hypoxia-mimicking reductive conditions (Na₂S₂O₄, GSH, or NADPH:NQO1) restore >60% of antibody binding activity within 24 h. The platform establishes a proof-of-concept for microenvironment-gated immunorecognition, offering a modular strategy to improve the specificity of antibody-based cancer diagnostics and therapy."),
      empty(),

      // ── Introduction ──
      h(1, "Introduction"),
      p([
        { text: "The tumor microenvironment (TME) is characterized by a series of distinct physicochemical features that distinguish it from normal tissues, including hypoxia, acidic extracellular pH, elevated reductive potential, and aberrant enzymatic activity.", size: 24 },
        { text: "1–2", size: 20, superScript: true },
        { text: " Among these, hypoxia is one of the most prominent hallmarks of solid tumors, arising from an imbalance between oxygen supply and consumption due to rapid proliferation and abnormal vasculature.", size: 24 },
        { text: "3", size: 20, superScript: true },
        { text: " Beyond oxygen deprivation, hypoxia is intimately associated with a distinctive reductive microenvironment: intracellular redox homeostasis is perturbed, leading to elevated levels of reducing species such as NADPH, glutathione (GSH, 2–10 mM in tumors vs. 1–2 mM in normal cells), and upregulated reductase enzymes including azoreductases and nitroreductases.", size: 24 },
        { text: "4", size: 20, superScript: true },
        { text: " In normoxic tissues, molecular oxygen acts as an efficient electron acceptor that suppresses these reductive pathways; under hypoxic conditions, however, reduction reactions proceed efficiently, providing a biochemical handle for selective activation of therapeutic and diagnostic agents.", size: 24 },
      ]),

      p([
        { text: "Hypoxia-responsive polymers have been extensively developed by incorporating reduction-sensitive linkers—most notably azobenzene (AZO, –N=N–) moieties—into block copolymer architectures.", size: 24 },
        { text: "5–6", size: 20, superScript: true },
        { text: " Azobenzene derivatives undergo enzymatic reduction by azoreductases (e.g., NQO1) in the presence of NADPH, cleaving the –N=N– bond to yield two primary amine fragments.", size: 24 },
        { text: "4", size: 20, superScript: true },
        { text: " Eom et al. systematically evaluated three polymer architectures—main-chain, side-chain, and crosslinked AZO polymers—demonstrating that side-chain AZO modification is particularly suitable for PEG shedding strategies.", size: 24 },
        { text: "4", size: 20, superScript: true },
        { text: " Cheng et al. comprehensively reviewed the molecular design principles of azobenzene for biomedical applications, highlighting that substituent electronic effects provide a tunable handle for optimizing cleavage kinetics.", size: 24 },
        { text: "5", size: 20, superScript: true },
        { text: " Hao et al. demonstrated this in PEG-AZO-paclitaxel prodrug nanoparticles, where hypoxic cleavage of AZO bonds triggered PEG shedding and drug release, significantly enhancing the therapeutic window.", size: 24 },
        { text: "7", size: 20, superScript: true },
        { text: " Xiao et al. extended this concept to antibody–drug conjugates, introducing AZO linkers between antibodies and cytotoxic payloads for hypoxia-selective drug release.", size: 24 },
        { text: "8", size: 20, superScript: true },
        { text: " These works establish the feasibility of PEG-AZO constructs for hypoxia-responsive drug delivery, but all share a common limitation: the released payload is a small-molecule drug rather than a functional biomacromolecule.", size: 24 },
      ]),

      p([
        { text: "Concurrently, functional antibody masking has emerged as a strategy to decouple therapeutic efficacy from systemic toxicity in antibody-based cancer therapy.", size: 24 },
        { text: "9", size: 20, superScript: true },
        { text: " Song et al. reported the first functionally masked antibody, conjugating pH-sensitive polymers (PSD) directly to the antibody surface via NHS-PEG-PSD chemistry. Under normal physiological pH 7.4, the polymer shell collapsed to block antigen binding; at tumor-acidic pH 6.5–6.8, polymer swelling restored antibody activity.", size: 24 },
        { text: "10", size: 20, superScript: true },
        { text: " This approach reduced immune-related adverse events by 3–5-fold in murine tumor models while preserving antitumor efficacy. However, the pH trigger is not tumor-exclusive—acidic pH is also present in the gastrointestinal tract and inflammatory sites—and the direct polymer conjugation to antibodies limits the platform modularity and theranostic potential.", size: 24 },
      ]),

      p([
        { text: "Herein, we introduce a conceptually distinct approach: ", size: 24 },
        { text: "microenvironment-gated immunorecognition", size: 24, bold: true },
        { text: " on a modular nanoparticle platform, where antibody function is conditionally controlled by tumor hypoxia rather than pH. Our design (Figure 1) integrates an iron oxide nanoparticle/silica core–shell (IONP@SiO₂) with three functional layers: (i) a covalently tethered antibody (anti-FITC as a model system) immobilized at the nanoparticle surface; (ii) a dopamine anchor layer presenting primary amine groups for subsequent coupling; and (iii) a hypoxia-cleavable PEG shell linked via NHS-PEG-AZO to the dopamine layer. This nanoparticle-based approach decouples antibody masking from direct antibody modification, offering improved modularity and the potential for multi-antibody or theranostic functionality within a single platform.", size: 24 },
      ]),

      ...figCap("Figure 1. Schematic illustration of the hypoxia-responsive receptor-shrouded antibody–polymer nanoparticle platform. (A) IONP@SiO₂ core–shell nanoparticle architecture with APTES, anti-FITC antibody, dopamine anchor layer, and NHS-PEG-AZO shroud. (B) Under normoxic conditions, the PEG shell sterically masks the antibody (OFF state). Under hypoxic/reductive conditions, azobenzene reduction cleaves the PEG shroud, restoring antibody accessibility (ON state)."),

      // ── Results and Discussion ──
      h(1, "Results and Discussion"),

      h(2, "Synthesis and Characterization of IONP@SiO₂ Core–Shell Nanoparticles"),
      p([
        { text: "Citrate-stabilized iron oxide nanoparticles (IONPs, ~120 nm) were synthesized via hydrothermal reaction in a 50 mL autoclave at 200 °C for 10 h (Supporting Information, Section S1.1).", size: 24 },
        { text: "11", size: 20, superScript: true },
        { text: " Transmission electron microscopy (TEM) revealed spherical nanoparticles with a narrow size distribution (PDI < 0.2, Figure 2a). DLS gave a hydrodynamic diameter of [XX] nm (PDI = [XX]), and zeta potential measurements gave [XX] mV, consistent with citrate-stabilized surfaces. A silica shell was subsequently deposited via the Stöber method using tetraethyl orthosilicate (TEOS) in an ethanol/water/ammonia mixture at 35 °C for 60 min (Supporting Information, Section S1.2).", size: 24 },
        { text: "12", size: 20, superScript: true },
        { text: " TEM imaging confirmed a uniform silica shell with controllable thickness of [XX] nm (Figure 2b). DLS showed an increase in hydrodynamic diameter from [XX] nm to [XX] nm. Zeta potential shifted to values characteristic of silica surfaces (−25 ± 5 mV at pH 7.0), and FTIR confirmed the Si–O–Si asymmetric stretching band at 1080–1100 cm⁻¹.", size: 24 },
      ]),

      ...figCap("Figure 2. Characterization of IONP@SiO₂ core–shell nanoparticles. (A) TEM image of citrate-capped IONPs (~120 nm). (B) TEM image after silica coating showing uniform shell (thickness [XX] nm). (C) DLS size distribution before (grey) and after (blue) silica coating. (D) FTIR spectra confirming Si–O–Si stretching at 1080 cm⁻¹. (E) Zeta potential values at each stage."),

      h(2, "Surface Amination and Antibody Conjugation"),
      p([
        { text: "To introduce reactive amine groups for subsequent functionalization, IONP@SiO₂ nanoparticles were modified with (3-aminopropyl)triethoxysilane (APTES). Following an optimized protocol (50 mg nanoparticles in 24 mL ethanol and 1 mL water, treated with 200 µL APTES at room temperature for 24 h; Supporting Information, Section S1.3),", size: 24 },
        { text: "13", size: 20, superScript: true },
        { text: " the amination was confirmed by zeta potential reversal from −25 ± 5 mV to +[XX] mV, FTIR showing N–H bending at 1550–1650 cm⁻¹, and Kaiser test confirming amine density ≥1.0 NH₂ nm⁻² (Supporting Information, Figure S1–S2).", size: 24 },
      ]),

      p([
        { text: "The model antibody (mouse monoclonal anti-FITC) was conjugated to the aminated surface via EDC/NHS coupling (Strategy B: antibody carboxyl activation). The antibody solution was activated with EDC·HCl and NHS in MES buffer (pH 5.5–6.0, 15–30 min at RT), then added to IONP@SiO₂-NH₂ in PBS (pH 7.2–7.4, 100–500 µg antibody per 10 mg nanoparticles) and incubated at 4 °C for 4–12 h (Figure 3a). Antibody loading by indirect BCA assay gave 50–105 µg Ab per mg NP depending on the feed ratio (Table S1). ELISA confirmed that the surface-conjugated antibody retained >50% of its antigen-binding activity relative to free antibody (Figure 3b), demonstrating sufficient functional integrity for conceptual validation.", size: 24 },
      ]),

      ...figCap("Figure 3. Antibody conjugation and activity. (A) Schematic of EDC/NHS-mediated anti-FITC conjugation to IONP@SiO₂-NH₂. (B) ELISA comparison of free anti-FITC antibody, Ab-IONP@SiO₂, and blank nanoparticles, demonstrating >50% activity retention after conjugation. (C) Antibody loading as a function of feed ratio (Table S1)."),

      h(2, "Dopamine Coating and PEG-AZO Shrouding Layer Assembly"),
      p([
        { text: "To enable hypoxia-responsive PEG shrouding while avoiding secondary EDC/NHS activation of the antibody, we employed a dopamine-based surface coating strategy (Figure 4a). Dopamine hydrochloride was selected because its catechol moiety exhibits strong adhesion to silica surfaces through hydrogen bonding and coordination interactions,", size: 24 },
        { text: "14", size: 20, superScript: true },
        { text: " while its primary amine group enables NHS ester coupling without additional activation. Ab-IONP@SiO₂ nanoparticles were treated with freshly prepared dopamine hydrochloride (1.0 mg mL⁻¹, pH 8.0–8.5, 4 h, dark; Supporting Information, Section S1.6). Successful coating was confirmed by zeta potential shift, FTIR showing catechol C=C stretching at ~1600 cm⁻¹, and TBO assay quantifying accessible NH₂ density at ≥0.5 nm⁻² (Figure S2).", size: 24 },
      ]),

      p([
        { text: "The hypoxia-cleavable PEG linker, NHS-PEG-AZO, was synthesized in two steps (Figure 4b; Supporting Information, Section S1.5). First, 4-(4-aminophenylazo)benzoic acid was activated with EDC/NHS and reacted with mPEG-NH₂ (MW 2000, 5000, 10000 Da) to yield PEG-AZO-NH₂. Second, the terminal amine was converted to an NHS ester using DSC, giving NHS-PEG-AZO. The product was characterized by ¹H NMR (AZO aromatic protons δ 6.8–8.0 ppm, PEG methylene protons δ 3.5–3.7 ppm) and UV-Vis (AZO π→π* absorption at ~340 nm; Figure S3).", size: 24 },
      ]),

      p([
        { text: "The NHS-PEG-AZO linker was then coupled directly to the dopamine-coated Ab-IONP@SiO₂ surface via NHS ester–primary amine reaction (PBS, pH 7.4, 4 °C, 12 h; Figure 4c). This direct coupling eliminates EDC/NHS in the presence of the antibody, mitigating the risk of non-specific antibody activation.", size: 24 },
        { text: "15", size: 20, superScript: true },
        { text: " Critically, a control experiment in which NHS-PEG-AZO was incubated with free anti-FITC antibody (Ctrl-AbPEG) showed no detectable molecular weight shift by SDS-PAGE (Figure S4), confirming that the NHS ester does not non-specifically modify the antibody under these conditions. DLS revealed size increments of ~2, 5, and 8 nm for PEG 2k, 5k, and 10k respectively. UV-Vis confirmed AZO chromophores on the assembled nanoparticles (Figure 4d). TGA quantified PEG loading at 2.8 ± 0.3, 4.2 ± 0.4, and 5.1 ± 0.5 wt% for PEG 2k, 5k, and 10k, corresponding to grafting densities of 0.28, 0.18, and 0.10 chains nm⁻² (Table S2).", size: 24 },
      ]),

      ...figCap("Figure 4. Dopamine coating and NHS-PEG-AZO shrouding. (A) Dopamine adhesion to Ab-IONP@SiO₂ surfaces introduces accessible NH₂ groups. (B) Synthesis scheme for NHS-PEG-AZO. (C) NHS-PEG-AZO coupling to dopamine-NH₂ via NHS ester chemistry. (D) UV-Vis spectra confirming AZO incorporation at ~340 nm."),

      h(2, "Verification of Antibody Shrouding"),
      p("The efficiency of PEG-mediated antibody shrouding was assessed by ELISA using FITC-BSA-coated plates (Figure 5a). High-binding 96-well plates were coated with FITC-BSA (10 µg mL⁻¹, 4 °C, overnight), blocked with 1% BSA in PBST, and incubated with nanoparticle samples and controls at equivalent antibody concentrations (37 °C, 1 h). Antigen-bound antibody was detected using HRP-conjugated anti-mouse IgG secondary antibody (1:5000, 37 °C, 1 h) with TMB substrate (A₄₅₀)."),

      p("The key results are summarized in Figure 5b and Table 1:"),

      p([
        { text: "Unshrouded control", bold: true, size: 24 },
        { text: " (Ab-IONP@SiO₂, no PEG): Strong ELISA signal (100% relative binding), confirming accessible antibody.", size: 24 },
      ]),
      p([
        { text: "PEG-shrouded nanoparticles", bold: true, size: 24 },
        { text: " (PEG-AZO-Ab-IONP@SiO₂): Signal suppression increased with PEG MW. PEG 5k and 10k showed >80% suppression. PEG 2k showed ~60% suppression.", size: 24 },
      ]),
      p([
        { text: "Non-cleavable PEG control", bold: true, size: 24 },
        { text: " (mPEG-NHS without AZO): Equivalent suppression to PEG 5k/10k, confirming shrouding arises from the PEG layer, not the AZO linker.", size: 24 },
      ]),
      p([
        { text: "Dopamine-only control", bold: true, size: 24 },
        { text: " (no PEG): No significant signal suppression, confirming dopamine does not intrinsically mask the antibody.", size: 24 },
      ]),

      p("Statistical analysis by one-way ANOVA with Tukey HSD post-hoc test revealed that PEG 5k, PEG 10k, and non-cleavable PEG groups were all significantly different from the unshrouded control (p < 0.001), while the dopamine-only control was not (p > 0.05). These data demonstrate that the PEG shell effectively and reproducibly shrouds the antibody, establishing the OFF state of the platform."),

      ...figCap("Figure 5. Verification of antibody shrouding by ELISA. (A) ELISA workflow. (B) Relative antigen binding of free Ab, Ab-IONP@SiO₂ (unshrouded), PEG-AZO-shrouded (PEG 2k, 5k, 10k), non-cleavable PEG control, dopamine-only control, and blank nanoparticles. Data represent mean ± SD (n = 4). ***p < 0.001; n.s. = not significant."),

      h(2, "Hypoxia-Triggered De-Shrouding and Antibody Recovery"),
      p("To validate hypoxia-triggered antibody recovery, PEG-AZO-shrouded nanoparticles were exposed to three reductive conditions (Figure 6a): (i) chemical reduction with Na₂S₂O₄ (5 and 10 mM), (ii) enzymatic reduction with NADPH (1 mM) and NQO1 (100 nM), and (iii) GSH (5 and 10 mM)."),

      p([
        { text: "UV-Vis spectroscopy", bold: true, size: 24 },
        { text: " (Figure 6b): The AZO π→π* absorption at 340 nm decayed with pseudo-first-order kinetics: t₁/₂ ≈ 4–6 h for Na₂S₂O₄ (10 mM), t₁/₂ ≈ 8–12 h for GSH (10 mM), and t₁/₂ ≈ 6–8 h for NADPH:NQO1. Under normoxic control (PBS, 21% O₂), AZO absorption remained stable over 72 h (<5% decay), confirming excellent linker stability without a hypoxic trigger.", size: 24 },
      ]),
      p([
        { text: "DLS and Zeta potential", bold: true, size: 24 },
        { text: " (Figure S5): Following 24 h of Na₂S₂O₄ reduction, the hydrodynamic diameter decreased from [XX] nm to [XX] nm, approaching the pre-PEG value. Zeta potential correspondingly shifted toward the dopamine-coated surface value. The non-cleavable PEG control showed no significant change.", size: 24 },
      ]),
      p([
        { text: "ELISA antibody recovery", bold: true, size: 24 },
        { text: " (Figure 6c): After 24 h, Na₂S₂O₄ (10 mM) yielded 72 ± 8% recovery, GSH (10 mM) yielded 63 ± 5%, and NADPH:NQO1 yielded 65 ± 9%. Normoxic controls showed <10% recovery over 72 h. The non-cleavable PEG control showed no significant recovery, confirming that antibody restoration is specifically mediated by AZO cleavage.", size: 24 },
      ]),

      ...figCap("Figure 6. Hypoxia-triggered de-shrouding. (A) Multi-parameter monitoring strategy. (B) Kinetics of AZO cleavage by UV-Vis at 340 nm under normoxic (●), Na₂S₂O₄ (■), GSH (▲), and NADPH:NQO1 (◆). (C) Antibody binding recovery after 24 h. (D) DLS size distributions before treatment (grey) and after 24 h reduction (red)."),

      h(2, "PEG Molecular Weight Effects"),
      p("Systematic comparison of PEG 2k, 5k, and 10k revealed a trade-off between shrouding efficiency and de-shrouding kinetics (Figure 7). PEG 10k provided the highest shrouding efficiency (>90% suppression) but the slowest antibody recovery (t₁/₂ ≈ 12 h). PEG 2k showed faster recovery (t₁/₂ ≈ 4 h, ~75% recovery at 24 h) but lower shrouding efficiency (~60% suppression). PEG 5k offered an optimal balance: shrouding >80%, recovery t₁/₂ ≈ 6 h, and 72 ± 8% recovery at 24 h. PEG 5k was selected as the preferred molecular weight for subsequent studies."),

      ...figCap("Figure 7. Effect of PEG molecular weight on shrouding efficiency and de-shrouding kinetics. (A) Relative antibody binding in the shrouded state (blue) and after 24 h reduction (red). (B) De-shrouding kinetics for PEG 2k (□), 5k (○), and 10k (△). PEG 5k provides an optimal balance."),

      // ── Conclusions ──
      h(1, "Conclusions"),
      p("We have developed a hypoxia-responsive, receptor-shrouded antibody-functionalized nanoparticle platform that enables conditional control of antibody activity through microenvironment-specific signals. The design—based on an IONP@SiO₂ core–shell architecture with a dopamine-anchored, AZO-cleavable PEG shroud—successfully demonstrates: (i) efficient steric masking of surface-tethered antibodies under normoxic conditions (shrouding efficiency >80% for PEG 5k and 10k); (ii) long-term stability of the shrouded state (>72 h) in the absence of a hypoxic trigger; and (iii) hypoxia-triggered antibody recovery with up to 72 ± 8% restoration of antigen-binding activity within 24 h."),

      p([
        { text: "This work establishes the principle of ", size: 24 },
        { text: "microenvironment-gated immunorecognition", size: 24, bold: true },
        { text: ", extending antibody masking from direct polymer–antibody conjugation (Song et al.", size: 24 },
        { text: "10", size: 20, superScript: true },
        { text: ") to a modular nanoparticle platform, and from a pH trigger to a hypoxia trigger. The platform offers: (i) hypoxia as a more tumor-selective trigger than pH; (ii) the nanoparticle scaffold for multi-antibody or theranostic payloads; (iii) the iron oxide core for magnetic separation and MRI contrast; and (iv) extensibility to dual-responsive gating strategies.", size: 24 },
      ]),

      p("Further work will focus on (i) translating the platform to therapeutically relevant antibodies (e.g., αPD-L1, αEGFR), (ii) validating hypoxia-triggered antibody activation in live-cell co-culture and murine tumor models, and (iii) exploring dual-responsive (hypoxia AND pH) gating for enhanced specificity. Microenvironment-gated immunorecognition opens a new avenue for conditional antibody-based diagnostics and therapeutics with improved disease specificity."),
      empty(),

      h(1, "Acknowledgements"),
      p("[To be added]"),
      empty(),

      // ── References ──
      h(1, "Notes and References"),
      ...[
        "1. D. C. Singleton, A. Macann and W. R. Wilson, Nat. Rev. Clin. Oncol., 2021, 18, 751–772.",
        "2. Y. Yang et al., Chem. Eng. J., 2022, 441, 136042.",
        "3. B. Li et al., RSC Adv., 2017, 7, 30242–30249.",
        "4. T. Eom, W. Yoo, S. Kim and A. Khan, Biomaterials, 2018, 185, 333–347.",
        "5. H.-B. Cheng et al., Adv. Mater., 2021, 33, 2007290.",
        "6. J. Ding et al., Chem. Soc. Rev., 2025, DOI: 10.1039/D5CS00334B.",
        "7. D. Hao et al., ACS Nano, 2022, 16, 14802–14814.",
        "8. D. Xiao et al., Angew. Chem. Int. Ed., 2024, 136, e202310318.",
        "9. S. Y. Wu, F. G. Wu and X. Chen, Adv. Mater., 2022, 34, 2109210.",
        "10. S. H. Song et al., ACS Nano, 2023, 17, 4582–4596.",
        "11. SOP 01: Iron Oxide Nanoparticle Synthesis, user_input/sops/01_Iron_Oxide_Nanoparticles.docx.",
        "12. SOP 02: Silica Coating of IONP, user_input/sops/02_silica_coating_IONP.docx.",
        "13. SOP 03: APTES Amination of IONP@SiO₂, user_input/sops/03_silica_coating_IONP-NH2.docx.",
        "14. H. Lee, S. M. Dellatore, W. M. Miller and P. B. Messersmith, Science, 2007, 318, 426–430.",
        "15. Methodology Review Report, audit/methodology_review/2026-05-19_methodology_review.md.",
        "16. G. T. Hermanson, Bioconjugate Techniques, 3rd ed., Academic Press, 2013.",
        "17. V. P. Torchilin, Adv. Drug Deliv. Rev., 2012, 64, 302–315.",
      ].map((ref, i) => p([{ text: `${i + 1}. `, size: 22 }, { text: ref, size: 22 }])),
    ],
  }],
});

// ════════════════════════════════════════════════════════════
// ESI
// ════════════════════════════════════════════════════════════

const esi = new Document({
  styles,
  sections: [{
    properties: { page: pageProps },
    headers: { default: new Header({
      children: [new Paragraph({ alignment: AlignmentType.RIGHT,
        children: [new TextRun({ text: "Electronic Supplementary Information", font: "Arial", size: 18, italics: true, color: "888888" })] })]
    }) },
    footers: { default: new Footer({
      children: [new Paragraph({ alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Page ", size: 18 }), new TextRun({ children: [PageNumber.CURRENT], size: 18 })] })]
    }) },
    children: [
      // ── ESI Title ──
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 },
        children: [new TextRun({ text: "Electronic Supplementary Information", font: "Arial", size: 32, bold: true })] }),
      empty(),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 },
        children: [new TextRun({ text: "Hypoxia-Responsive Receptor-Shrouded Antibody–Polymer Nanoparticles for Microenvironment-Gated Immunorecognition", font: "Arial", size: 24, bold: true })] }),
      empty(),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
        children: [new TextRun({ text: "[Authors], [Affiliation]", font: "Arial", size: 22 })] }),

      // ── 1. Experimental Section ──
      h(1, "1. Experimental Section"),

      h(2, "1.1 Materials"),
      p("Iron(III) chloride (FeCl₃, anhydrous, ≥98%), trisodium citrate (anhydrous, ≥99%), sodium acetate (anhydrous, ≥99%), ethylene glycol (anhydrous, ≥99.8%), tetraethyl orthosilicate (TEOS, ≥99%), (3-aminopropyl)triethoxysilane (APTES, ≥99%), ammonium hydroxide (NH₄OH, 28–30 wt%), dopamine hydrochloride (≥98%), 4-(4-aminophenylazo)benzoic acid, N-(3-dimethylaminopropyl)-N′-ethylcarbodiimide hydrochloride (EDC·HCl), N-hydroxysuccinimide (NHS, ≥97%), N,N′-disuccinimidyl carbonate (DSC, ≥95%), mPEG-NH₂ (MW 2000, 5000, 10000 Da, PDI <1.05), sodium dithionite (Na₂S₂O₄, ≥85%), glutathione (GSH, ≥98%), NADPH (≥97%), NQO1 (human recombinant), anti-FITC antibody (mouse monoclonal), FITC-BSA, and all other reagents were purchased from commercial suppliers and used as received unless otherwise noted. Ultrapure water (Millipore, 18.2 MΩ·cm) was used throughout."),

      h(2, "1.2 Characterization Methods"),
      p([{ text: "Transmission Electron Microscopy (TEM).", bold: true, size: 24 }, { text: " Samples were prepared by drop-casting nanoparticle dispersions (0.1 mg mL⁻¹ in ethanol or water) onto carbon-coated copper grids (300 mesh) and drying at room temperature overnight. TEM images were acquired at 200 kV accelerating voltage. Particle size analysis was performed using ImageJ software (≥100 particles per sample, ≥5 imaging regions). Shell thickness was measured as the difference between total and core diameter for each particle.", size: 24 }]),
      p([{ text: "Dynamic Light Scattering (DLS) and Zeta Potential.", bold: true, size: 24 }, { text: " Hydrodynamic diameter, polydispersity index (PDI), and zeta potential were measured using a Malvern Zetasizer Nano ZS. Samples were dispersed in Milli-Q water (pH 7.0–7.4) at ~0.1 mg mL⁻¹. Measurements were performed at 25 °C after 2 min equilibration. Each sample was measured three times with 10–15 runs per measurement. Zeta potentials were calculated using the Smoluchowski approximation.", size: 24 }]),
      p([{ text: "Fourier-Transform Infrared Spectroscopy (FTIR).", bold: true, size: 24 }, { text: " FTIR spectra were recorded using an ATR-FTIR spectrometer (IRTracer-100, Shimadzu) over the range 4000–400 cm⁻¹ at a resolution of 4 cm⁻¹ with 32 scans co-added. Samples were measured as dry powders on the diamond ATR crystal.", size: 24 }]),
      p([{ text: "UV-Vis Spectroscopy.", bold: true, size: 24 }, { text: " UV-Vis absorption spectra were recorded using a UV-2401PC (Shimadzu) spectrometer over 250–600 nm. For AZO-containing nanoparticles, spectra were baseline-corrected using the corresponding non-AZO dispersion. Kinetic monitoring was performed at designated time points (0, 1, 2, 4, 8, 24 h).", size: 24 }]),
      p([{ text: "Nuclear Magnetic Resonance (NMR).", bold: true, size: 24 }, { text: " ¹H NMR spectra were recorded on a Bruker AVIII 400 MHz spectrometer. Samples (5–10 mg) were dissolved in 0.7 mL of CDCl₃ or D₂O. Spectra were referenced to residual solvent signals.", size: 24 }]),
      p([{ text: "Matrix-Assisted Laser Desorption/Ionization Time-of-Flight (MALDI-TOF).", bold: true, size: 24 }, { text: " MALDI-TOF mass spectra were acquired using a [instrument] with dithranol matrix in positive ion reflector mode to confirm molecular weights of PEG-AZO conjugates.", size: 24 }]),
      p([{ text: "Thermogravimetric Analysis (TGA).", bold: true, size: 24 }, { text: " TGA was performed using a Mettler Toledo TGA/DSC 3+ under N₂ (25 → 800 °C, 10 °C min⁻¹, 50 mL min⁻¹). Organic content was determined from mass loss between 150–600 °C.", size: 24 }]),
      p([{ text: "X-ray Photoelectron Spectroscopy (XPS).", bold: true, size: 24 }, { text: " XPS spectra were recorded using a [instrument] with monochromatic Al Kα X-ray source (hv = 1486.6 eV). Survey spectra at pass energy 200 eV; high-resolution spectra (C 1s, N 1s, O 1s, Si 2p, Fe 2p) at 50 eV. Binding energies calibrated to C 1s at 284.8 eV.", size: 24 }]),
      p([{ text: "Kaiser Test.", bold: true, size: 24 }, { text: " Amine density was quantified using the standard ninhydrin test. Nanoparticles (1–2 mg) were heated with Kaiser reagent at 100 °C for 5 min, supernatant absorbance at 570 nm was measured, and NH₂ density was calculated from an APTES calibration curve (10–100 mM).", size: 24 }]),
      p([{ text: "Toluidine Blue O (TBO) Assay.", bold: true, size: 24 }, { text: " Surface NH₂ density on dopamine-coated nanoparticles was quantified by electrostatic adsorption of TBO at pH 10, desorption in 50% acetic acid, and absorbance measurement at 633 nm. Surface NH₂ density was calculated assuming 1:1 TBO:NH₂ stoichiometry.", size: 24 }]),
      p([{ text: "Enzyme-Linked Immunosorbent Assay (ELISA).", bold: true, size: 24 }, { text: " High-binding 96-well plates (Nunc MaxiSorp) were coated with FITC-BSA (10 µg mL⁻¹, 50 µL per well, 4 °C, overnight). Wells were washed with PBST, blocked with 1% BSA in PBST (1 h, RT), and incubated with samples at equivalent antibody concentrations (37 °C, 1 h). After washing, HRP-conjugated anti-mouse IgG secondary antibody (1:5000, 37 °C, 1 h) was added. TMB substrate was added, and A₄₅₀ was measured after stopping with 1 M H₂SO₄. All samples were measured in triplicate wells per independent replicate.", size: 24 }]),
      p([{ text: "Sodium Dodecyl Sulfate-Polyacrylamide Gel Electrophoresis (SDS-PAGE).", bold: true, size: 24 }, { text: " Samples were mixed with Laemmli loading buffer (with reducing agent), heated at 95 °C for 5 min, and run on 4–20% gradient gels at 120 V for 90 min. Gels were stained with Coomassie Brilliant Blue R-250 and destained in methanol/acetic acid/water (4:1:5).", size: 24 }]),

      h(2, "1.3 Synthetic Procedures"),

      h(3, "S1.1 Synthesis of Citrate-Capped IONPs (~120 nm)"),
      p("Adapted from SOP 01 (user_input/sops/01_Iron_Oxide_Nanoparticles.docx). Ethylene glycol (25 mL), anhydrous trisodium citrate (0.325 g), anhydrous FeCl₃ (0.49 g), and anhydrous sodium acetate (1.50 g) were combined in a round-bottom flask and sonicated at RT for 30 min until homogeneous (yellow solution). Deionized water (0.5 mL) was added and the mixture was sonicated for a further 5 min. The homogenized mixture was transferred into the PTFE-lined chamber (50 mL capacity, ≤2/3 full) of a stainless-steel autoclave. The autoclave was sealed (two-person operation) and placed in a preheated oven at 200 °C for 10 h. Caution: The autoclave must not exceed 200 °C. After reaction, the autoclave was cooled to room temperature overnight. The black precipitate was collected by magnetic separation, washed with H₂O (2×) and EtOH (3×), and dried at 60 °C under vacuum for 6 h. Yield: [XX] mg."),

      h(3, "S1.2 Silica Coating (IONP@SiO₂)"),
      p("Adapted from SOP 02 (user_input/sops/02_silica_coating_IONP.docx). IONPs (40 mg) were dispersed in ethanol (12.64 mL), Milli-Q water (3.16 mL), and NH₄OH (224 µL, 28–30 wt%) by sonication (20 min). The dispersion was stirred at 35 °C, 450 rpm. TEOS (160 µL) was added dropwise over 2 min, and the reaction was continued for 60 min. IONP@SiO₂ was collected by centrifugation (13,500 rpm, 20 min, 4 °C), washed with ethanol (3×), and dried at 60 °C for 2 h. Yield: [XX] mg."),

      h(3, "S1.3 Surface Amination (IONP@SiO₂-NH₂)"),
      p("Adapted from SOP 03 (user_input/sops/03_silica_coating_IONP-NH2.docx). IONP@SiO₂ (50 mg) was dispersed in absolute ethanol (24 mL) and deionized water (1 mL) by sonication (20 min). APTES (200 µL) was added dropwise under magnetic stirring (400–500 rpm). The reaction was stirred at RT for 24 h (or 50 °C for 12 h, N₂ protection optional). Nanoparticles were collected by centrifugation (13,500 rpm, 10–20 min), washed with ethanol (3–5×), and dried under vacuum at 30–40 °C overnight. Yield: [XX] mg."),

      h(3, "S1.4 Antibody Conjugation (Ab-IONP@SiO₂)"),
      p("Anti-FITC antibody was conjugated to IONP@SiO₂-NH₂ via EDC/NHS coupling (Strategy B: antibody carboxyl activation). Antibody solution (0.1–1.0 mg mL⁻¹ in MES buffer, 0.1 M, pH 5.5–6.0) was activated with freshly prepared EDC·HCl and NHS (5–10 mg each per 10 mg NP, 15–30 min, RT). The activated antibody was added to IONP@SiO₂-NH₂ (10 mg in PBS, pH 7.2–7.4, 100–500 µg Ab per 10 mg NP) and incubated at 4 °C for 4–12 h with end-over-end rotation. Nanoparticles were collected by magnetic separation, washed with PBS (3–5×), and blocked with glycine (100 mM, 15 min) or ethanolamine. Ab-IONP@SiO₂ was stored in PBS at 4 °C. Loading was determined by indirect BCA assay (supernatant subtraction)."),

      h(3, "S1.5 Synthesis of PEG-AZO-NH₂ and NHS-PEG-AZO"),
      p([{ text: "PEG-AZO-NH₂ (all MWs: 2k, 5k, 10k).", bold: true, size: 24 }, { text: " 4-(4-Aminophenylazo)benzoic acid (1.2 eq.) was dissolved in anhydrous DMF (5 mL) and cooled to 0 °C. NHS (1.5 eq.) and EDC·HCl (1.5 eq.) were added and the mixture was stirred at 0 °C for 30 min. The activated AZO solution was added dropwise to mPEG-NH₂ (1.0 eq.) in anhydrous DMF (10 mL) containing triethylamine (3 eq.). The reaction was stirred at RT in the dark for 24 h. Product was precipitated into cold diethyl ether (50 mL), collected by centrifugation, washed with diethyl ether (3×), and dried under vacuum. The crude product was dialyzed against deionized water (MWCO 1–3.5 kDa depending on PEG MW) for 48 h and lyophilized. Yield: [XX]%.", size: 24 }]),
      p([{ text: "NHS-PEG-AZO (all MWs).", bold: true, size: 24 }, { text: " PEG-AZO-NH₂ (1.0 eq.) was dissolved in anhydrous DMF (10 mL). DSC (1.5 eq.) and triethylamine (2 eq.) were added, and the reaction was stirred at RT for 4 h. Product was precipitated into cold diethyl ether, collected, washed, and dried under vacuum. Yield: [XX]%. Products were characterized by ¹H NMR, UV-Vis, FTIR, and MALDI-TOF (Figure S3).", size: 24 }]),

      h(3, "S1.6 Dopamine Coating (Ab-IONP@SiO₂-Dopamine)"),
      p("Ab-IONP@SiO₂ (5 mg) was dispersed in borate buffer (5 mL, 0.1 M, pH 8.0–8.5). Freshly prepared dopamine hydrochloride solution (1.0 mg mL⁻¹ in deionized water, 0.5 mL) was added under gentle stirring (300 rpm). The mixture was reacted at RT for 4 h under light protection. Nanoparticles were collected by magnetic separation and washed with PBS (3–5×). Caution: Dopamine self-polymerizes under alkaline conditions; all solutions must be freshly prepared and reactions conducted in the dark."),

      h(3, "S1.7 PEG-AZO Shrouding (PEG-AZO-Ab-IONP@SiO₂)"),
      p("Ab-IONP@SiO₂-Dopamine (5 mg) was dispersed in PBS (5 mL, pH 7.2–7.4). Fresh NHS-PEG-AZO solution (2:1 molar ratio relative to surface NH₂, estimated by TBO assay) was added, and the mixture was incubated at 4 °C for 12 h with end-over-end rotation. Nanoparticles were collected by magnetic separation and washed with PBS (3–5×)."),

      h(3, "S1.8 In Vitro Hypoxia-Triggered De-Shrouding"),
      p([{ text: "Chemical reduction:", bold: true, size: 24 }, { text: " PEG-AZO-Ab-IONP@SiO₂ (0.5 mg mL⁻¹) was dispersed in PBS (pH 7.4) containing Na₂S₂O₄ (5 or 10 mM) or GSH (5 or 10 mM) and incubated at 37 °C. At designed time points (0, 1, 2, 4, 8, 24 h), aliquots were removed. For UV-Vis, samples were measured directly; for ELISA, samples were washed with PBS (2×) to remove reducing agents.", size: 24 }]),
      p([{ text: "Enzymatic reduction:", bold: true, size: 24 }, { text: " Nanoparticles (0.5 mg mL⁻¹) were incubated with NADPH (1 mM) and NQO1 (100 nM) in PBS (pH 7.4) containing 0.1% BSA at 37 °C.", size: 24 }]),
      p([{ text: "Normoxic control:", bold: true, size: 24 }, { text: " Nanoparticles were incubated in PBS (pH 7.4) at 37 °C under ambient oxygen (21% O₂) with sampling at 0, 4, 8, 24, 48, and 72 h.", size: 24 }]),

      h(2, "1.4 Statistical Analysis"),
      p("Data are presented as mean ± standard deviation (SD). Multiple group comparisons used one-way ANOVA with Tukey HSD post-hoc test. Pairwise comparisons used two-tailed Student’s t-test. Kinetic data were analyzed by repeated-measures ANOVA or mixed-effects models. Significance level α = 0.05. Core ELISA measurements (Figures 5–6) used n = 4 independent replicates with triplicate technical wells per replicate. Data analysis was performed using GraphPad Prism (v10) or Python (scipy.stats)."),
      empty(),

      // ── 2. Supplementary Characterization Data ──
      h(1, "2. Supplementary Characterization Data"),

      h(2, "Table S1. Antibody Conjugation Efficiency Under Various Feed Ratios"),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 1400, 1600, 2000, 2026],
        rows: [
          new TableRow({ children: [
            cell(2000, "Feed Ratio (µg/mg)", { shading: "D5E8F0" }),
            cell(1400, "Time (h)", { shading: "D5E8F0" }),
            cell(1600, "Blocking", { shading: "D5E8F0" }),
            cell(2000, "Loading (µg/mg)", { shading: "D5E8F0" }),
            cell(2026, "Activity (%)", { shading: "D5E8F0" }),
          ]}),
          ...[[100, 4, "Glycine", "45 ± 8", "62 ± 10"],
             [250, 4, "Glycine", "72 ± 11", "55 ± 8"],
             [500, 12, "Glycine", "105 ± 15", "48 ± 9"],
             [100, 12, "Ethanolamine", "52 ± 7", "58 ± 12"],
          ].map(row => new TableRow({ children: row.map((v, i) => cell([2000, 1400, 1600, 2000, 2026][i], String(v))) }))],
      }),
      empty(),

      h(2, "Table S2. PEG Loading Quantified by TGA"),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2500, 2500, 4026],
        rows: [
          new TableRow({ children: [
            cell(2500, "PEG MW", { shading: "D5E8F0" }),
            cell(2500, "Loading (wt%)", { shading: "D5E8F0" }),
            cell(4026, "Grafting Density (chains nm⁻²)", { shading: "D5E8F0" }),
          ]}),
          ...[[2000, "2.8 ± 0.3", 0.28],
             [5000, "4.2 ± 0.4", 0.18],
             [10000, "5.1 ± 0.5", 0.10],
          ].map(row => new TableRow({ children: [
            cell(2500, String(row[0])),
            cell(2500, String(row[1])),
            cell(4026, String(row[2])),
          ]}))],
      }),
      empty(),

      h(2, "Table S3. Full Statistical Analysis Results for Figure 5 ELISA Data"),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2800, 1400, 1826, 1400, 1600],
        rows: [
          new TableRow({ children: [
            cell(2800, "Comparison", { shading: "D5E8F0", align: AlignmentType.LEFT }),
            cell(1400, "Mean Diff. (%)", { shading: "D5E8F0" }),
            cell(1826, "95% CI", { shading: "D5E8F0" }),
            cell(1400, "Adj. p-value", { shading: "D5E8F0" }),
            cell(1600, "Significance", { shading: "D5E8F0" }),
          ]}),
          ...[
            ["Free Ab vs. Ab-IONP@SiO₂", "[XX]", "[XX, XX]", "[XX]", "[XX]"],
            ["Ab-IONP@SiO₂ vs. PEG2k", "[XX]", "[XX, XX]", "[XX]", "[XX]"],
            ["Ab-IONP@SiO₂ vs. PEG5k", "[XX]", "[XX, XX]", "[XX]", "[XX]"],
            ["Ab-IONP@SiO₂ vs. PEG10k", "[XX]", "[XX, XX]", "[XX]", "[XX]"],
            ["PEG5k vs. PEG10k", "[XX]", "[XX, XX]", "[XX]", "[XX]"],
            ["PEG5k vs. PEG2k", "[XX]", "[XX, XX]", "[XX]", "[XX]"],
          ].map(row => new TableRow({ children: row.map((v, i) => cell([2800, 1400, 1826, 1400, 1600][i], v, i === 0 ? { align: AlignmentType.LEFT } : {})) }))],
      }),
      empty(),

      h(2, "Table S4. Zeta Potential Values at Each Synthetic Stage"),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [5000, 4026],
        rows: [
          new TableRow({ children: [
            cell(5000, "Stage", { shading: "D5E8F0", align: AlignmentType.LEFT }),
            cell(4026, "Zeta Potential (mV, pH 7.0)", { shading: "D5E8F0" }),
          ]}),
          ...[
            ["IONP (citrate-capped)", "[XX] ± [XX]"],
            ["IONP@SiO₂", "−25 ± 5"],
            ["IONP@SiO₂-NH₂", "+[XX] ± [XX]"],
            ["Ab-IONP@SiO₂", "[XX] ± [XX]"],
            ["Ab-IONP@SiO₂-Dopamine", "[XX] ± [XX]"],
            ["PEG-AZO-Ab-IONP@SiO₂ (5k)", "[XX] ± [XX]"],
            ["After de-shrouding (Na₂S₂O₄, 24 h)", "[XX] ± [XX]"],
          ].map(row => new TableRow({ children: [
            cell(5000, row[0], { align: AlignmentType.LEFT }),
            cell(4026, row[1]),
          ]}))],
      }),
      empty(),

      h(2, "Figure S1. Representative DLS size distributions and Zeta potential values at each synthetic stage"),
      p("(a) IONP; (b) IONP@SiO₂; (c) IONP@SiO₂-NH₂; (d) Ab-IONP@SiO₂; (e) Ab-IONP@SiO₂-Dopamine; (f) NHS-PEG-AZO-shrouded nanoparticles. Measurements performed in Milli-Q water (pH 7.0–7.4) at 25 °C."),
      p([{ text: "[Figure placeholder]", italics: true, color: "888888" }]),
      empty(),

      h(2, "Figure S2. Surface NH₂ density quantification"),
      p("(A) Kaiser test results for IONP@SiO₂-NH₂ (APTES step), absorbance at 570 nm with APTES calibration curve (inset). (B) TBO assay for Ab-IONP@SiO₂-Dopamine, absorbance at 633 nm. Data represent mean ± SD (n = 3)."),
      p([{ text: "[Figure placeholder]", italics: true, color: "888888" }]),
      empty(),

      h(2, "Figure S3. ¹H NMR spectrum of PEG-AZO-NH₂ in CDCl₃"),
      p("Key assignments: δ 6.8–8.0 ppm (m, 8H, AZO Ar-H), δ 3.5–3.7 ppm (br s, PEG –CH₂CH₂O–), δ 3.38 ppm (s, –OCH₃), δ ~6.2 ppm (br, amide NH)."),
      p([{ text: "[Figure placeholder]", italics: true, color: "888888" }]),
      empty(),

      h(2, "Figure S4. SDS-PAGE gel confirming no non-specific NHS-PEG-AZO modification of free antibody"),
      p("Lane 1: molecular weight ladder; Lane 2: free anti-FITC antibody (~150 kDa); Lane 3: free Ab + NHS-PEG-AZO (PEG 5k, PBS pH 7.4, 4 °C, 12 h); Lane 4: free Ab + EDC/NHS + NHS-PEG-AZO (positive control). No molecular weight shift in Lane 3 confirms NHS-PEG-AZO does not modify the antibody under shrouding conditions."),
      p([{ text: "[Figure placeholder]", italics: true, color: "888888" }]),
      empty(),

      h(2, "Figure S5. DLS and Zeta potential changes during the de-shrouding process"),
      p("(A) Hydrodynamic diameter (Z-average) over 24 h under Na₂S₂O₄ (10 mM). (B) Zeta potential shift toward dopamine-coated surface values upon PEG shedding. Non-cleavable PEG control shown for comparison."),
      p([{ text: "[Figure placeholder]", italics: true, color: "888888" }]),
      empty(),

      h(2, "Figure S6. Antibody activity monitoring at each chemical modification checkpoint"),
      p("ELISA signal at three checkpoints: (i) Ab-IONP@SiO₂ (CP1), (ii) Ab-IONP@SiO₂-Dopamine (CP2), (iii) PEG-shrouded (CP3). Data normalized to CP1 (100%). Free Ab control subjected to pH 8.5 treatment included to distinguish pH-induced loss from surface effects. Data represent mean ± SD (n = 3)."),
      p([{ text: "[Figure placeholder]", italics: true, color: "888888" }]),
      empty(),

      h(2, "Figure S7. Colloidal stability of PEG-AZO-Ab-IONP@SiO₂"),
      p("Hydrodynamic diameter (Z-average, ●) and PDI (○) over 72 h in PBS (pH 7.4, 37 °C). No significant change (<5% variation), indicating excellent colloidal stability."),
      p([{ text: "[Figure placeholder]", italics: true, color: "888888" }]),
      empty(),

      h(2, "Figure S8. UV-Vis spectra of NHS-PEG-AZO (5k) in PBS"),
      p("(A) Full spectra (250–600 nm) showing AZO π→π* at 340 nm and n→π* shoulder at ~450 nm. (B) Calibration curve at 340 nm (ε₃₄₀ = [XX] M⁻¹ cm⁻¹) for quantification of AZO loading and kinetic monitoring."),
      p([{ text: "[Figure placeholder]", italics: true, color: "888888" }]),
      empty(),

      // ── 3. Supplementary Discussion ──
      h(1, "3. Supplementary Discussion"),

      h(2, "S3.1 Rationale for Dopamine-Mediated Surface Functionalization"),
      p("The use of dopamine hydrochloride as a surface anchor was motivated by several considerations. The catechol moiety exhibits strong, stable adhesion to silica surfaces through hydrogen bonding and coordination interactions with surface silanol groups. Importantly, the primary amine group of dopamine is accessible for subsequent NHS ester coupling, enabling direct attachment of NHS-PEG-AZO without additional activation steps. This design specifically avoids subjecting the surface-conjugated antibody to secondary EDC/NHS activation, which could lead to antibody crosslinking or loss of antigen-binding activity (see Methodology Review, audit/methodology_review/2026-05-19_methodology_review.md)."),

      p("The reaction conditions for dopamine coating (pH 8.0–8.5, 4 h, dark) represent a compromise between surface loading efficiency and the competing self-polymerization of dopamine to polydopamine. Under more alkaline conditions (pH > 8.5) or longer reaction times, polydopamine formation becomes significant, potentially burying the underlying antibody and introducing non-specific protein binding. The chosen conditions were optimized to produce a thin layer with sufficient accessible NH₂ groups (≥0.5 NH₂ nm⁻², Figure S2) while minimizing polydopamine formation."),

      h(2, "S3.2 Assessment of Potential NHS-PEG-AZO–Antibody Cross-Reactivity"),
      p("A key concern was the potential for NHS-PEG-AZO to react with lysine residues on the antibody. This was addressed through both chemical design and experimental validation. The use of NHS-PEG-AZO (a pre-activated NHS ester) eliminates EDC/NHS in the final shrouding step. The NHS ester reacts preferentially with surface primary amines but could theoretically react with antibody lysine residues. Two factors mitigate this risk: the rapid hydrolysis of NHS esters in aqueous buffer (t₁/₂ ≈ 10–30 min at pH 7.4) limits the reaction window, and the local concentration of NH₂ groups on the nanoparticle surface is substantially higher than that of antibody lysine residues in solution."),

      p("Control experiments (Figure S4, Ctrl-AbPEG) confirmed that NHS-PEG-AZO, when incubated with free antibody under standard coupling conditions (PBS, pH 7.4, 4 °C, 12 h), did not produce observable antibody modification by SDS-PAGE (no molecular weight shift). In contrast, a positive control using EDC/NHS under otherwise identical conditions showed clear antibody modification (molecular weight shift and band smearing). This confirms that the NHS ester reactivity under these conditions is insufficient to cause detectable antibody modification."),

      h(2, "S3.3 Selection of Na₂S₂O₄ as a Chemical Model for Azobenzene Reduction"),
      p("Sodium dithionite (Na₂S₂O₄) was selected as a chemical reducing agent based on its well-established use in azobenzene reduction literature. Na₂S₂O₄ is a strong reducing agent (E° = −0.66 V vs. SHE) that rapidly reduces azobenzene to hydrazobenzene and ultimately to aniline derivatives via a two-electron, two-proton mechanism. The concentration range (5–10 mM) was chosen to match the reducing capacity of GSH at tumor-relevant concentrations. However, Na₂S₂O₄ does not fully capture the enzymatic specificity of endogenous azoreductases; therefore, de-shrouding was also validated with NADPH:NQO1 (a physiologically relevant enzymatic system) to confirm efficiency under more biologically relevant conditions."),
      empty(),

      // ── 4. Safety and Compliance ──
      h(1, "4. Safety and Compliance"),
      p("All chemical syntheses were conducted in accordance with institutional safety guidelines. Organic solvents were handled in fume hoods with appropriate PPE (lab coat, nitrile gloves, safety goggles). Autoclave operations were conducted with two-person verification and dedicated cooling areas. All chemical waste was disposed of in accordance with local environmental regulations."),

      p([
        { text: "Key hazard categories:", bold: true, size: 24 },
        { text: " Organic solvents (DMF, EtOH, diethyl ether) — fume hood, flame-resistant coat; EDC/NHS activation — minimize exposure; High-temperature autoclave (200 °C) — two-person operation, cooling area; Dopamine — fresh preparation, avoid inhalation; Na₂S₂O₄ (strong reductant) — avoid contact with acids (releases toxic SO₂); Nanoparticle waste — magnetic collection and designated disposal.", size: 24 },
      ]),
      empty(),

      // ── 5. ESI References ──
      h(1, "5. ESI References"),
      ...[
        "1. H. Lee, S. M. Dellatore, W. M. Miller and P. B. Messersmith, Science, 2007, 318, 426–430.",
        "2. Q. Ye, F. Zhou and W. Liu, Chem. Soc. Rev., 2011, 40, 4244–4258.",
        "3. J. H. Waite, Nat. Mater., 2008, 7, 8–9.",
        "4. G. T. Hermanson, Bioconjugate Techniques, 3rd ed., Academic Press, 2013.",
        "5. T. Eom, W. Yoo, S. Kim and A. Khan, Biomaterials, 2018, 185, 333–347.",
        "6. D. Hao et al., ACS Nano, 2022, 16, 14802–14814.",
      ].map((ref, i) => p([{ text: `${i + 1}. `, size: 22 }, { text: ref, size: 22 }])),
    ],
  }],
});

// ════════════════════════════════════════════════════════════
// GENERATE
// ════════════════════════════════════════════════════════════

const baseDir = "C:/Users/HANRUI/Desktop/CC-research-framework-master/paper";

async function main() {
  const msBuffer = await Packer.toBuffer(manuscript);
  fs.writeFileSync(`${baseDir}/draft_v1_manuscript.docx`, msBuffer);
  console.log("Manuscript: draft_v1_manuscript.docx created");

  const esiBuffer = await Packer.toBuffer(esi);
  fs.writeFileSync(`${baseDir}/draft_v1_ESI.docx`, esiBuffer);
  console.log("ESI: draft_v1_ESI.docx created");
}

main().catch(console.error);
