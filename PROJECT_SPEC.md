# Campus AI Enablement Console

**From Department Need to Governed, Measurable Pilot**

## Product thesis

This portfolio prototype demonstrates how an AI Enablement & Solutions Specialist identifies an appropriate use case, designs a practical human–AI workflow, embeds responsible review, tests and improves failures, and makes an evidence-based scale decision. It is not a chatbot or a generic AI dashboard.

The primary journey is **ASSESS → DESIGN → TEST → SCALE** and should be understandable in a 2–3 minute recruiter walkthrough.

## Overview

The opening view presents three synthetic campus requests whose different recommendations demonstrate selective judgment:

| Request | Profile | Recommendation |
| --- | --- | --- |
| Student Services — Knowledge & Triage | High value / higher sensitivity | **Controlled Pilot** |
| Faculty/Staff Operations — Policy Knowledge Assistant | High value / medium risk | **Pilot Now** |
| Administrative Operations — Copilot Meeting Workflow | Moderate value / lower risk | **Quick Win** |

## Hero case

The end-to-end walkthrough follows the **Student Services Knowledge & Triage Pilot**.

AI may accelerate approved-knowledge retrieval, triage, missing-context detection, grounded drafting, and routing. It must not make consequential student-specific decisions.

## ASSESS

Show the current workflow, friction, synthetic baseline, value, feasibility, sensitivity, and recommendation.

Core judgment: **AI can accelerate retrieval and triage; sensitive or consequential decisions remain human-owned.**

## DESIGN

Present one integrated workflow with explicit responsibilities:

- **AI:** retrieve approved knowledge, classify intent, detect missing context, draft a grounded response, and recommend routing.
- **Human:** approve sensitive responses, resolve ambiguity, handle exceptions, and own consequential decisions.
- **System:** provide the approved knowledge source, case record, review/access controls, escalation path, and metrics logging.

Embed a compact governance gate in the workflow: **Proceed / Proceed With Controls / Hold for Review**. Governance should be visible at the decision point rather than separated into a long policy page.

## TEST

Use synthetic test cases and measure only decision-relevant dimensions: workflow completion, grounding, correct escalation, missing-context detection, and structured-output reliability.

Results must not be uniformly perfect. Expose at least two meaningful failures and demonstrate **Failure → Diagnosis → Fix → Retest**.

## SCALE

Show a small set of decision metrics: time per request, adoption, routing quality, and unreviewed sensitive cases. Label results **Illustrative Synthetic Pilot Data**.

End with one explicit recommendation—**SCALE**, **ITERATE**, or **STOP**—supported by a concise rationale and operational handoff covering business owner, support owner, knowledge owner, documentation, limitations, escalation, and review cadence.

## Enterprise mapping

Keep the working prototype local. A compact conceptual note may map a future Microsoft environment as follows:

- approved knowledge → SharePoint;
- AI assistance → Copilot or Copilot Studio;
- workflow and approvals → Power Automate;
- human review → the existing departmental process.

This mapping is conceptual only; the prototype has no live integrations.

## Data integrity

All campus cases, names, metrics, and test results are synthetic. The experience must not imply access to NYIT systems or data, institutional approval, or use of real student data.
