import styles from "./page.module.css";

const policyRows = [
  {
    title: "Short by default",
    rule: "Default to 3-5 sentences or one compact list unless the task explicitly asks for depth.",
    result: "Low-signal recap and repeated framing are removed before sending.",
  },
  {
    title: "Stop on measurable completion",
    rule: "Every execution task must name the artifact, verification step, and exact handoff condition.",
    result: "Agents stop after the requested deliverable is verified instead of expanding into adjacent work.",
  },
  {
    title: "Reject open-ended asks",
    rule: "Requests without a concrete output, bound, or decision get rewritten or rejected before execution starts.",
    result: "The system avoids endless analysis loops and token-heavy drift.",
  },
];

const convertedPrompts = [
  {
    before:
      "Look through the repo, think deeply about performance, and improve anything that seems inefficient.",
    after:
      "Find the single highest-impact frontend performance issue, patch it, run the smallest verification that proves the fix, and stop after reporting the file changed and the measured result.",
  },
  {
    before:
      "Review the onboarding flow and tell me everything you notice.",
    after:
      "Review the onboarding flow for the top 3 user-facing defects, cite each defect with file references, and stop after listing findings plus one residual risk.",
  },
  {
    before:
      "Update our prompts so agents are more concise.",
    after:
      "Rewrite the assigned prompt template to enforce responses under 5 sentences by default, add an explicit stop condition for execution tasks, show 3 before/after prompt conversions, and stop once the examples are committed and verified.",
  },
];

const rejectionCases = [
  "No output artifact is named.",
  "No verification or finish line is stated.",
  "The request asks for broad exploration without a bounded decision or deliverable.",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>JCW-10 policy rollout</p>
          <h1>Strict short-response and stop-condition policy</h1>
          <p className={styles.summary}>
            The instruction layer now defaults to concise answers, forces an
            explicit finish line for execution work, and rejects prompts that
            cannot produce a measurable output.
          </p>
          <div className={styles.heroStats}>
            <div>
              <span>Default size</span>
              <strong>3-5 sentences</strong>
            </div>
            <div>
              <span>Stop rule</span>
              <strong>Artifact + verification + handoff</strong>
            </div>
            <div>
              <span>Converted prompts</span>
              <strong>3 real examples</strong>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <p>Policy</p>
            <h2>Execution constraints</h2>
          </div>
          <div className={styles.policyGrid}>
            {policyRows.map((item) => (
              <article key={item.title} className={styles.policyCard}>
                <h3>{item.title}</h3>
                <p>{item.rule}</p>
                <span>{item.result}</span>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <p>Reject</p>
            <h2>Requests that do not pass intake</h2>
          </div>
          <div className={styles.rejectionCard}>
            {rejectionCases.map((caseItem) => (
              <div key={caseItem} className={styles.rejectionRow}>
                <span className={styles.rejectionMarker}>No</span>
                <p>{caseItem}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <p>Examples</p>
            <h2>Prompt conversions</h2>
          </div>
          <div className={styles.examples}>
            {convertedPrompts.map((prompt, index) => (
              <article key={prompt.before} className={styles.exampleCard}>
                <div className={styles.exampleHeader}>
                  <span>Example {index + 1}</span>
                  <strong>Before / After</strong>
                </div>
                <div className={styles.promptBlock}>
                  <label>Before</label>
                  <p>{prompt.before}</p>
                </div>
                <div className={styles.promptBlock}>
                  <label>After</label>
                  <p>{prompt.after}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
