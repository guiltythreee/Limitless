# Semester 4 Metallurgy — official syllabus alignment audit

**Status:** preliminary source-to-content cross-check; not academic approval.  
**PR:** #1597  
**Checked:** 2026-12-27  
**Content under review:** six authored lesson bundles, MT251–MT256.

## Sources and authority

1. NITK UG Curriculum 2025 v4 (official institute PDF): https://www.nitk.ac.in/document/attachments/9555/UG_Curriculum_2025_v4.pdf
   - The Metallurgical and Materials Engineering course-structure section lists MT251–MT256 as Programme Core, with credits 4, 4, 4, 4, 4 and 3 respectively.
   - The suggested plan places MT251–MT256 in Semester IV.
   - The same course-structure table places MT493 Cornerstone/capstone Project under Programme Specific Electives, not Programme Core.
2. NITK Metallurgical and Materials Engineering departmental course pages (course descriptions, modules and references):
   - MT251: https://mme.l3.nitk.ac.in/course/transport-phenomena
   - MT252: https://mme.l3.nitk.ac.in/course/phase-diagrams
   - MT253: https://mme.l3.nitk.ac.in/course/principles-extractive-metallurgy
   - MT254: https://mme.l3.nitk.ac.in/course/x-ray-diffraction-electron-microscopy
   - MT255: https://mme.l3.nitk.ac.in/course/instrumental-methods-analysis
   - MT256: https://mme.l3.nitk.ac.in/course/measurements-and-control

The departmental pages identify all six as fourth-semester B.Tech (MME) Programme Core courses. They are useful syllabus references, but the public pages do not establish which admission batches each revision applies to. NITK's 2025 general regulations state that the effect of year-to-year curriculum refinements on earlier batches is to be handled appropriately (G1.5); therefore the applicable admission-batch version still needs confirmation.

## Course-structure cross-check

| Course | Official 2025 course structure | Department page | Result |
|---|---|---|---|
| MT251 Transport Phenomena | PC, (3-1-0), 4 credits, Semester IV | PC, (3-1-0), 4 credits, Semester IV | Matches |
| MT252 Phase Diagrams | PC, (3-1-0), 4 credits, Semester IV | PC, (3-1-0), 4 credits, Semester IV | Matches |
| MT253 Principles of Extractive Metallurgy | PC, (3-1-0), 4 credits, Semester IV | PC, (3-1-0), 4 credits, Semester IV | Matches |
| MT254 X-ray Diffraction & Electron Microscopy | PC, (3-1-0), 4 credits, Semester IV | PC, (3-1-0), 4 credits, Semester IV | Matches |
| MT255 Instrumental Methods of Analysis | PC, **(3-0-1), 4 credits**, Semester IV | PC, **(3-1-0), 4 credits**, Semester IV | **Contact-hour split discrepancy; do not silently reconcile** |
| MT256 Measurements and Control | PC, (3-0-0), 3 credits, Semester IV | PC, (3-0-0), 3 credits, Semester IV | Matches |

The six-course credit total is 23. MT255's lecture/practical split differs between the institute's 2025 course-structure PDF and the departmental course page, although both list four credits. Admission-batch confirmation or a current department-issued course outline is needed to determine the applicable split.

## Preliminary topic-coverage flags

This is a conservative text-level cross-check of the authored lesson bundles against named topics in the departmental course pages. A missing term does **not** prove that the underlying concept is absent; a reviewer must inspect the teaching text and worked examples before classifying it as a true omission.

| Course | Official page topics not explicit in the lesson bundle text scan | Review action |
|---|---|---|
| MT251 | Stokes law; Bernoulli equation; compressible-flow/pump and vacuum-pump topics; finite-difference heat-conduction methods; Knudsen diffusion; staged mass-transfer operations; LMTD; Chvorinov rule | Confirm whether these are taught under equivalent wording or need explicit coverage |
| MT252 | Hume–Rothery rules; Fe–Fe3C diagram named explicitly | Verify explicit coverage and worked examples |
| MT253 | Role of halides in extraction | Verify explicit treatment alongside the carbon/reductant discussion |
| MT254 | Field-ion microscopy (FIM); scanning tunnelling microscopy (STM); stereographic projections | Verify whether these techniques are intentionally omitted or require coverage |
| MT255 | Temperature-modulated DSC | Verify coverage and distinguish it from conventional DSC |
| MT256 | LABVIEW/MATLAB applications; tolerance terminology | Text-level coverage now includes a base-MATLAB response script, a LabVIEW VI assignment, tolerance-versus-uncertainty teaching, a quantitative guard-band decision and a NIST/ASTM Type K high-temperature reference/tolerance comparison; local MATLAB execution, a real LabVIEW VI and cohort-specific instructor confirmation remain open |

The lesson bundles do cover the principal course identities and broad subject areas: momentum/heat/mass transport; binary and ternary phase equilibria; extraction routes and recovery; XRD and electron microscopy; thermal/surface/spectroscopic analysis; and measurement systems and feedback control. The flags above are review prompts, not a claim that every listed subtopic must occupy equal lesson time.

## Decisions required before release

1. Confirm the user's / target learner's admission batch and the corresponding approved NITK curriculum and course outlines.
2. Resolve the MT255 (3-0-1) versus (3-1-0) contact-hour split from the applicable batch document.
3. Have a Metallurgical Engineering reviewer classify each topic flag as covered, intentionally out of scope, or requiring a content addition.
4. Review worked examples and numerical keys for technical correctness, assumptions, units and interpretation.

This alignment audit did not itself edit lesson content. Separate Semester 4 remediation updates are recorded in the academic review and project tracker; source/bundle parity is checked by the Metallurgy regression workflow. The Semester 4 quality profiles remain draft/needs-review until the cohort decisions and independent academic review are complete.
