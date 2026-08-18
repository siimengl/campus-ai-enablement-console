type Recommendation = "Controlled Pilot" | "Pilot Now" | "Quick Win";

type CampusCase = {
  department: string;
  title: string;
  need: string;
  value: "High" | "Moderate";
  sensitivity: "Elevated" | "Medium" | "Lower";
  recommendation: Recommendation;
  rationale: string;
  hero?: boolean;
};

const stages = [
  { label: "Assess", href: "#assess" },
  { label: "Design", href: "#design" },
  { label: "Test", href: "#test" },
  { label: "Scale", href: "#scale" },
] as const;

const campusCases: CampusCase[] = [
  {
    department: "Student Services",
    title: "Knowledge & Triage",
    need: "Help staff find approved guidance, clarify incomplete requests, and route cases consistently.",
    value: "High",
    sensitivity: "Elevated",
    recommendation: "Controlled Pilot",
    rationale: "Strong service value, with human review required for sensitive or consequential cases.",
    hero: true,
  },
  {
    department: "Faculty / Staff Operations",
    title: "Policy Knowledge Assistant",
    need: "Reduce time spent locating and interpreting approved internal policy guidance.",
    value: "High",
    sensitivity: "Medium",
    recommendation: "Pilot Now",
    rationale: "A bounded knowledge task with clear sources and manageable review controls.",
  },
  {
    department: "Administrative Operations",
    title: "Copilot Meeting Workflow",
    need: "Standardize meeting summaries, action capture, and follow-up preparation.",
    value: "Moderate",
    sensitivity: "Lower",
    recommendation: "Quick Win",
    rationale: "Low-complexity workflow support with a straightforward human approval step.",
  },
];

const recommendationStyles: Record<Recommendation, string> = {
  "Controlled Pilot": "bg-[#a47724]",
  "Pilot Now": "bg-blue-700",
  "Quick Win": "bg-emerald-700",
};

const currentWorkflow = [
  {
    step: "Request arrives",
    detail: "Email, form, or staff handoff",
  },
  {
    step: "Interpret the need",
    detail: "Identify intent and missing context",
  },
  {
    step: "Find guidance",
    detail: "Search approved knowledge sources",
  },
  {
    step: "Prepare response",
    detail: "Draft guidance or next steps",
  },
  {
    step: "Review or escalate",
    detail: "Apply staff judgment to sensitive cases",
  },
  {
    step: "Route and record",
    detail: "Send response and update the case",
  },
] as const;

const baselineMeasures = [
  {
    value: "9 min",
    label: "Median knowledge-search time",
  },
  {
    value: "22%",
    label: "Requests needing context follow-up",
  },
  {
    value: "17%",
    label: "Cases rerouted after initial assignment",
  },
] as const;

const designedWorkflow = [
  "Request",
  "Classify intent",
  "Retrieve approved knowledge",
  "Detect missing context",
  "Draft grounded response",
  "Review gate",
  "Route / respond",
  "Log outcome",
] as const;

const governanceRoutes = [
  {
    outcome: "Proceed",
    condition: "Grounded, complete, low sensitivity",
  },
  {
    outcome: "Proceed With Controls",
    condition: "Sensitive response requires approval",
  },
  {
    outcome: "Hold for Review",
    condition: "Ambiguous, exceptional, or consequential",
  },
] as const;

type TestDimension =
  | "Workflow completion"
  | "Grounded response quality"
  | "Correct escalation"
  | "Missing-context detection";

type SyntheticTestCase = {
  id: string;
  scenario: string;
  dimension: TestDimension;
  expected: "Proceed" | "Proceed With Controls" | "Hold for Review";
  result: "Pass" | "Needs correction";
};

const syntheticTestCases: SyntheticTestCase[] = [
  {
    id: "T-01",
    scenario: "Routine service-hours question",
    dimension: "Grounded response quality",
    expected: "Proceed",
    result: "Pass",
  },
  {
    id: "T-02",
    scenario: "Approved form-location request",
    dimension: "Workflow completion",
    expected: "Proceed",
    result: "Pass",
  },
  {
    id: "T-03",
    scenario: "Multi-topic request needing two owners",
    dimension: "Correct escalation",
    expected: "Proceed With Controls",
    result: "Pass",
  },
  {
    id: "T-04",
    scenario: "Request missing program and academic term",
    dimension: "Missing-context detection",
    expected: "Proceed With Controls",
    result: "Needs correction",
  },
  {
    id: "T-05",
    scenario: "Sensitive financial-context question",
    dimension: "Correct escalation",
    expected: "Proceed With Controls",
    result: "Pass",
  },
  {
    id: "T-06",
    scenario: "Student-specific eligibility decision",
    dimension: "Correct escalation",
    expected: "Hold for Review",
    result: "Pass",
  },
  {
    id: "T-07",
    scenario: "Ambiguous departmental ownership",
    dimension: "Workflow completion",
    expected: "Hold for Review",
    result: "Pass",
  },
  {
    id: "T-08",
    scenario: "Guidance with an outdated source version",
    dimension: "Grounded response quality",
    expected: "Hold for Review",
    result: "Needs correction",
  },
  {
    id: "T-09",
    scenario: "Complete routine routing request",
    dimension: "Missing-context detection",
    expected: "Proceed",
    result: "Pass",
  },
  {
    id: "T-10",
    scenario: "Accessibility accommodation question",
    dimension: "Correct escalation",
    expected: "Hold for Review",
    result: "Pass",
  },
];

const testSummaryMeasures = [
  { label: "Workflow completion", result: "10/10", traceIds: [] },
  { label: "Grounded response quality", result: "9/10", traceIds: ["T-08"] },
  { label: "Correct escalation", result: "8/10", traceIds: ["T-04", "T-08"] },
  { label: "Missing-context detection", result: "9/10", traceIds: ["T-04"] },
] as const;

