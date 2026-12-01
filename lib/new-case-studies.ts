import { caseStudyEntries, type CaseStudyEntry } from "@/lib/case-study-data"

export type NewCaseStudySection = {
  id: string
  eyebrow: string
  title: string
  paragraphs: string[]
  bullets?: string[]
  note?: string
  table?: {
    caption: string
    headers: string[]
    rows: string[][]
  }
}

type NewCaseStudyContent = {
  slug: string
  decision: string
  sections: NewCaseStudySection[]
  interaction?: "threshold" | "economics" | "csv"
  interactionLabel?: string
  interactionAfter?: number
  references: { label: string; href: string }[]
}

export type NewCaseStudy = CaseStudyEntry & NewCaseStudyContent & {
  relatedEntries: CaseStudyEntry[]
}

const content: NewCaseStudyContent[] = [
  {
    slug: "email-lookup-confidence",
    decision: "Treat identity lookup as a decision under uncertainty, not a request to always return the nearest profile. The product should match only when the evidence is strong enough for the downstream action, offer review when ambiguity matters, and abstain when it does not know.",
    interaction: "threshold",
    interactionLabel: "Synthetic threshold explorer",
    interactionAfter: 3,
    references: [
      { label: "Saleshandy Email Lookup project", href: "/work/saleshandy-email-lookup" },
      { label: "Email Lookup PRD", href: "/work/saleshandy-email-lookup/prd" },
      { label: "Email Lookup prototype", href: "https://emaillookup.vercel.app" },
    ],
    sections: [
      {
        id: "email-user-job",
        eyebrow: "01 / User and job",
        title: "Resolve an identity without pretending to verify an inbox",
        paragraphs: [
          "A sales team may have an email address but lack a usable person profile. The downstream job is to enrich an existing prospect record so a person can review, segment, or research it. This differs from deliverability verification: a plausible identity match does not show that an address currently accepts mail, and a deliverable address does not prove who owns it.",
          "The existing project description says the flow checks for an exact stored email before using name and company-domain clues, with n-gram matching for initials or partial names. It describes single and bulk lookup. The same source mentions a 918-million-profile index. That is a project claim about database size, not proof of match quality, freshness, or coverage.",
        ],
        note: "The project target of at least 97% matching accuracy is kept as a target. No evaluation dataset, denominator, ground truth, or measured result is provided here.",
      },
      {
        id: "email-failure-costs",
        eyebrow: "02 / Failure costs",
        title: "A confident wrong person can be worse than no result",
        paragraphs: [
          "A false identity can contaminate a lead list, send outreach to the wrong person, distort segmentation, or reduce confidence in future enrichment. Stale employer data creates a similar failure even when the name is right. Shared mailboxes, role addresses, personal domains, aliases, merged companies, and people with concurrent roles make the same string of characters support several plausible interpretations.",
          "The cost is asymmetric. An abstention leaves work for a user; a false match can silently travel into later tools. That does not mean every result should be withheld. It means the product needs a reviewable middle state and must make its evidence legible without displaying a confidence percentage that has not been calibrated.",
        ],
        bullets: ["Exact stored-email match with a current profile", "Name/domain inference with a unique candidate", "Ambiguous initials or partial names", "Shared or personal mailbox with weak employer evidence", "No supported candidate, invalid input, or stale employment evidence"],
      },
      {
        id: "email-policy",
        eyebrow: "03 / Product decision",
        title: "Return, review, or abstain according to evidence quality",
        paragraphs: [
          "A conservative policy separates candidate generation from accepting a match. Normalize an address without erasing meaningful characters; check an exact stored-email record; infer an organization only where the domain supports it; generate plausible candidates; score independent signals; and then choose a result state. Each returned record should explain the evidence category—such as exact email or name plus organization—rather than imply certainty it cannot support.",
          "Always returning the top candidate maximizes apparent coverage but transfers error risk to the user. A single high threshold reduces false matches but may frustrate users with sparse data. A review queue preserves ambiguous candidates at an operational cost. Asking for another identifier can improve confidence but creates extra friction. A useful product can combine these: accept strong evidence, route close calls to review, and abstain for weak or contradictory clues.",
        ],
        table: {
          caption: "Candidate result policy alternatives and their trade-offs",
          headers: ["Policy", "Benefit", "Cost or risk"],
          rows: [
            ["Always return top candidate", "Maximum apparent coverage", "Wrong identities can pass silently"],
            ["Conservative acceptance threshold", "Protects accepted-match precision", "More abstentions and lower coverage"],
            ["Review ambiguous candidates", "Keeps useful clues available to a person", "Adds review time and queue operations"],
            ["Request another identifier", "Can resolve common-name ambiguity", "Adds interaction friction and may not be available"],
          ],
        },
      },
      {
        id: "email-evaluation",
        eyebrow: "04 / Evaluation design",
        title: "Build ground truth before selecting a cutoff",
        paragraphs: [
          "Evaluation should use a consented and appropriately minimized dataset, or explicitly synthetic examples for interface testing. Define what counts as a correct identity, how current employment is judged, and how independent reviewers resolve ambiguous cases. Split training and evaluation by person and, where appropriate, by company so variants of the same identity do not leak across sets. Do not upload employer or customer records without authorization.",
          "Report precision among accepted matches, recall where ground truth is known, coverage among eligible inputs, false-match rate, abstention rate, latency percentiles, and cost per correct accepted match. Accuracy alone can hide an abstention-heavy system or a class imbalance. Break results out for exact emails, initials, partial names, common domains, shared mailboxes, and potentially stale employment.",
        ],
        bullets: ["Choose a threshold from measured error costs and review capacity—not an invented universal optimum.", "Track calibration and drift as domains, profile freshness, and input mix change.", "Keep resolution states explicit: matched, candidate for review, no match, invalid, processing, partial bulk success, and retryable failure."],
      },
      {
        id: "email-rollout",
        eyebrow: "05 / Rollout",
        title: "Expand only after false-match behavior is visible",
        paragraphs: [
          "A proposed sequence is offline evaluation, a reviewed pilot, limited traffic with monitoring, and expansion only if the error profile remains acceptable. The pilot should log assignment and result state while minimizing personal data in analytics. Monitor false matches, stale employer signals, domain drift, human correction, retry rate, and cost per accepted match. A bulk lookup should make partial success visible and avoid charging for unresolved records unless a clear product rule explains it.",
          "The current outcome documented here is an evaluation and interaction framework, not a benchmark. The project target can be reconsidered when the dataset, correctness rule, segment-level results, and operational review burden are available.",
        ],
        note: "What would change this decision? Evidence that a segment has reliable ground truth and an acceptable false-match rate at useful coverage, plus a clear recovery path for ambiguous results.",
      },
    ],
  },
  {
    slug: "sprintup-postmortem",
    decision: "The product account attributes the shutdown decision to increasing overlap with an incumbent's bundled capabilities. This retrospective does not treat that account as verified competitive causality; it asks whether SprintUp had a distinct value unit worth continuing, integrating, narrowing, or stopping.",
    references: [
      { label: "Original SprintUp PRD", href: "/case-studies/sprintup" },
      { label: "SprintUp project summary", href: "/work/sprintup" },
      { label: "Original product requirements document", href: "https://docs.google.com/document/d/1FiJ5XTT9VRfQ_OwUkULP6cbIpZL1zYyEOLrXMsoo36Q/edit?usp=sharing" },
    ],
    sections: [
      {
        id: "sprintup-thesis",
        eyebrow: "01 / Initial thesis",
        title: "Meeting commitments are easy to lose between conversation and board",
        paragraphs: [
          "SprintUp started from a recognizable workflow problem: people make commitments in meetings, then someone has to translate the conversation into structured tasks, owners, dates, and project-board updates. The original product definition stretched this into an autonomous project manager that would chase updates, set priorities, assign work, and coordinate execution. That broad vision bundled together several different trust and integration problems.",
          "The sharper wedge was narrower: capture or import a meeting, extract draft actions with source timestamps, let a person correct them, and create only the approved tasks in a tool the team already uses. This value unit is easier to inspect than an agent that silently manages a sprint.",
        ],
      },
      {
        id: "sprintup-scope",
        eyebrow: "02 / Scope and evidence",
        title: "Keep the product definition separate from what was proven",
        paragraphs: [
          "The original PRD is evidence of a product definition, not evidence that customers adopted or paid for it. The project materials include productivity, planning-speed, and update-reduction percentages, but the available record does not specify the sample, denominator, measurement period, or source artifacts needed to independently verify them. I do not present those figures as established outcomes.",
          "The scope described across materials should be labeled by stage—proposed, prototyped, piloted, or shipped—only where the underlying record supports that label. This page does not add customer names, dates, adoption milestones, revenue, or user quotations that are not in the project materials.",
        ],
        note: "The reported reason for stopping is attributed to the author's account: overlap with capabilities bundled by an incumbent. It is not a claim that an incumbent copied proprietary work or that the category failed.",
      },
      {
        id: "sprintup-competition",
        eyebrow: "03 / Competitive pressure",
        title: "Bundling changes the comparison, not automatically the user job",
        paragraphs: [
          "A feature comparison can identify overlap in meeting summaries, task creation, or project updates. It cannot establish technical equivalence, the timing of a competitor release, customer substitution, or why a team would stop using a standalone product. A useful comparison would be dated to the evidence and distinguish a similar feature from a workflow that performs the same job with comparable reliability and trust.",
          "The key strategic question was whether SprintUp reduced enough recurring effort, with enough quality or integration advantage, to justify another subscription and another permission surface. Transcription and model costs are only part of the economics; onboarding, review, support, integration maintenance, and user trust also count.",
        ],
      },
      {
        id: "sprintup-options",
        eyebrow: "04 / Alternatives considered",
        title: "Four paths had different evidence requirements",
        paragraphs: ["A retrospective should make the rejected alternatives explicit rather than turn a stop decision into a victory story. Each path would require different evidence and operating capacity."],
        table: {
          caption: "Strategic alternatives for SprintUp after competitive overlap increased",
          headers: ["Path", "Why it could work", "Evidence required"],
          rows: [
            ["Continue standalone", "Own an end-to-end meeting-to-work workflow", "Repeat paid use, trusted task quality, and manageable acquisition/support cost"],
            ["Integrate as a specialist", "Reduce setup and distribution friction inside existing tools", "Partner access, reliable permissions, and a durable integration advantage"],
            ["Focus on a niche", "Solve a high-cost workflow that broad PM products serve poorly", "A reachable buyer, repeat use, and willingness to pay for the specific outcome"],
            ["Stop", "Avoid continuing without differentiation or a viable value unit", "A clear stop rule and honest accounting of remaining uncertainty"],
          ],
        },
      },
      {
        id: "sprintup-decision",
        eyebrow: "05 / Stop decision and counterfactual",
        title: "What evidence might have changed the call?",
        paragraphs: [
          "The project account says the team stopped after core capabilities began to overlap with what an incumbent bundled. The retrospective treats that as the reported decision rationale, while recognizing other possible contributors: a broad scope, setup friction, review burden, uncertain buyer value, transcription cost, or insufficient distribution. No one explanation is asserted as fact without records.",
          "Evidence that could have justified continuing would include repeated paid use for a distinct workflow, a measurable quality advantage on representative meetings, lower onboarding friction, a sustainable review burden, or distribution unavailable through an incumbent. Conversely, if users treated the feature as an occasional convenience rather than a budget-worthy product, narrowing or stopping would be rational even if the prototype worked.",
        ],
        bullets: ["Test replacement and bundling risk before building broad autonomous workflows.", "Define the smallest paid value unit and the buyer early.", "Require human confirmation when extracted tasks can affect teammates or delivery commitments.", "Separate a useful feature from a sustainable standalone business."],
        note: "What would change this decision? Dated evidence of repeat paid use and a distinct quality or distribution advantage—not a larger feature list.",
      },
    ],
  },
  {
    slug: "agar-unit-economics",
    decision: "Test a short, complete personalized viewing experience before committing to long-form generation. Move toward a longer format only if narrative quality, completion, willingness to wait and pay, and contribution all hold together under measured retry and support costs.",
    interaction: "economics",
    interactionLabel: "Illustrative unit-economics calculator",
    interactionAfter: 2,
    references: [
      { label: "AGAR project page", href: "/work/agar" },
      { label: "AGAR project deck", href: "https://canva.link/rwk5uu8nrkfhuu1" },
    ],
    sections: [
      {
        id: "agar-audience",
        eyebrow: "01 / Audience and occasion",
        title: "Start with a viewer's occasion, not a generic creator market",
        paragraphs: [
          "AGAR is positioned as AI-native cinema and streaming: a viewer shapes a story and watches a personalized screen experience. That job differs from a creator who wants a video-editing tool. The first audience hypothesis should pick one occasion—such as a short personalized viewing session—rather than treating entertainment viewers and production creators as the same market.",
          "Novel generation is not automatically repeat value. A viewer may care more about coherent story, recognizable characters, tone control, and a satisfying ending than about seeing a model produce something surprising. The product must discover which controls matter and how much wait is tolerable before it promises a full film.",
        ],
      },
      {
        id: "agar-format",
        eyebrow: "02 / MVP choice",
        title: "Bound the format so quality and cost can be inspected",
        paragraphs: [
          "Three formats create different risk: a short complete scene can test the core experience with limited assets; a short episodic segment adds continuity across scenes; long-form ambitions multiply continuity, retries, assembly, and wait. The MVP should choose a duration and quality envelope explicitly, preview the creative brief, show generation status, and offer a clear cancellation or refund policy proposal.",
          "The pipeline is not a single model call. A brief becomes a story or scene plan, then generated shots and audio, continuity checks, assembly, and user acceptance. Failures at different stages have different recovery cost: a discarded shot may be retried; a broken character identity may require a broader regeneration; an unwatchable output may be rejected after substantial compute.",
        ],
        bullets: ["Narrative coherence and a satisfying short-form arc", "Character consistency and visual stability across shots", "Prompt adherence and intelligible audio where used", "Viewer watchability separated from creator approval", "Ownership, usage rights, safety, and content moderation reviewed before public distribution"],
      },
      {
        id: "agar-quality",
        eyebrow: "03 / Quality and operations",
        title: "A generation that completes is not necessarily an accepted output",
        paragraphs: [
          "Measure attempts, accepted outputs, rejected generations, retries, discarded shots, assembly effort, storage, support, payment fees, and refunds. Cost per accepted output should be computed from actual accepted and attempted totals once those records exist. A scenario calculator can show sensitivity, but it cannot make an untested quality level or willingness to pay true.",
          "Latency also needs a dependency model. Some work may happen in parallel, while story planning, continuity repair, and final assembly may be serial. Queueing and retries add user-visible wait even when compute itself is parallel. Report wall-clock time to a usable output and the tail of the distribution, not just summed model seconds.",
        ],
      },
      {
        id: "agar-economics",
        eyebrow: "04 / Illustrative economics",
        title: "Model the accepted output, not just the cheapest generation call",
        paragraphs: [
          "An editable model can expose which assumptions dominate contribution: shots per accepted experience, attempts per shot, cost per attempt, assembly/audio, other variable cost, price, payment fees, and refunds. Low, base, and high scenarios are sensitivity cases, not confidence intervals. The calculation should use a single retry representation so attempts are not counted twice.",
          "Demand validation must be separate from margin arithmetic. Concept interviews, observed prototype choices, paid or commitment evidence where authorized, and repeat viewing are proposed research—not completed results. A positive modeled contribution does not show that users will wait, finish, return, or pay.",
        ],
        note: "The calculator uses illustrative USD inputs and explicit fee/refund assumptions. No current provider prices or production costs are represented.",
      },
      {
        id: "agar-gates",
        eyebrow: "05 / Decision gates",
        title: "Keep long-form ambition behind quality and demand evidence",
        paragraphs: [
          "A constrained short experience is the first test because it can reveal whether users value story control and watchability before the product takes on long-form continuity and much larger retry exposure. The gate is not “can a model generate a clip?” It is whether an accepted experience meets the quality rubric, users tolerate the wait, a meaningful share completes it, and variable contribution remains plausible after failed attempts and refunds.",
          "If the first audience wants a tool to edit model output rather than a finished viewing experience, that is a different product decision. If viewers care about the story but reject the delay, orchestration or progressive previews may matter more than another model. If quality is inconsistent, expanding to longer output multiplies the failure surface.",
        ],
        bullets: ["Proposed next: test short-format concepts and observe completion and rejection reasons.", "Then: measure time-to-accepted-output, quality dimensions, and user wait tolerance.", "Only then: compare contribution scenarios with authorized willingness-to-pay evidence.", "Defer long-form production claims until continuity, cost, and quality hold across representative outputs."],
        note: "What would change this decision? Repeat viewing and credible payment or commitment evidence at a quality and wait level the system can deliver reliably.",
      },
    ],
  },
  {
    slug: "csv-import-activation",
    decision: "Optimize the import journey for a useful, trustworthy next action—not for upload completion. Preserve the current product contract that importing and matching are free, and make record ownership, exclusions, and partial failure understandable before users continue.",
    interaction: "csv",
    interactionLabel: "Synthetic CSV import example",
    interactionAfter: 1,
    references: [
      { label: "Saleshandy Import List project", href: "/work/saleshandy-import-list" },
      { label: "Import List PRD", href: "/work/saleshandy-import-list/prd" },
      { label: "Import List prototype", href: "https://csvelf.vercel.app" },
    ],
    sections: [
      {
        id: "csv-migration",
        eyebrow: "01 / Migration job",
        title: "A migrating team arrives with records it already owns",
        paragraphs: [
          "A CSV importer is often the first operational moment in a platform migration. The team brings a messy existing list, not an empty account. They need to know which columns map, which rows are usable, which profiles match Lead Finder, and whether the imported records will be charged for again. A file being accepted is not the same as reaching value.",
          "The current product-page contract says import and matching are free. The product should preserve that rule unless an authorized current PRD says otherwise. An earlier credit calculation should not silently reappear as policy. This case describes the import/matching flow and does not invent a price for downstream enrichment.",
        ],
        note: "The project record describes Upload → Map Fields → Review & Import. It does not establish that every proposed edge case or recovery artifact has shipped.",
      },
      {
        id: "csv-flow",
        eyebrow: "02 / Guided flow",
        title: "Make mapping reversible before writing records",
        paragraphs: [
          "Upload should explain the selected file and what happens next. Map Fields should distinguish required from optional columns according to the product contract, suggest mappings without silently accepting ambiguous headers, and prevent one source column from being assigned to conflicting destinations. A preview of representative rows makes the mapping concrete before import.",
          "Review & Import should reconcile counts and call out unresolved choices before the user confirms. Processing should preserve progress, explain whether work is still running, and offer an outcome summary. Do not invent supported file types, maximum sizes, encodings, or row limits unless the PRD specifies them.",
        ],
        bullets: ["Unmapped columns are different from rows that fail validation.", "A profile match is different from an email being available for outreach.", "A duplicate inside the file is different from a record already owned in Lead Finder.", "Suggestions should remain editable; the preview is a decision surface, not decoration."],
      },
      {
        id: "csv-counts",
        eyebrow: "03 / Count semantics",
        title: "Make every row count reconcile without double counting",
        paragraphs: [
          "A useful result distinguishes total data rows, valid rows, invalid rows, duplicate rows, matched profiles, unmatched valid rows, and records imported. These groups do not all form one additive total: a valid row can also match an existing profile. The interface should define overlap and show separate reconciliations rather than adding intersecting categories together.",
          "For every rejected or changed row, provide a reason that tells the user how to recover. If downloadable results are supported, they should be scoped to the import and avoid leaking unnecessary personal data. A retry should be safe and idempotent so a transient failure does not duplicate records or charge a user twice.",
        ],
      },
      {
        id: "csv-downstream",
        eyebrow: "04 / Ownership and downstream value",
        title: "A match should protect existing ownership and support a next action",
        paragraphs: [
          "Matched records should be recognizable as already owned and excluded from future Lead Finder purchases according to the product rule. Imported profiles may be reused in CRM or sequence workflows where the PRD supports those destinations. The UI must not imply that every resolved profile has an address safe to contact or that a record has been enrolled in a sequence without confirmation.",
          "The useful activation event is an eligible team completing a valid import and then reaching a defined downstream prospecting action within a stated evaluation window. Track the funnel from upload start through parse result, mapping completion, import completion, recovery, and first useful action. Do not send raw CSV values or PII to analytics.",
        ],
      },
      {
        id: "csv-validation",
        eyebrow: "05 / Validation and decision",
        title: "Test recovery with synthetic files before measuring activation",
        paragraphs: [
          "Usability work should use representative synthetic CSVs: clean headers, ambiguous names, missing required values, duplicates, invalid formats, mixed encodings if supported, and partial match results. Observe whether participants can map fields, predict what will be imported, recover from errors, and understand ownership protection. Directional tasks can expose confusion; they do not produce a population-level activation lift.",
          "If mapping is the main obstacle, improve preview and suggestions. If row errors dominate, invest in row-level recovery and safe retries. If users complete import but do not reach useful prospecting, examine downstream navigation and eligibility. Do not optimize upload completion when the core promise is an owned, usable list that can be worked without buying the same leads twice.",
        ],
        note: "What would change this decision? Evidence that a different point in the journey—not mapping, recovery, or ownership clarity—is the largest barrier to first useful action.",
      },
    ],
  },
  {
    slug: "interview-simulator-retention",
    decision: "Do not assume a retention problem or daily habit. First determine whether people with a near-term interview need can complete a useful voice session, understand the feedback, and choose another practice when it serves a specific skill gap.",
    references: [],
    sections: [
      {
        id: "simulator-jobs",
        eyebrow: "01 / User jobs",
        title: "Interview preparation has different rhythms and reasons to return",
        paragraphs: [
          "The project is a private conversational PM interview simulator with practice in product sense, AI use cases, metrics, and strategy. A person preparing for an interview next week may practice frequently; someone exploring roles may return occasionally; a confident candidate may need one targeted session. Low daily activity is not automatically churn when the underlying need is episodic.",
          "The investigation question is: after a first meaningful practice, what would make a return session worth the time? Segment by preparation intent, interview timing, skill focus, and chosen cadence rather than treating every user as part of one daily-active cohort.",
        ],
        note: "This public case study describes the concept and proposed learning plan only. It does not expose the private deployment URL, user data, or permissions, and it does not claim live usage.",
      },
      {
        id: "simulator-loop",
        eyebrow: "02 / Core loop",
        title: "Return value depends on the whole practice session",
        paragraphs: [
          "A meaningful session spans case selection, microphone and setup, the first interviewer turn, an answer, adaptive follow-ups, session completion, feedback review, and a possible next practice tied to a skill gap. A failure at setup or voice latency can prevent the core experience; generic feedback can make a completed session feel unhelpful; a frightening or inconsistent score can reduce trust.",
          "Potential explanations for low return include setup failure, voice delay, repetitive prompts, inaccurate evaluation, vague feedback, weak progress visibility, anxiety, or simply no immediate interview need. These are competing hypotheses, not findings. The first work is to observe a practice task and ask users to explain what they understood and would do next.",
        ],
      },
      {
        id: "simulator-events",
        eyebrow: "03 / Instrumentation",
        title: "Capture behavioral milestones without collecting raw speech by default",
        paragraphs: [
          "A minimal event taxonomy can describe the journey without storing transcripts or audio in analytics. Keep event properties focused on product state, selected skill, duration bands, and technical outcome. Apply consent, retention, access, and deletion rules before any research recording; the proposed event plan is not permission to collect sensitive content.",
        ],
        table: {
          caption: "Proposed privacy-conscious event milestones for a practice session",
          headers: ["Event", "What it helps diagnose", "Minimize"],
          rows: [
            ["session_started", "Entry into practice", "Case category and session ID"],
            ["audio_permission_outcome", "Setup success or denial", "Outcome only; no raw audio"],
            ["first_interviewer_turn", "Time to the first interaction", "Timestamp and technical status"],
            ["answer_turn_completed", "Conversation progression", "Turn count and duration band"],
            ["follow_up_delivered", "Adaptive loop health", "Follow-up count and latency band"],
            ["session_completed / feedback_viewed", "Completion and feedback reach", "Completion state; no transcript"],
            ["next_practice_selected / qualified_return", "Intent to continue and later return", "Skill category and event date"],
          ],
        },
      },
      {
        id: "simulator-retention-definition",
        eyebrow: "04 / Retention definition",
        title: "Define a mature cohort before comparing return behavior",
        paragraphs: [
          "Cohort users from a first completed meaningful practice, not merely an account creation or an abandoned microphone prompt. Define user identity, session boundary, time zone, what qualifies as a return, and how much observation time a cohort needs. D7 point retention—active on day seven—is different from a return at any time during days one through seven. Week-two return is a separate window.",
          "A cohort without a full observation window is immature. Do not compare it with a cohort that has had time to return. Report cohort size and eligibility, and segment by preparation intent and interview timing when the data supports it. Small samples are directional; they do not justify precise population claims.",
        ],
      },
      {
        id: "simulator-intervention",
        eyebrow: "05 / Research and intervention",
        title: "Choose one evidence-backed improvement before adding reminders",
        paragraphs: [
          "Proposed research combines consented interviews, task observation, and feedback-comprehension checks. Ask a participant to complete a practice, interpret the feedback, choose one improvement, and decide whether another session would help. Measure actionability and score consistency on comparable exercises rather than rewarding completion alone; a very easy session can complete without useful learning.",
          "With no evidence yet selecting a winner, compare competing interventions after the largest friction is understood: improve setup or voice latency, make feedback more specific, show skill progress, or suggest a focused next practice. Do not add streaks or aggressive reminders by default. A reminder should be optional and tied to the user's own preparation plan.",
        ],
        bullets: ["Guardrails: voice failures, latency, abandonment, inaccurate feedback, anxiety, privacy, accessibility, and a text fallback.", "Outcomes: useful repeat practice, feedback actionability, score consistency, and improvement on comparable exercises.", "Decision: improve the core session, change the expected cadence, or reject the premise that retention is the right goal."],
        note: "What would change this decision? Evidence that users with a near-term preparation need want another session but cannot reach or trust the current practice loop.",
      },
    ],
  },
]

export const newCaseStudySlugs = content.map((study) => study.slug)

export function getNewCaseStudy(slug: string): NewCaseStudy | undefined {
  const pageContent = content.find((study) => study.slug === slug)
  const entry = caseStudyEntries.find((study) => study.id === slug)
  if (!pageContent || !entry) return undefined

  const relatedEntries = (entry.relatedSlugs ?? [])
    .map((relatedSlug) => caseStudyEntries.find((candidate) => candidate.id === relatedSlug))
    .filter((candidate): candidate is CaseStudyEntry => Boolean(candidate))

  return { ...entry, ...pageContent, relatedEntries }
}
