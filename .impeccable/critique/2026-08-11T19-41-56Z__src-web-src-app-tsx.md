---
target: src\web\src\App.tsx
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
timestamp: 2026-08-11T19-41-56Z
slug: src-web-src-app-tsx
---
Method: dual-agent (A: critique-design-a · B: critique-evidence-b)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Loading, retry, stale-data, and sync states exist, but freshness is fragmented and notices are not announced as live status. |
| 2 | Match System / Real World | 3 | Azure terminology is accurate, but PTU, TPM, P99, PAYGO, Data Zone, and spillover are left unexplained. |
| 3 | User Control and Freedom | 2 | Filters and navigation are clear; PTU overrides lack reset or undo, and recommendations can remain visible after inputs change. |
| 4 | Consistency and Standards | 3 | The visual system is consistent, but custom tab controls omit expected tab semantics and most actions have equal emphasis. |
| 5 | Error Prevention | 2 | Numeric constraints help, but high-impact sync and backfill operations lack scope preview or confirmation. |
| 6 | Recognition Rather Than Recall | 3 | Labels and selected navigation are visible; users must mentally connect baselines, overrides, outputs, and related resources across pages. |
| 7 | Flexibility and Efficiency | 1 | No sorting, saved views, shortcuts, drill-downs, or cross-page workflows support expert operators. |
| 8 | Aesthetic and Minimalist Design | 3 | The interface is calm and coherent, but repeated cards and six equal navigation tiles create uniform visual weight. |
| 9 | Error Recovery | 2 | Retry and stale-payload preservation are good; raw backend messages can appear without task-specific recovery guidance. |
| 10 | Help and Documentation | 1 | Helper text is isolated; assumptions, terminology, and task-focused help are absent where decisions become consequential. |
| **Total** | | **23/40** | **Acceptable; significant improvement needed** |

## Design Specificity Verdict

**LLM assessment:** Coherent but category-interchangeable. The dark tonal stack, restrained teal signal, tabular numerals, and operational states faithfully implement the documented Operations Console. The composition remains a conventional dark admin dashboard: six equal navigation cards followed by repeated summary cards, panels, and tables. Foundry-specific character lives mostly in terminology rather than in the interaction model, information architecture, or visualizations.

The strongest opportunity is to organize the experience around the operator's real loop: **freshness → anomaly → resource → capacity decision → corrective action**.

**Deterministic scan:** The bundled detector completed successfully against `src/web` with exit code 0 and returned zero findings. It found no rule violations or file-level anti-patterns. This supports the implementation's consistency, but it does not contradict the structural and workflow issues found by the design review.

**Visual overlays:** No reliable user-visible overlay is available. Browser automation could not launch because Chrome was unavailable at the configured path. A direct request to the Aspire-reported URL returned a different Vite application, so the intended Foundry Billing interface was not treated as visually verified.

## Overall Impression

Foundry Billing looks credible, stable, and operationally serious. It already has better state handling than many internal dashboards. Its largest weakness is not polish; it is that the interface exposes the repository's six routes rather than shaping the operator's end-to-end investigation and decision workflow.

## What's Working

1. **Strong system fidelity.** The implementation consistently applies the documented tonal stack, rounded-surface and pill silhouettes, focus treatment, and tabular numerals.
2. **Resilient states.** Loading, error, retry, empty, stale-payload, disabled, and polling behaviors are represented rather than ignored.
3. **Operational transparency.** Sync exposes run state, duration, history, and ingestion statistics instead of presenting a false binary success state.

## Priority Issues

### [P1] Navigation reflects routes, not operator workflows

- **Why it matters:** Six equal navigation cards create a greater-than-four-option decision, consume substantial vertical space, and force operators to reconstruct the relationship between inventory, usage, capacity, and sync.
- **Fix:** Group the experience into four task domains: **Overview**, **Inventory**, **Usage & Capacity**, and **Operations**. Use compact persistent navigation and reveal secondary destinations contextually.
- **Suggested command:** `/impeccable distill`

### [P1] PTU decisions lack confidence infrastructure

- **Why it matters:** A financial recommendation emerges from defaults and repeated numeric inputs without enough provenance, assumptions, or recovery controls. Operators cannot confidently audit or undo their changes.
- **Fix:** Give every input an explicit model/field label, show inherited defaults and data provenance inline, add reset-per-row and reset-all actions, invalidate stale recommendations after edits, and present assumptions before calculation. Label the output as an estimate.
- **Suggested command:** `/impeccable harden`

### [P1] Authentication does not earn the requested trust

- **Why it matters:** The entry screen asks for Microsoft sign-in without explaining the product value, organization-account boundary, session model, or what the user will see next.
- **Fix:** Add one concise capability statement, organization-account reassurance, a factual session/privacy note grounded in the BFF model, and a restrained preview of the authenticated workflow.
- **Suggested command:** `/impeccable onboard`

### [P2] Data-heavy pages are inspect-only

- **Why it matters:** Operators cannot sort, search, preserve filters, drill from anomalies to resources, or move context into capacity planning. Expert users repeat manual scanning and memory work.
- **Fix:** Add sortable columns, search where lists are long, persisted filter state, linked resource names, and contextual transitions from usage to inventory or PTU planning. Keep the default view simple.
- **Suggested command:** `/impeccable shape`

### [P2] Accessibility semantics trail the visual states

- **Why it matters:** PTU row inputs need distinct accessible names, sync notices need live-region semantics, and segmented controls need complete tab or button-group semantics. Visual clarity alone does not expose state to assistive technology.
- **Fix:** Associate labels with every repeated field, announce asynchronous status changes, and implement the selected-state semantics appropriate to each control.
- **Suggested command:** `/impeccable audit`

## Persona Red Flags

**Alex (Power User):** To identify expensive deployments and size capacity, Alex must move among Analytics, Projects, and PTU Calc while retaining context manually. Fixed-order tables, absent drill-downs, and no saved views make the primary investigation slower with experience rather than faster.

**Sam (Accessibility-dependent):** Repeated PTU inputs lack distinct programmatic labels, sync notices are not live regions, and segmented controls do not expose their selected state with complete semantics. Sam receives less state information than the visual design communicates.

**Jordan (First-timer):** The sign-in screen gives no orientation. After entry, terms such as P99 TPM, PTU, deployment burn, and spillover assume expertise, while advanced overrides appear before the interface explains when they are necessary.

## Minor Observations

- "Billing monitor" undersells inventory, agent, planning, and sync capabilities.
- The sign-in kicker and heading repeat "Foundry Billing."
- On compact screens, every navigation tile stacks before the current page content.
- Chart colors introduce purple, amber, blue, and pink beyond the documented narrow palette; these need explicit semantic roles if retained.
- The source document title remains the generic `web`.

## Questions to Consider

- What if the dashboard began with **"Is my data current, and what needs attention?"** rather than total tokens?
- Why should inventory, usage, capacity, and sync feel like six separate products when the operator's investigation crosses all of them?
- Would an operator trust a monthly capacity recommendation if its pricing and utilization assumptions were invisible?
- What should become the single memorable instrument that only Foundry Billing could own?