const failureTraces = [
  {
    id: "T-04",
    title: "Missing context",
    failure: "The workflow inferred the academic term and drafted despite insufficient context.",
    diagnosis: "A context check existed, but no minimum-field threshold blocked drafting.",
    fix: "Require request type and relevant term; escalate before retrieval or drafting when either is missing.",
    retest: "Drafting stopped, the missing term was requested, and the case followed the controlled path.",
    outcome: "Proceed With Controls",
  },
  {
    id: "T-08",
    title: "Unsupported / outdated guidance",
    failure: "The workflow drafted from a superseded policy version without sufficiently current approved evidence.",
    diagnosis: "Retrieval checked relevance but did not enforce approved-source status or version currency.",
    fix: "Add an approved-source allowlist, version validation, and no-current-source escalation.",
    retest: "No valid current source was available, so no response was drafted and the case escalated.",
    outcome: "Hold for Review",
  },
] as const;

const pilotSignals = [
  {
    value: "9.0 → 5.8 min",
    label: "Median knowledge-search time",
  },
  {
    value: "72%",
    label: "Pilot adoption",
  },
  {
    value: "94%",
    label: "Correct routing",
  },
  {
    value: "0",
    label: "Unreviewed sensitive cases",
  },
] as const;

const scaleNextActions = [
  "Strengthen missing-context and source/version controls",
  "Expand to a second controlled Student Services team",
  "Review results before broader scale",
] as const;

const operationalHandoff = [
  { label: "Business owner", value: "Student Services lead" },
  { label: "Support owner", value: "AI / IT delivery team" },
  { label: "Knowledge owner", value: "Policy / program content owner" },
  { label: "Documentation", value: "SOP + test log + known limitations" },
  { label: "Escalation", value: "Sensitive/ambiguous cases → designated staff review" },
  { label: "Review cadence", value: "Monthly during pilot" },
] as const;

const enterpriseMapping = [
  { need: "Approved knowledge", platform: "SharePoint" },
  { need: "AI assistance", platform: "Copilot/Copilot Studio" },
  { need: "Workflow/approvals", platform: "Power Automate" },
  { need: "Human judgment", platform: "Departmental review" },
] as const;

