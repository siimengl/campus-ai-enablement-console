# Implementation Plan

## Phase 1 — Foundation / Overview

**Purpose**
Establish the visual language and make the product thesis, selective AI judgment, and hero-case entry understandable within 10 seconds.

**Major UI/component changes**
Replace the starter page with a restrained application shell, compact stage navigation, three-case comparison, synthetic-data disclosure, and a clear entry into the Student Services hero case.

**Local data needed**
Three case summaries with department, need, value, sensitivity/risk, recommendation, rationale, and hero-case status.

**Acceptance criteria**

- The overview communicates **ASSESS → DESIGN → TEST → SCALE** without explanatory paragraphs.
- All three cases and their deliberately different recommendations are visible and easy to compare.
- The hero case and synthetic nature of the content are unambiguous.
- No integration or extra dependency is introduced.

## Phase 2 — Assess

**Purpose**
Demonstrate structured discovery and judgment that turns the Student Services need into a controlled-pilot recommendation.

**Major UI/component changes**
Add the current-state workflow, concise friction and baseline evidence, a value/feasibility/sensitivity assessment, human-ownership boundary, and recommendation summary.

**Local data needed**
Current workflow steps, friction points, synthetic baseline measures, assessment ratings with rationale, prohibited decision boundary, and controlled-pilot recommendation.

**Acceptance criteria**

- The relationship between need, evidence, risk, and recommendation is traceable.
- The interface states that consequential student-specific decisions remain human-owned.
- The assessment is scannable and avoids ornamental scoring or charts.

## Phase 3 — Design

**Purpose**
Show a feasible end-to-end operating model with clear AI, human, and system responsibilities and governance at the point of use.

**Major UI/component changes**
Add one integrated workflow visualization, responsibility cues, exception/escalation paths, and the embedded **Proceed / Proceed With Controls / Hold for Review** gate.

**Local data needed**
Workflow steps, owner type, inputs/outputs, control conditions, escalation triggers, and governance-gate outcomes.

**Acceptance criteria**

- Every workflow step has a clear AI, human, or system owner.
- Sensitive review, ambiguity, exceptions, and consequential decisions route to humans.
- The governance gate is understandable in context without a separate policy page.
- The design does not imply a live backend or Microsoft integration.

## Phase 4 — Test

**Purpose**
Prove that the pilot is tested critically and improved through observable failure analysis.

**Major UI/component changes**
Add a compact synthetic test-case view, focused quality measures, at least two expandable failure narratives, and a **Failure → Diagnosis → Fix → Retest** comparison.

**Local data needed**
Synthetic prompts/cases, expected outcomes, initial results, measure values, failure evidence, diagnosis, applied fix, and retest result.

**Acceptance criteria**

- At least two meaningful initial failures remain visible.
- Each failure has a specific diagnosis, fix, and changed retest result.
- Measures cover only workflow completion, grounding, escalation, context detection, or output reliability as relevant.
- Results are explicitly synthetic and are not uniformly perfect.

## Phase 5 — Scale

**Purpose**
Turn pilot evidence into a defensible decision and a supportable operational handoff.

**Major UI/component changes**
Add a concise metric summary, prominent synthetic-data label, one **SCALE / ITERATE / STOP** decision with rationale, and a compact ownership and operations handoff.

**Local data needed**
Illustrative time per request, adoption, routing quality, unreviewed sensitive-case count, decision rationale, owners, limitations, documentation, escalation path, and review cadence.

**Acceptance criteria**

- Metrics are limited to information that affects the decision.
- **Illustrative Synthetic Pilot Data** is clearly displayed.
- Exactly one scale recommendation is presented with evidence-based rationale.
- Business, support, and knowledge ownership plus operating limitations are explicit.

## Phase 6 — Final Polish

**Purpose**
Make the prototype credible, accessible, responsive, and reliable for a short hiring-manager walkthrough.

**Major UI/component changes**
Add a small conceptual enterprise-mapping note, refine responsive layouts and interaction states, tighten content hierarchy, and remove any element that does not improve comprehension.

**Local data needed**
Conceptual Microsoft mappings and final disclosure/copy labels; no new operational dataset.

**Acceptance criteria**

- The complete story can be demonstrated in 2–3 minutes.
- Mobile and desktop layouts preserve reading order and decision clarity.
- Keyboard navigation, focus visibility, semantics, and contrast are sound.
- Microsoft mapping is clearly conceptual and no live connection is implied.
- Lint, TypeScript checks, and the production build succeed.
