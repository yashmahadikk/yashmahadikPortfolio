import { Source, StrategyEssay } from "@/components/strategy-essay"

const title = "From competing opportunities to a testable product strategy"
export const metadata = {
  title: `${title} | Yash Mahadik`,
  description: "One squad, three possible investments. A worked strategy decision using public collaboration-product research, a proposed discovery study, and a workspace-level experiment.",
}

export default function ProductStrategyDeepDivePage() {
  return <StrategyEssay
    title={title}
    topic="Product strategy / Discovery and experimentation"
    lead="A project lead creates a workspace, invites a colleague, and goes back to email to ask for the work. Did onboarding fail, or was email good enough? With one squad available, I’d investigate that handoff before building reminders or selling to a new audience."
    scope="A fictional B2B collaboration product, informed by public product documentation and experimentation research. The customer scenario, test design, and decision thresholds are illustrative, not company data or reported results."
    facts={[["Constraint", "One major bet next quarter; reliability work stays funded."], ["Research basis", "Trello, Asana, and Microsoft Research"], ["Decision", "Test the first handoff before funding a rollout."]]}
    chapters={[
      { id: "brief", label: "The decision", title: "What counts as the first useful moment?", body: <>
        <p>Imagine a small operations team handing off a supplier review. The lead needs a colleague to check a document. Today, an email with the document and a direct request can do the job. A new workspace earns its place only if the colleague can take responsibility and the lead can see what happened without sending a follow-up.</p>
        <p>For this case, <strong>first value means a second person completes the real task assigned to them</strong>. Sending an invite is something the lead can do alone. It might look like activation in a dashboard while the actual work still happens in email.</p>
      </> },
      { id: "framing", label: "Desk research", title: "Access, responsibility, and completion are three different events", body: <>
        <p>In <Source href="https://support.atlassian.com/trello/docs/adding-a-member-to-a-card/">Trello’s guide to adding a person to a card</Source>, someone must belong to the board before they can be added to the card. Board membership also lets them see the other cards on that board. For a sender sharing one piece of work, “invite a colleague” can therefore include an access decision.</p>
        <p><Source href="https://developers.asana.com/reference/tasks">Asana’s task reference</Source> records the assignee, followers, and who completed a task as distinct fields. That distinction changed my measurement choice: a new member, a person following an item, and a person doing the work should not all count as a successful handoff.</p>
        <p>These are observations about documented product behavior, not evidence that either product loses users here. They give me two questions for discovery: does the sender know what they are sharing, and does the recipient know what is theirs to do?</p>
      </> },
      { id: "choices", label: "Competing opportunities", title: "Why investigate activation before the other two bets?", body: <>
        <p><strong>First handoff.</strong> If a willing recipient arrives but cannot identify their task, a task-specific landing view might help. The squad can test that explanation with an existing sender and recipient, without changing pricing, permissions, or the audience. This is the cheapest uncertainty to resolve, not a claim that it has the largest upside.</p>
        <p><strong>Repeat use.</strong> If teams complete the first handoff but run the next supplier review over email, onboarding is not the binding constraint. I’d move this bet first if teams can show a recurring review, a successful first handoff, and the specific reason they switched back. A reminder cannot manufacture work that happens only once.</p>
        <p><strong>External client reviews.</strong> Agencies may have the same handoff but need their clients to see just one item. That creates a different permissions and support commitment. I’d defer it until agencies can show repeated client work, bring a client into a trial, and complete it with a feasible access model. A sales request alone does not justify that build.</p>
      </> },
      { id: "evidence", label: "Proposed fieldwork", title: "Reconstruct one handoff from both sides", body: <>
        <p>I’d recruit sender–recipient pairs in three situations: invited but never joined; joined but did not finish; finished and later handed off another task. Ask each person separately to walk through the last real request, using a redacted message or task if they are comfortable. Start with “What did you do next?” rather than “Was the invite confusing?” Include pairs who finished in email: the product log alone makes them look like failures.</p>
        <p>For each pair, place the two accounts beside the event sequence: assignment created, invite delivered, workspace opened, assigned task opened, task completed. Record where the accounts disagree. A recipient who never received the email points to delivery; a sender who withheld an invite because the board exposed other work points to access. Neither is a reason to redesign the landing view.</p>
        <p><strong>Gate before building:</strong> proceed only if independent pairs repeatedly reach the workspace, cannot locate the assigned work unaided, and can finish once they find it. Use the event baseline to check how many eligible teams could benefit. Interviews can explain a failure; a deliberately selected sample cannot estimate how common it is.</p>
      </> },
      { id: "bets", label: "The smallest test", title: "Change the destination, not the invitation", body: <>
        <p>In the proposed control, accepting an invitation opens the workspace home. In the treatment, it opens the assigned task, using the same permissions, sender, message, and notification volume. Run a paired prototype session first: the sender assigns a real piece of work, then the recipient tries to pick it up without coaching.</p>
        <p>The hypothesis is narrow: <strong>if finding the task is the barrier, the task destination should increase completed handoffs</strong>. If recipients find it but still ask the sender what “review” means, stop testing navigation. The better intervention may be a clearer brief at the time of assignment.</p>
      </> },
      { id: "roadmap", label: "Experiment design", title: "Measure the team, not the click", body: <>
        <p>Enroll new workspaces at their first genuine assignment to an invited teammate, before the invitation is opened. Exclude demo tasks and internal test accounts by rules fixed in advance. Randomize by workspace so a sender and recipient share one experience. This follows <Source href="https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-pre-experiment-stage/">Microsoft Research’s guidance on experiment design</Source>: when one person’s treatment affects a collaborator, individual randomization can mix the two experiences.</p>
        <p><strong>Primary measure:</strong> of all assigned workspaces in each arm, what share have that first task completed by its intended recipient within seven days of enrollment? Count each workspace once, including those whose invite was never opened. Opens and time to task help explain the result; neither can substitute for completion.</p>
        <p><strong>Durability and harm:</strong> check for a second distinct handoff completed in days 8–28, and review tasks immediately reopened, access errors, and support contacts. A bump in “complete” followed by reopened tasks may mean people are dismissing work, not finishing it. Any disclosure to an unauthorized recipient stops the test.</p>
      </> },
      { id: "operating", label: "Decision rules", title: "Agree what would be worth shipping before looking at lift", body: <>
        <p>For illustration, suppose the team needs at least five additional completed handoffs per hundred eligible workspaces to justify rollout and support. That makes the proposed minimum a <strong>five-percentage-point absolute gain</strong>, not five percent more invite opens. In practice, set it from observed volume, maintenance cost, and the value of a completed handoff.</p>
        <p>Before launch, use the baseline to size the workspace sample for that effect, set a fixed analysis date, and allow the follow-up window to mature. Specify acceptable guardrail changes in advance. If the squad cannot recruit enough workspaces, use the prototype to learn about comprehension; don’t present a handful of conversions as causal evidence.</p>
        <p><strong>Expand</strong> if the confidence interval for the treatment difference clears the minimum useful gain and guardrails hold. <strong>Stop</strong> if even the upper bound falls below that minimum or an access safeguard fails. If the interval spans the threshold, the decision is unresolved. No rollout by default.</p>
      </> },
      { id: "evaluation", label: "Recommendation", title: "Fund the investigation, not a quarter of onboarding work", body: <>
        <p>The first commitment is to watch a real handoff and establish its baseline. If task-finding is the obstacle, the squad has one change to test and a reason to stop. If handoffs already work but the next review goes back to email, the same evidence redirects the squad toward recurring use. That would be a useful outcome of the research, even if nothing in onboarding ships.</p>
      </> },
    ]}
  />
}
