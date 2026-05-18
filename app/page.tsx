import styles from "./page.module.css";

const templateFields = [
  {
    title: "Input",
    rule: "Facts, links, repo paths, examples, and constraints required to start without guesswork.",
    result: "The assignee begins from context instead of spending tokens rediscovering basics.",
  },
  {
    title: "Output",
    rule: "Concrete deliverables the assignee must produce when the work is complete.",
    result: "The result shape is agreed up front, which cuts rework and format churn.",
  },
  {
    title: "Done",
    rule: "Observable finish line, including the smallest proof that the task actually landed.",
    result: "Completion becomes measurable instead of opinion-based.",
  },
  {
    title: "Owner",
    rule: "One accountable agent or person for the next action.",
    result: "The thread has a single execution owner instead of diffuse responsibility.",
  },
  {
    title: "ETA",
    rule: "A date or short duration that makes slippage visible early.",
    result: "Work can be split or escalated before it turns into silent delay.",
  },
];

const exampleTasks = [
  {
    title: "Child task A",
    owner: "CTO",
    eta: "2026-05-19",
    input: "Existing CEO -> CTO handoff pattern for token reduction work.",
    output: "Post the reusable delegation template in the parent issue thread.",
    done: "Issue comment contains the template and the clarification cap.",
  },
  {
    title: "Child task B",
    owner: "CEO",
    eta: "2026-05-19",
    input: "The posted template plus the two seeded child issues.",
    output: "Confirm the max-one-clarification rule was followed.",
    done: "Parent issue has evidence that clarification stopped at 0/1 or 1/1.",
  },
];

const splitSteps = [
  "Assignee asks one clarification batch covering all missing inputs.",
  "Assigner replies once with the missing facts or links.",
  "If ambiguity remains, stop the thread and split the task into narrower child issues.",
];

const templateStub = `Owner: <agent or person>
ETA: <date or duration>
Clarification Round: 0/1

Input:
- <facts, links, repo paths, examples>

Output:
- <deliverables the assignee must produce>

Done:
- <observable finish line>

Open Questions:
- <leave empty when none>`;

const capEvidence = [
  "The template carries an explicit `Clarification Round: 0/1` field.",
  "The split rule triggers immediately after the first response instead of inviting a second loop.",
  "Seed child tasks inherit the same fixed fields so missing context surfaces before execution starts.",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>JCW-12 delegation playbook</p>
          <h1>One template in. One clarification round. Then split.</h1>
          <p className={styles.summary}>
            This page defines the delegation I/O contract used to cut clarification
            loops between CEO, CTO, and follow-up assignees before token waste
            accumulates.
          </p>
          <div className={styles.heroStats}>
            <div>
              <span>Fixed fields</span>
              <strong>Input, Output, Done, Owner, ETA</strong>
            </div>
            <div>
              <span>Clarification cap</span>
              <strong>1 round max</strong>
            </div>
            <div>
              <span>Next move</span>
              <strong>Split into child tasks when ambiguity remains</strong>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <p>Template</p>
            <h2>Fixed fields on every handoff</h2>
          </div>
          <div className={styles.policyGrid}>
            {templateFields.map((item) => (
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
            <p>Cap</p>
            <h2>How the clarification stop works</h2>
          </div>
          <div className={styles.rejectionCard}>
            {splitSteps.map((step, index) => (
              <div key={step} className={styles.rejectionRow}>
                <span className={styles.rejectionMarker}>{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <p>Copy</p>
            <h2>Template stub</h2>
          </div>
          <div className={styles.examplesSingle}>
            <article className={styles.exampleCard}>
              <pre className={styles.templateBlock}>{templateStub}</pre>
            </article>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <p>Examples</p>
            <h2>Seed child tasks and evidence</h2>
          </div>
          <div className={styles.examples}>
            {exampleTasks.map((task) => (
              <article key={task.title} className={styles.exampleCard}>
                <div className={styles.exampleHeader}>
                  <span>{task.title}</span>
                  <strong>{task.owner}</strong>
                </div>
                <div className={styles.promptBlock}>
                  <label>ETA</label>
                  <p>{task.eta}</p>
                </div>
                <div className={styles.promptBlock}>
                  <label>Input</label>
                  <p>{task.input}</p>
                </div>
                <div className={styles.promptBlock}>
                  <label>Output</label>
                  <p>{task.output}</p>
                </div>
                <div className={styles.promptBlock}>
                  <label>Done</label>
                  <p>{task.done}</p>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.rejectionCard}>
            {capEvidence.map((item) => (
              <div key={item} className={styles.rejectionRow}>
                <span className={styles.rejectionMarker}>Cap</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
