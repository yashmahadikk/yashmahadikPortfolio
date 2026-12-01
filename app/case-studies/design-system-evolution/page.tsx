import { Source, StrategyEssay } from "@/components/strategy-essay"

const title = "Design systems as an internal product: adoption, governance, and trust"
export const metadata = {
  title: `${title} | Yash Mahadik`,
  description: "A research-led case for piloting form-error recovery across two product teams, grounded in WCAG and the GOV.UK Design System’s implementation and contribution criteria.",
}

export default function DesignSystemEvolutionPage() {
  return <StrategyEssay
    title={title}
    topic="Design systems / Platform strategy"
    lead="Two teams can use the same text field and give people very different experiences when a form fails. Before funding another component, I’d fund a pilot: can both teams help someone find an error, fix it, and finish without starting over?"
    scope="Independent analysis of public standards and design-system documentation. The teams, forms, and pilot below are illustrative; no internal audit, user sessions, or adoption results are claimed."
    facts={[["Decision", "Pilot a recovery pattern before expanding the library."], ["Research basis", "WCAG 2.2 and GOV.UK guidance"], ["First consumers", "A settings team and a billing team"]]}
    chapters={[
      { id: "context", label: "The product decision", title: "One field, two ways to get stuck", body: <>
        <p>Consider a settings form with one email address and a billing form with a dozen fields. On the first, someone submits an invalid address and stays beside the field they need to edit. On the second, the same red outline can appear a screen away from the submit button. Both teams can truthfully report using the approved field. Only one person can easily see what went wrong.</p>
        <p>That makes the unit of research a <strong>failed submission</strong>, not a component instance. For the person filling out the form, the job is to finish it. For the engineer adopting the library, the job is to make that possible without inventing focus behavior and error handling for every release.</p>
      </> },
      { id: "diagnosis", label: "Evidence from public sources", title: "What is required, and what is a design choice?", body: <>
        <p><Source href="https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html">WCAG 2.2, Understanding 3.3.1</Source> draws a useful boundary: when an input error is automatically detected, identify the item and describe the error in text. An outline alone is insufficient. This criterion does not prescribe a summary at the top of the page.</p>
        <p>The <Source href="https://design-system.service.gov.uk/components/error-summary/">GOV.UK error summary</Source> makes a more specific choice. Its guidance calls for a summary even for one error, moves keyboard focus to it, and links each message to its field. The summary and inline text must match. The link gives someone at the top of a long form a direct route to the correction.</p>
        <p>Those sources answer different questions. WCAG gives me an outcome I cannot trade away. GOV.UK gives me a concrete implementation to test. Neither tells me whether moving focus to a summary helps on a single-field settings screen. I would test that difference rather than turn a precedent into a policy.</p>
      </> },
      { id: "north-star", label: "The proposed audit", title: "Trace the last override back to a failed task", body: <>
        <p>I’d start with the shipped settings and billing flows, their design files, and the last change to each form. For each failure, capture the input, visible message, focus destination, screen-reader announcement, field reached, and whether valid entries survived resubmission. Record the component version as well: a defect in an old release is a different problem from a defect in today’s default.</p>
        <p><strong>Example audit entry, not an observed finding:</strong> Submit billing with an empty postal code. The design file shows “Enter a postal code” beside the field. Suppose the implementation renders that text but leaves focus on Save, below the fold. The missing piece is a route back to the field. Another error-color token would leave the task unchanged.</p>
        <p>Next, ask the designer and engineer who shipped the form to show the last override and the alternative they considered. If a supported example already solves it but neither person could find it, fix the documentation. If they found it and it loses server-side errors, fix the implementation. If it works but took too long to get reviewed, fix the queue.</p>
      </> },
      { id: "operating-model", label: "Ownership and exceptions", title: "Share the recovery behavior; keep the business rule local", body: <>
        <p>For billing, I’d propose a linked summary, a field-level message, and preserved valid values. The system team would own matching field identifiers, moving focus after a rejected submission, and tests that exercise those links. The billing team would own what makes a postal code valid and what instruction makes sense in each market.</p>
        <p>For the single email field, I’d let the settings team test returning focus directly to the invalid field with its text description. A local exception should name the form, its owner, and the behavior it preserves. Revisit it when the form gains another field, not at an arbitrary quarterly review.</p>
        <p>The <Source href="https://design-system.service.gov.uk/community/contribution-criteria/">GOV.UK contribution criteria</Source> distinguish evidence that an idea is useful and distinct from evidence that it is ready to publish, including research with disabled users. I’d borrow that distinction: two teams needing help earns a pilot. It does not earn the pattern a “supported” label.</p>
      </> },
      { id: "roadmap", label: "Pilot protocol", title: "Test the person using the form and the team adopting it", body: <>
        <p><strong>Recovery test.</strong> On the current and proposed forms, ask participants to correct an invalid address and finish the task. Include people who normally use a screen reader, keyboard navigation, or magnification, using their familiar setup. Vary which version they try first. Note the first action after rejection, any lost input, repeat submissions, and help needed. A quick completion after a moderator points to the error is not an unassisted success.</p>
        <p><strong>Adoption test.</strong> Give an engineer outside the pilot a server-rejected billing example and the published instructions. Let them integrate it without a maintainer coaching them. Compare the shipped behavior with the design specification. A silent focus failure here means the documentation or interface is incomplete, even if the original demo works.</p>
      </> },
      { id: "measurement", label: "Adoption and cost", title: "Count forms that recover, not imports that compile", body: <>
        <p>Establish a baseline before migration. Count eligible, edited forms that pass the agreed recovery checks using a supported version, out of all eligible forms edited during the same release window. Define eligibility before counting; list exceptions separately. Report the numerator and denominator so a small pilot never looks like organization-wide adoption.</p>
        <p>Beside that count, report unassisted task completions out of attempts for each form and input method. Record hands-on migration effort separately from time waiting for review. If recovery improves but teams wait a week for a maintainer, the next investment is review capacity, not a larger catalog.</p>
      </> },
      { id: "risks", label: "Release decision", title: "A blocked user outweighs a faster average", body: <>
        <p><strong>Hold the release</strong> if a participant cannot reach an invalid field, valid data is lost, or a second team cannot implement the behavior from the example. Fix and retest the failing path. Don’t average a screen-reader blocker together with faster pointer sessions.</p>
        <p><strong>Expand one workflow at a time</strong> if both teams can integrate the pattern, people can recover without help in each tested context, and a maintainer accepts responsibility for regressions. Publish the tested contexts, known limits, migration steps, and fallback with the release. Leave stable legacy forms alone unless there is a recovery problem worth fixing.</p>
      </> },
      { id: "takeaways", label: "Recommendation", title: "What I would fund", body: <>
        <p>One maintained billing example, one settings comparison, and time for a second team to adopt the result. I would not fund a library-wide migration yet. If the audit finds that existing forms already recover well but developers cannot find the right example, I’d use the same budget to improve discovery and leave the components untouched.</p>
      </> },
    ]}
  />
}