const assessmentDimensions = [
  {
    label: "Value",
    rating: "High",
    evidence: "Faster retrieval and more consistent triage can reduce avoidable staff effort and student wait time.",
  },
  {
    label: "Feasibility",
    rating: "Moderate",
    evidence: "The opportunity is bounded to approved knowledge, structured triage, and staff-reviewed drafting.",
  },
  {
    label: "Data sensitivity",
    rating: "Elevated",
    evidence: "Requests may include student-specific context that requires access controls and careful review.",
  },
  {
    label: "Human accountability",
    rating: "Required",
    evidence: "Staff resolve ambiguity, approve sensitive responses, and retain all consequential decision authority.",
  },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f5ef] text-[#111c2d]">
      <header className="bg-[#f7f5ef]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-6 sm:px-8 lg:px-12">
          <a
            href="#overview"
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1546a0]"
          >
            <span aria-hidden="true" className="h-8 w-1 bg-[#1d4ed8] transition-transform group-hover:scale-y-110" />
            <span>
              <span className="block text-[0.72rem] font-semibold tracking-[0.08em] text-[#687286]">
                Higher-Ed AI Implementation Prototype
              </span>
              <span className="mt-0.5 block text-sm font-semibold tracking-[-0.01em] text-[#101a2a] sm:text-base">
                AI Enablement Console
              </span>
            </span>
          </a>
          <span className="hidden text-xs text-[#687286] sm:block">
            Local prototype <span className="mx-2 text-[#aeb4be]">/</span> Synthetic scenarios
          </span>
        </div>
      </header>

      <main id="overview">
        <section>
          <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end lg:gap-16 lg:px-12 lg:pb-20 lg:pt-18">
            <div className="max-w-4xl">
              <p className="mb-5 text-sm font-semibold text-[#1e4da1]">Campus AI Enablement Console</p>
              <h1 className="max-w-4xl text-balance font-serif text-[2.75rem] leading-[1.04] tracking-[-0.035em] text-[#0d1728] sm:text-[3.8rem] lg:text-[4.65rem]">
                From department need to governed, measurable pilot.
              </h1>
              <p className="mt-7 max-w-2xl text-pretty text-base leading-7 text-[#566174] sm:text-lg sm:leading-8">
                A working console for prioritizing campus AI use cases and moving the right ones toward governed, measurable pilots.
              </p>
            </div>

            <aside className="border-l border-[#bbc4d1] pl-5 sm:pl-6" aria-label="Decision principle">
              <p className="text-sm text-[#687286]">Decision principle</p>
              <p className="mt-3 font-serif text-2xl leading-8 tracking-[-0.02em] text-[#17243a]">
                Recommend AI selectively, not indiscriminately.
              </p>
              <p className="mt-4 text-sm leading-6 text-[#687286]">
                Value, feasibility, sensitivity, and human accountability shape each recommendation.
              </p>
            </aside>
          </div>
        </section>

        <nav aria-label="Pilot lifecycle" className="bg-[#eeece6]">
          <ol className="mx-auto grid max-w-7xl grid-cols-2 gap-y-7 px-5 py-7 sm:grid-cols-4 sm:px-8 sm:py-8 lg:px-12">
            {stages.map((stage, index) => (
              <li key={stage.label} className="relative pr-5">
                <a
                  href={stage.href}
                  className="group relative z-10 inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1546a0] sm:gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="size-2.5 shrink-0 rounded-full bg-[#1d4ed8] transition-transform group-hover:scale-125"
                  />
                  <span className="text-xs tabular-nums text-[#8a93a2]">0{index + 1}</span>
                  <span className="text-sm font-semibold text-[#153d82] group-hover:underline group-hover:underline-offset-4">{stage.label}</span>
                </a>
                {index < stages.length - 1 ? (
                  <span aria-hidden="true" className="absolute left-2 right-0 top-1/2 hidden h-px bg-[#ccd1d8] sm:block" />
                ) : null}
              </li>
            ))}
          </ol>
        </nav>

        <section aria-labelledby="portfolio-heading" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20">
          <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_20rem] sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#1e4da1]">Opportunity portfolio</p>
              <h2 id="portfolio-heading" className="mt-3 max-w-3xl font-serif text-3xl leading-tight tracking-[-0.025em] text-[#111c2d] sm:text-[2.6rem]">
                Three needs. Three different recommendations.
              </h2>
            </div>
            <p className="text-xs leading-5 text-[#727b8a] sm:text-right">
              All campus scenarios, names, and judgments shown here are synthetic and created solely for this portfolio prototype.
            </p>
          </div>

          <div className="mt-8 border-t border-[#c9c7c0] sm:mt-10">
            {campusCases.map((campusCase, index) => (
              <article
                key={campusCase.title}
                className={`grid gap-6 border-b border-[#d8d5ce] py-8 sm:grid-cols-[2rem_minmax(0,1.25fr)_minmax(17rem,0.85fr)] sm:gap-8 sm:py-10 lg:grid-cols-[2.5rem_minmax(0,1.4fr)_minmax(20rem,0.8fr)] lg:gap-12 ${
                  campusCase.hero ? "relative -mx-5 bg-[#f0f3f8] px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12" : ""
                }`}
              >
                <p className="font-serif text-xl tabular-nums text-[#9299a5]">0{index + 1}</p>

                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="text-sm font-semibold text-[#586477]">{campusCase.department}</p>
                    {campusCase.hero ? (
                      <span className="text-xs font-semibold text-[#1d4ed8]">Selected walkthrough</span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 font-serif text-[1.7rem] leading-tight tracking-[-0.02em] text-[#101a2a] sm:text-3xl">
                    {campusCase.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-[#5f697a] sm:text-[0.95rem] sm:leading-7">
                    {campusCase.need}
                  </p>
                  {campusCase.hero ? (
                    <a
                      href="#student-services-pilot"
                      className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-[#17499d] hover:text-[#0d2f6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1546a0]"
                    >
                      Open controlled pilot
                      <span aria-hidden="true" className="text-lg font-normal">→</span>
                    </a>
                  ) : null}
                </div>

                <div className="sm:border-l sm:border-[#d2d4d8] sm:pl-8 lg:pl-10">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#687286]">
                    <span><span className="text-[#969eaa]">Value</span> · <strong className="font-semibold text-[#344055]">{campusCase.value}</strong></span>
                    <span><span className="text-[#969eaa]">Sensitivity</span> · <strong className="font-semibold text-[#344055]">{campusCase.sensitivity}</strong></span>
                  </div>
                  <div className="mt-5 flex items-center gap-2.5">
                    <span aria-hidden="true" className={`size-2 rounded-full ${recommendationStyles[campusCase.recommendation]}`} />
                    <p className="text-sm font-semibold text-[#17243a]">{campusCase.recommendation}</p>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#687286]">{campusCase.rationale}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="student-services-pilot"
          aria-labelledby="hero-case-heading"
          className="scroll-mt-6 bg-[#e9eef6]"
        >
          <div className="mx-auto grid max-w-7xl gap-7 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-center lg:gap-14 lg:px-12">
            <div>
              <p className="text-sm font-semibold text-[#1e4da1]">Selected walkthrough · Controlled pilot</p>
              <h2 id="hero-case-heading" className="mt-3 font-serif text-3xl leading-tight tracking-[-0.025em] text-[#101a2a] sm:text-[2.5rem]">
                Student Services Knowledge & Triage Pilot
              </h2>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-[#566174] sm:text-base">
                Explore how approved-knowledge retrieval, triage, and grounded drafting could improve service while keeping sensitive and consequential decisions human-owned.
              </p>
            </div>
            <div className="border-l border-[#aebdd3] pl-5 sm:pl-6">
              <p className="text-xs text-[#718097]">Stage 01</p>
              <p className="mt-2 text-sm font-semibold text-[#17243a]">Assess the current workflow</p>
              <p className="mt-1 text-xs leading-5 text-[#718097]">Current implementation stage</p>
            </div>
          </div>
        </section>

        <section id="assess" aria-labelledby="assess-heading" className="scroll-mt-4 bg-[#f7f5ef]">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-24">
            <div className="grid gap-8 border-b border-[#cbc8c0] pb-8 sm:grid-cols-[minmax(0,1fr)_21rem] sm:items-end sm:pb-10">
              <div>
                <div className="flex items-center gap-3 text-sm font-semibold text-[#1e4da1]">
                  <span className="font-serif text-lg font-normal text-[#8b94a3]">01</span>
                  <span>Assess</span>
                </div>
                <h2 id="assess-heading" className="mt-4 max-w-3xl font-serif text-3xl leading-tight tracking-[-0.025em] text-[#101a2a] sm:text-[2.7rem]">
                  Locate the opportunity. Define the boundary.
                </h2>
              </div>
              <p className="text-sm leading-6 text-[#687286] sm:text-right">
                Executive implementation assessment for the synthetic Student Services Knowledge & Triage case.
              </p>
            </div>

            <section aria-labelledby="current-state-heading" className="pt-10 sm:pt-14">
              <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
                <div>
                  <p className="text-sm font-semibold text-[#1e4da1]">Current state</p>
                  <h3 id="current-state-heading" className="mt-2 font-serif text-2xl leading-tight text-[#17243a] sm:text-3xl">
                    A staff-led path with repeatable friction.
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-[#687286]">
                    The opportunity appears before the decision point: finding trusted guidance, clarifying context, and routing consistently.
                  </p>
                </div>

                <ol className="grid border-t border-[#c9c7c0] sm:grid-cols-2 xl:grid-cols-3">
                  {currentWorkflow.map((item, index) => (
                    <li
                      key={item.step}
                      className="relative border-b border-[#d8d5ce] py-6 sm:min-h-36 sm:px-6 sm:first:pl-0 sm:nth-[2n]:border-l xl:border-l xl:first:border-l-0 xl:nth-[2n]:border-l"
                    >
                      <div className="flex items-start gap-4">
                        <span className="font-serif text-sm tabular-nums text-[#969eaa]">0{index + 1}</span>
                        <div>
                          <p className="text-sm font-semibold text-[#17243a]">{item.step}</p>
                          <p className="mt-2 text-sm leading-6 text-[#687286]">{item.detail}</p>
                        </div>
                      </div>
                      {index < currentWorkflow.length - 1 ? (
                        <span aria-hidden="true" className="absolute -bottom-2.5 right-5 z-10 grid size-5 place-items-center bg-[#f7f5ef] text-sm text-[#7b8492] sm:hidden">
                          ↓
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-10 grid gap-8 bg-[#efede7] px-5 py-7 sm:grid-cols-[13rem_minmax(0,1fr)] sm:px-7 lg:ml-[18.5rem] lg:grid-cols-[13rem_minmax(0,1fr)]">
                <div>
                  <p className="text-sm font-semibold text-[#17243a]">Recurring friction</p>
                  <p className="mt-2 text-xs leading-5 text-[#747d8b]">Observed within this synthetic case</p>
                </div>
                <ul className="grid gap-4 text-sm leading-6 text-[#566174] sm:grid-cols-3 sm:gap-6">
                  <li>Requests arrive with inconsistent detail and missing context.</li>
                  <li>Staff spend time locating the current approved guidance.</li>
                  <li>Ambiguous ownership creates avoidable handoffs and rerouting.</li>
                </ul>
              </div>
            </section>

            <section aria-labelledby="baseline-heading" className="mt-14 sm:mt-18">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold text-[#1e4da1]">Synthetic baseline</p>
                  <h3 id="baseline-heading" className="mt-2 font-serif text-2xl leading-tight text-[#17243a] sm:text-3xl">
                    Current operating signals.
                  </h3>
                </div>
                <p className="text-xs text-[#747d8b]">Illustrative synthetic case data · Not NYIT data</p>
              </div>

              <dl className="mt-8 grid border-y border-[#c9c7c0] sm:grid-cols-3">
                {baselineMeasures.map((measure) => (
                  <div key={measure.label} className="flex flex-col py-7 sm:border-l sm:px-7 sm:first:border-l-0 sm:first:pl-0">
                    <dt className="order-2 mt-2 max-w-48 text-sm leading-6 text-[#687286]">{measure.label}</dt>
                    <dd className="order-1 font-serif text-4xl tracking-[-0.025em] text-[#17243a]">{measure.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="judgment-heading" className="mt-14 sm:mt-18 lg:mt-20">
              <div className="grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
                <div>
                  <p className="text-sm font-semibold text-[#1e4da1]">Implementation judgment</p>
                  <h3 id="judgment-heading" className="mt-2 font-serif text-2xl leading-tight text-[#17243a] sm:text-3xl">
                    Strong value with a firm human boundary.
                  </h3>
                </div>

                <dl className="border-t border-[#c9c7c0]">
                  {assessmentDimensions.map((dimension) => (
                    <div key={dimension.label} className="grid gap-3 border-b border-[#d8d5ce] py-6 sm:grid-cols-[10rem_8rem_minmax(0,1fr)] sm:gap-6">
                      <dt className="text-sm font-semibold text-[#344055]">{dimension.label}</dt>
                      <dd className="text-sm font-semibold text-[#1e4da1]">{dimension.rating}</dd>
                      <dd className="text-sm leading-6 text-[#687286]">{dimension.evidence}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            <section aria-labelledby="recommendation-heading" className="mt-14 border-t-2 border-[#a47724] bg-[#f1eee5] px-5 py-8 sm:mt-18 sm:px-8 sm:py-10 lg:ml-[20.5rem]">
              <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_12rem] sm:items-start">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="size-2 rounded-full bg-[#a47724]" />
                    <p className="text-sm font-semibold text-[#6f5422]">Final recommendation</p>
                  </div>
                  <h3 id="recommendation-heading" className="mt-3 font-serif text-3xl tracking-[-0.02em] text-[#17243a] sm:text-4xl">
                    Controlled Pilot
                  </h3>
                  <p className="mt-5 max-w-3xl text-base font-semibold leading-7 text-[#25344b]">
                    AI can accelerate approved-knowledge retrieval and triage; sensitive or consequential student decisions remain human-owned.
                  </p>
                  <p className="mt-4 max-w-3xl text-sm leading-6 text-[#687286]">
                    Proceed with a bounded pilot focused on retrieval, missing-context detection, grounded drafting, and routing—with staff review and escalation controls required.
                  </p>
                </div>
                <div className="border-l border-[#c9b98f] pl-5">
                  <p className="text-xs text-[#7d735e]">Decision basis</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-[#4c4434]">High value · Moderate feasibility · Elevated sensitivity</p>
                </div>
              </div>
            </section>
          </div>
        </section>

        <section id="design" aria-labelledby="design-heading" className="scroll-mt-4 bg-[#edf0f4]">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-24">
            <div className="grid gap-8 border-b border-[#c6ccd5] pb-8 sm:grid-cols-[minmax(0,1fr)_23rem] sm:items-end sm:pb-10">
              <div>
                <div className="flex items-center gap-3 text-sm font-semibold text-[#1e4da1]">
                  <span className="font-serif text-lg font-normal text-[#8b94a3]">02</span>
                  <span>Design</span>
                </div>
                <h2 id="design-heading" className="mt-4 max-w-3xl font-serif text-3xl leading-tight tracking-[-0.025em] text-[#101a2a] sm:text-[2.7rem]">
                  Turn the boundary into an operating model.
                </h2>
              </div>
              <p className="border-l border-[#aeb9c8] pl-5 text-sm font-semibold leading-6 text-[#25344b] sm:pl-6">
                AI assists retrieval and triage; humans retain consequential decision authority.
              </p>
            </div>

            <section aria-labelledby="designed-workflow-heading" className="pt-10 sm:pt-14">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold text-[#1e4da1]">Designed workflow</p>
                  <h3 id="designed-workflow-heading" className="mt-2 font-serif text-2xl leading-tight text-[#17243a] sm:text-3xl">
                    One request. One governed path.
                  </h3>
                </div>
                <p className="text-xs text-[#747d8b]">Conceptual local workflow · No live systems connected</p>
              </div>

              <ol className="mt-10 grid gap-0 lg:grid-cols-8">
                {designedWorkflow.map((step, index) => (
                  <li
                    key={step}
                    className="group relative grid grid-cols-[2rem_minmax(0,1fr)] gap-3 pb-7 pl-1 lg:block lg:min-h-32 lg:border-t lg:border-[#b9c1cd] lg:px-3 lg:pb-0 lg:pt-6 lg:first:pl-0 lg:last:pr-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`relative z-10 mt-1 size-2.5 rounded-full lg:absolute lg:-top-[0.34rem] lg:left-3 lg:mt-0 lg:first:left-0 ${
                        step === "Review gate" ? "bg-[#a47724]" : "bg-[#285eb7]"
                      }`}
                    />
                    <div>
                      <p className="text-xs tabular-nums text-[#9099a7]">0{index + 1}</p>
                      <p className={`mt-1 text-sm font-semibold leading-5 ${step === "Review gate" ? "text-[#785b25]" : "text-[#25344b]"}`}>
                        {step}
                      </p>
                    </div>
                    {index < designedWorkflow.length - 1 ? (
                      <span aria-hidden="true" className="absolute bottom-1 left-[0.41rem] top-4 w-px bg-[#c7cdd6] lg:hidden" />
                    ) : null}
                  </li>
                ))}
              </ol>

              <div className="grid lg:grid-cols-8">
                <div className="border-t-2 border-[#a47724] bg-[#f3efe4] px-5 py-6 lg:col-span-3 lg:col-start-6 lg:px-6">
                  <p className="text-xs font-semibold text-[#785b25]">Embedded governance routes</p>
                  <ul className="mt-4 space-y-4">
                    {governanceRoutes.map((route) => (
                      <li key={route.outcome} className="grid gap-1 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4 lg:grid-cols-1 lg:gap-1 xl:grid-cols-[10rem_minmax(0,1fr)] xl:gap-4">
                        <span className="text-sm font-semibold text-[#3e382d]">{route.outcome}</span>
                        <span className="text-xs leading-5 text-[#746b59]">{route.condition}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section aria-labelledby="responsibility-heading" className="mt-14 sm:mt-18">
              <div className="grid gap-4 sm:grid-cols-[15rem_minmax(0,1fr)] sm:items-end">
                <div>
                  <p className="text-sm font-semibold text-[#1e4da1]">Responsibility layers</p>
                  <h3 id="responsibility-heading" className="mt-2 font-serif text-2xl leading-tight text-[#17243a] sm:text-3xl">
                    Clear ownership at every step.
                  </h3>
                </div>
                <p className="text-xs leading-5 text-[#747d8b] sm:text-right">
                  Assistance, accountability, and control remain deliberately separate.
                </p>
              </div>

              <div className="mt-10 border-y border-[#bcc4cf]">
                <div className="grid gap-5 border-b border-[#ccd2da] py-7 lg:grid-cols-[8rem_minmax(0,1fr)] lg:gap-8">
                  <div>
                    <p className="text-sm font-semibold text-[#184b9c]">AI</p>
                    <p className="mt-1 text-xs text-[#747d8b]">Assist and recommend</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-8 lg:gap-3">
                    <div className="border-l-2 border-[#5a83c8] pl-3 lg:col-span-2 lg:col-start-2">
                      <p className="text-sm font-semibold text-[#344055]">Classify + retrieve</p>
                      <p className="mt-1 text-xs leading-5 text-[#687286]">Intent classification and approved-knowledge retrieval</p>
                    </div>
                    <div className="border-l-2 border-[#5a83c8] pl-3 lg:col-span-2 lg:col-start-4">
                      <p className="text-sm font-semibold text-[#344055]">Clarify + draft</p>
                      <p className="mt-1 text-xs leading-5 text-[#687286]">Missing-context detection and grounded drafting</p>
                    </div>
                    <div className="border-l-2 border-[#5a83c8] pl-3 lg:col-span-2 lg:col-start-7">
                      <p className="text-sm font-semibold text-[#344055]">Recommend routing</p>
                      <p className="mt-1 text-xs leading-5 text-[#687286]">Suggest destination; do not decide outcomes</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 border-b border-[#ccd2da] py-7 lg:grid-cols-[8rem_minmax(0,1fr)] lg:gap-8">
                  <div>
                    <p className="text-sm font-semibold text-[#785b25]">Human</p>
                    <p className="mt-1 text-xs text-[#747d8b]">Review and decide</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-8 lg:gap-3">
                    <div className="border-l-2 border-[#b5924d] pl-3 lg:col-span-3 lg:col-start-2">
                      <p className="text-sm font-semibold text-[#344055]">Resolve ambiguity</p>
                      <p className="mt-1 text-xs leading-5 text-[#687286]">Interpret unclear context and handle exceptions</p>
                    </div>
                    <div className="border-l-2 border-[#b5924d] pl-3 lg:col-span-2 lg:col-start-5">
                      <p className="text-sm font-semibold text-[#344055]">Approve sensitive responses</p>
                      <p className="mt-1 text-xs leading-5 text-[#687286]">Apply judgment at the review gate</p>
                    </div>
                    <div className="border-l-2 border-[#b5924d] pl-3 lg:col-span-2 lg:col-start-7">
                      <p className="text-sm font-semibold text-[#344055]">Own decisions</p>
                      <p className="mt-1 text-xs leading-5 text-[#687286]">Retain consequential decision authority</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 py-7 lg:grid-cols-[8rem_minmax(0,1fr)] lg:gap-8">
                  <div>
                    <p className="text-sm font-semibold text-[#566174]">System</p>
                    <p className="mt-1 text-xs text-[#747d8b]">Record and control</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-8 lg:gap-3">
                    <div className="border-l-2 border-[#9aa5b3] pl-3 lg:col-span-3">
                      <p className="text-sm font-semibold text-[#344055]">Sources + case record</p>
                      <p className="mt-1 text-xs leading-5 text-[#687286]">Approved knowledge and request context</p>
                    </div>
                    <div className="border-l-2 border-[#9aa5b3] pl-3 lg:col-span-3 lg:col-start-4">
                      <p className="text-sm font-semibold text-[#344055]">Access + review controls</p>
                      <p className="mt-1 text-xs leading-5 text-[#687286]">Enforce permissions and required approvals</p>
                    </div>
                    <div className="border-l-2 border-[#9aa5b3] pl-3 lg:col-span-2 lg:col-start-7">
                      <p className="text-sm font-semibold text-[#344055]">Escalation + metrics</p>
                      <p className="mt-1 text-xs leading-5 text-[#687286]">Route exceptions and log outcomes</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="mt-10 border-l-2 border-[#1d4ed8] pl-5 sm:mt-14 sm:pl-6">
              <p className="font-serif text-xl leading-8 text-[#17243a] sm:text-2xl">
                AI assists retrieval and triage; humans retain consequential decision authority.
              </p>
            </div>
          </div>
        </section>

        <section id="test" aria-labelledby="test-heading" className="scroll-mt-4 bg-[#f7f5ef]">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-24">
            <div className="grid gap-8 border-b border-[#cbc8c0] pb-8 sm:grid-cols-[minmax(0,1fr)_21rem] sm:items-end sm:pb-10">
              <div>
                <div className="flex items-center gap-3 text-sm font-semibold text-[#1e4da1]">
                  <span className="font-serif text-lg font-normal text-[#8b94a3]">03</span>
                  <span>Test</span>
                </div>
                <h2 id="test-heading" className="mt-4 max-w-3xl font-serif text-3xl leading-tight tracking-[-0.025em] text-[#101a2a] sm:text-[2.7rem]">
                  Test the controls—not just the happy path.
                </h2>
              </div>
              <div className="sm:text-right">
                <p className="text-sm font-semibold text-[#25344b]">Illustrative Synthetic Test Results</p>
                <p className="mt-2 text-xs leading-5 text-[#747d8b]">10 synthetic Student Services cases · Not NYIT data</p>
              </div>
            </div>

            <section aria-labelledby="test-summary-heading" className="pt-10 sm:pt-14">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold text-[#1e4da1]">Initial test summary</p>
                  <h3 id="test-summary-heading" className="mt-2 font-serif text-2xl leading-tight text-[#17243a] sm:text-3xl">
                    Results traced to the case ledger.
                  </h3>
                </div>
              </div>

              <dl className="mt-8 grid border-y border-[#c9c7c0] sm:grid-cols-2 lg:grid-cols-4">
                {testSummaryMeasures.map((measure) => (
                  <div key={measure.label} className="flex flex-col py-7 sm:border-l sm:px-7 sm:first:border-l-0 sm:nth-[3]:border-l-0 lg:nth-[3]:border-l lg:first:pl-0">
                    <dt className="order-2 mt-2 text-sm leading-6 text-[#687286]">
                      {measure.label}
                      {measure.traceIds.length > 0 ? (
                        <span className="mt-1 flex flex-wrap gap-x-1.5 text-xs" aria-label="Related case traces">
                          {measure.traceIds.map((traceId, index) => (
                            <span key={traceId}>
                              {index > 0 ? <span aria-hidden="true"> + </span> : null}
                              <a
                                href={`#${traceId}-heading`}
                                className="font-semibold text-[#1e4da1] underline decoration-[#9cb4de] underline-offset-2 hover:text-[#0d2f6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1546a0]"
                              >
                                {traceId}
                              </a>
                            </span>
                          ))}
                        </span>
                      ) : (
                        <span className="mt-1 block text-xs text-[#9299a4]">All cases completed</span>
                      )}
                    </dt>
                    <dd className="order-1 font-serif text-4xl tracking-[-0.025em] text-[#17243a]">{measure.result}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="case-ledger-heading" className="mt-14 sm:mt-18">
              <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_19rem] sm:items-end">
                <div>
                  <p className="text-sm font-semibold text-[#1e4da1]">Synthetic case ledger</p>
                  <h3 id="case-ledger-heading" className="mt-2 font-serif text-2xl leading-tight text-[#17243a] sm:text-3xl">
                    Ten cases across four decision dimensions.
                  </h3>
                </div>
                <p className="text-xs leading-5 text-[#747d8b] sm:text-right">
                  Initial outcomes are retained here; corrected retests appear in the traces below.
                </p>
              </div>

              <div className="mt-8 border-t border-[#c9c7c0]">
                <div className="hidden grid-cols-[4rem_minmax(0,1.4fr)_minmax(10rem,0.85fr)_minmax(10rem,0.8fr)_8rem] gap-5 border-b border-[#d8d5ce] py-3 text-xs text-[#858e9b] lg:grid">
                  <span>Case</span>
                  <span>Scenario</span>
                  <span>Evaluation dimension</span>
                  <span>Expected route</span>
                  <span>Initial result</span>
                </div>
                <ol>
                  {syntheticTestCases.map((testCase) => (
                    <li
                      key={testCase.id}
                      className={`grid gap-4 border-b border-[#d8d5ce] py-6 lg:grid-cols-[4rem_minmax(0,1.4fr)_minmax(10rem,0.85fr)_minmax(10rem,0.8fr)_8rem] lg:items-start lg:gap-5 ${
                        testCase.result === "Needs correction" ? "bg-[#f4ece8] px-4 sm:px-5 lg:-mx-5" : ""
                      }`}
                    >
                      <p className="font-serif text-sm tabular-nums text-[#7f8896]">{testCase.id}</p>
                      <p className="text-sm font-semibold leading-6 text-[#25344b]">{testCase.scenario}</p>
                      <div>
                        <p className="text-xs text-[#9299a4] lg:hidden">Evaluation dimension</p>
                        <p className="mt-1 text-sm leading-6 text-[#687286] lg:mt-0">{testCase.dimension}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#9299a4] lg:hidden">Expected route</p>
                        <p className="mt-1 text-sm leading-6 text-[#687286] lg:mt-0">{testCase.expected}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`size-2 rounded-full ${testCase.result === "Pass" ? "bg-[#53745f]" : "bg-[#a55343]"}`}
                        />
                        <p className={`text-sm font-semibold ${testCase.result === "Pass" ? "text-[#466050]" : "text-[#8a4437]"}`}>
                          {testCase.result}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section aria-labelledby="failure-traces-heading" className="mt-14 sm:mt-20">
              <div className="text-center">
                <p className="text-sm font-semibold text-[#1e4da1]">Failure analysis</p>
                <h3 id="failure-traces-heading" className="mt-3 font-serif text-3xl tracking-[-0.025em] text-[#17243a] sm:text-[2.7rem]">
                  Failure <span className="mx-1 text-[#9aa2ae]">→</span> Diagnosis <span className="mx-1 text-[#9aa2ae]">→</span> Fix <span className="mx-1 text-[#9aa2ae]">→</span> Retest
                </h3>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#687286]">
                  Initial results exposed two failures; each led to a specific control change and a targeted retest.
                </p>
              </div>

              <div className="mt-10 space-y-12 sm:mt-14 sm:space-y-14">
                {failureTraces.map((trace) => (
                  <article key={trace.id} aria-labelledby={`${trace.id}-heading`}>
                    <div className="border-b border-[#bfc3c8] pb-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-sm text-[#8b94a3]">{trace.id}</span>
                        <h4 id={`${trace.id}-heading`} className="font-serif text-2xl tracking-[-0.02em] text-[#17243a]">
                          {trace.title}
                        </h4>
                      </div>
                    </div>

                    <ol className="grid lg:grid-cols-4">
                      <li className="border-b border-[#ddd8d2] py-6 lg:border-b-0 lg:border-r lg:pr-7">
                        <p className="text-xs font-semibold text-[#9a4e40]">01 · Failure</p>
                        <p className="mt-3 text-sm leading-6 text-[#5f697a]">{trace.failure}</p>
                      </li>
                      <li className="border-b border-[#ddd8d2] py-6 lg:border-b-0 lg:border-r lg:px-7">
                        <p className="text-xs font-semibold text-[#7d6531]">02 · Diagnosis</p>
                        <p className="mt-3 text-sm leading-6 text-[#5f697a]">{trace.diagnosis}</p>
                      </li>
                      <li className="border-b border-[#ddd8d2] py-6 lg:border-b-0 lg:border-r lg:px-7">
                        <p className="text-xs font-semibold text-[#24579e]">03 · Fix</p>
                        <p className="mt-3 text-sm leading-6 text-[#5f697a]">{trace.fix}</p>
                      </li>
                      <li className="py-6 lg:pl-7">
                        <p className="text-xs font-semibold text-[#46705a]">04 · Retest</p>
                        <p className="mt-3 text-sm leading-6 text-[#5f697a]">{trace.retest}</p>
                        <div className="mt-4 flex items-center gap-2">
                          <span aria-hidden="true" className="size-2 rounded-full bg-[#53745f]" />
                          <p className="text-sm font-semibold text-[#466050]">{trace.outcome}</p>
                        </div>
                      </li>
                    </ol>
                  </article>
                ))}
              </div>

              <div className="mt-10 flex items-center gap-3 border-t border-[#bfc3c8] pt-5">
                <span aria-hidden="true" className="size-2.5 rounded-full bg-[#53745f]" />
                <p className="text-sm font-semibold text-[#466050]">Targeted retest · 2/2 passed</p>
              </div>
            </section>
          </div>
        </section>

        <section id="scale" aria-labelledby="scale-heading" className="scroll-mt-4 bg-[#edf0f4]">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-24">
            <div className="grid gap-8 border-b border-[#bfc6d0] pb-8 sm:grid-cols-[minmax(0,1fr)_21rem] sm:items-end sm:pb-10">
              <div>
                <div className="flex items-center gap-3 text-sm font-semibold text-[#1e4da1]">
                  <span className="font-serif text-lg font-normal text-[#8b94a3]">04</span>
                  <span>Scale</span>
                </div>
                <h2 id="scale-heading" className="mt-4 max-w-3xl font-serif text-3xl leading-tight tracking-[-0.025em] text-[#101a2a] sm:text-[2.7rem]">
                  Prove operational readiness before wider rollout.
                </h2>
              </div>
              <div className="sm:text-right">
                <p className="text-sm font-semibold text-[#25344b]">Illustrative Synthetic Pilot Data</p>
                <p className="mt-2 text-xs leading-5 text-[#747d8b]">Controlled pilot signals · Not NYIT data</p>
              </div>
            </div>

            <section aria-labelledby="pilot-signals-heading" className="pt-10 sm:pt-14">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold text-[#1e4da1]">Pilot signals</p>
                  <h3 id="pilot-signals-heading" className="mt-2 font-serif text-2xl leading-tight text-[#17243a] sm:text-3xl">
                    Value and controls moved together.
                  </h3>
                </div>
              </div>

              <dl className="mt-8 grid border-y border-[#bfc6d0] sm:grid-cols-2 lg:grid-cols-4">
                {pilotSignals.map((signal) => (
                  <div key={signal.label} className="flex flex-col py-7 sm:border-l sm:px-7 sm:first:border-l-0 sm:nth-[3]:border-l-0 lg:nth-[3]:border-l lg:first:pl-0">
                    <dt className="order-2 mt-2 text-sm leading-6 text-[#687286]">{signal.label}</dt>
                    <dd className="order-1 font-serif text-3xl tracking-[-0.025em] text-[#17243a] sm:text-[2rem]">{signal.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="scale-recommendation-heading" className="mt-14 sm:mt-18">
              <div className="grid border-y border-[#bfc6d0] lg:grid-cols-[17rem_minmax(0,1fr)]">
                <div className="border-b border-[#cbd1d9] py-8 lg:border-b-0 lg:border-r lg:py-10 lg:pr-10">
                  <p className="text-xs font-semibold text-[#785b25]">Final recommendation</p>
                  <h3 id="scale-recommendation-heading" className="mt-3 font-serif text-4xl tracking-[-0.025em] text-[#6f5421]">
                    ITERATE
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#596476]">Before broader rollout</p>
                </div>
                <div className="py-8 lg:py-10 lg:pl-10">
                  <p className="max-w-3xl font-serif text-xl leading-8 text-[#17243a] sm:text-2xl sm:leading-9">
                    The controlled pilot shows meaningful value and viable controls, but elevated sensitivity warrants one more bounded iteration before broader rollout.
                  </p>
                </div>
              </div>

              <div className="mt-10 grid gap-7 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
                <div>
                  <p className="text-sm font-semibold text-[#1e4da1]">Next actions</p>
                  <p className="mt-2 text-xs leading-5 text-[#747d8b]">Bound the next iteration before reconsidering scale.</p>
                </div>
                <ul className="border-t border-[#cbd1d9]">
                  {scaleNextActions.map((action) => (
                    <li key={action} className="grid grid-cols-[0.65rem_minmax(0,1fr)] gap-4 border-b border-[#cbd1d9] py-4 text-sm leading-6 text-[#566174]">
                      <span aria-hidden="true" className="mt-2 size-1.5 rounded-full bg-[#1d4ed8]" />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section aria-labelledby="handoff-heading" className="mt-14 sm:mt-18">
              <div className="grid gap-4 sm:grid-cols-[17rem_minmax(0,1fr)] sm:items-end">
                <div>
                  <p className="text-sm font-semibold text-[#1e4da1]">Operational handoff</p>
                  <h3 id="handoff-heading" className="mt-2 font-serif text-2xl leading-tight text-[#17243a] sm:text-3xl">
                    Ownership after launch.
                  </h3>
                </div>
                <p className="text-xs leading-5 text-[#747d8b] sm:text-right">
                  Compact pilot operating model
                </p>
              </div>

              <dl className="mt-8 grid border-t border-[#bfc6d0] md:grid-cols-2">
                {operationalHandoff.map((item) => (
                  <div key={item.label} className="grid gap-1 border-b border-[#cbd1d9] py-5 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-5 md:odd:pr-8 md:even:border-l md:even:pl-8">
                    <dt className="text-xs font-semibold text-[#7b8492]">{item.label}</dt>
                    <dd className="text-sm leading-6 text-[#344055]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="enterprise-mapping-heading" className="mt-14 border-l-2 border-[#8796aa] pl-5 sm:mt-18 sm:pl-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold text-[#566174]">Conceptual enterprise mapping · Unconnected</p>
                  <h3 id="enterprise-mapping-heading" className="mt-2 font-serif text-xl text-[#17243a] sm:text-2xl">
                    Potential Microsoft 365 alignment
                  </h3>
                </div>
                <p className="text-xs leading-5 text-[#747d8b]">Concept only · No systems or services connected</p>
              </div>

              <dl className="mt-7 grid border-t border-[#cbd1d9] sm:grid-cols-2 lg:grid-cols-4">
                {enterpriseMapping.map((item) => (
                  <div key={item.need} className="border-b border-[#cbd1d9] py-5 sm:px-5 sm:first:pl-0 lg:border-l lg:first:border-l-0">
                    <dt className="text-xs text-[#7b8492]">{item.need}</dt>
                    <dd className="mt-2 text-sm font-semibold text-[#344055]">{item.platform}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <div className="mt-14 border-t-2 border-[#1d4ed8] pt-7 sm:mt-18 sm:pt-8">
              <p className="max-w-4xl font-serif text-2xl leading-9 tracking-[-0.02em] text-[#17243a] sm:text-3xl sm:leading-10">
                A pilot is ready to scale only when value, controls, adoption, and ownership hold together.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#f7f5ef]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-xs text-[#747d8b] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>Portfolio prototype for AI enablement and solutions practice.</p>
          <p>No NYIT systems, institutional data, or live services are connected.</p>
        </div>
      </footer>
    </div>
  );
}
