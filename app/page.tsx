import styles from "./page.module.css";
import {
  collectionMethods,
  formatTokens,
  getIssueKpis,
  getIssueTotals,
  getKpiSummary,
  getStageTotals,
  getTopLeaks,
  issueLifecycles,
  monitoringPlan,
  stageLabels,
} from "./token-baselines";

const stageTotals = getStageTotals(issueLifecycles);
const topLeaks = getTopLeaks(issueLifecycles);
const issueKpis = getIssueKpis(issueLifecycles);
const kpiSummary = getKpiSummary(issueLifecycles);
const portfolioBaseline = stageTotals.reduce(
  (total, stage) => total + stage.baselineTokens,
  0,
);
const portfolioActual = stageTotals.reduce(
  (total, stage) => total + stage.actualTokens,
  0,
);
const portfolioDelta = portfolioActual - portfolioBaseline;

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>Company-Wide Token KPI Framework</p>
          <h1>Measure token efficiency with three closeout KPIs and a 7-day loop.</h1>
          <p className={styles.summary}>
            Every issue keeps the same lightweight collection path: stage-level
            token counts, review-return loops, and human comments before done.
            The dashboard turns that into a weekly operational report the CTO
            can maintain and the CEO can summarize.
          </p>
        </section>

        <section className={styles.metrics}>
          <article className={styles.metricCard}>
            <span>Portfolio baseline</span>
            <strong>{formatTokens(portfolioBaseline)}</strong>
          </article>
          <article className={styles.metricCard}>
            <span>Actual usage</span>
            <strong>{formatTokens(portfolioActual)}</strong>
          </article>
          <article className={styles.metricCard}>
            <span>Weekly delta</span>
            <strong className={portfolioDelta > 0 ? styles.danger : styles.safe}>
              {portfolioDelta > 0 ? "+" : ""}
              {formatTokens(portfolioDelta)}
            </strong>
          </article>
          <article className={styles.metricCard}>
            <span>Highest leak stage</span>
            <strong>{stageLabels[topLeaks[0].stage]}</strong>
          </article>
        </section>

        <section className={styles.kpiGrid}>
          {kpiSummary.map((metric) => (
            <article key={metric.label} className={styles.metricCard}>
              <span>{metric.label}</span>
              <strong
                className={metric.trend === "up" ? styles.danger : styles.safe}
              >
                {metric.value}
              </strong>
              <p>{metric.detail}</p>
            </article>
          ))}
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <p className={styles.kicker}>Collection method</p>
              <h2>Operational KPI definitions</h2>
            </div>
            <p className={styles.panelNote}>
              Each metric is collected from the issue lifecycle without adding a
              separate logging workflow.
            </p>
          </div>

          <div className={styles.definitionTable}>
            {collectionMethods.map((method) => (
              <article key={method.metric} className={styles.definitionCard}>
                <h3>{method.metric}</h3>
                <p>{method.definition}</p>
                <p>
                  <strong>Collect:</strong> {method.collectionMethod}
                </p>
                <p>
                  <strong>Target:</strong> {method.target}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <p className={styles.kicker}>Stage totals</p>
              <h2>Baseline vs actual by lifecycle stage</h2>
            </div>
            <p className={styles.panelNote}>
              Delta shows where token drift is most likely to become routine.
            </p>
          </div>

          <div className={styles.stageGrid}>
            {stageTotals.map((stage) => {
              const scale = Math.max(
                ...stageTotals.map((entry) => entry.actualTokens),
              );
              const width = `${(stage.actualTokens / scale) * 100}%`;

              return (
                <article key={stage.stage} className={styles.stageCard}>
                  <div className={styles.stageHeader}>
                    <h3>{stageLabels[stage.stage]}</h3>
                    <span
                      className={
                        stage.deltaTokens > 0 ? styles.dangerPill : styles.safePill
                      }
                    >
                      {stage.deltaTokens > 0 ? "+" : ""}
                      {formatTokens(stage.deltaTokens)}
                    </span>
                  </div>
                  <p>{formatTokens(stage.baselineTokens)} baseline</p>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width }} />
                  </div>
                  <strong>{formatTokens(stage.actualTokens)} actual</strong>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <p className={styles.kicker}>Per issue</p>
              <h2>Closeout KPI snapshot by issue</h2>
            </div>
          </div>

          <div className={styles.issueList}>
            {issueKpis.map((issue) => {
              const source = issueLifecycles.find((entry) => entry.id === issue.id);
              const totals = source ? getIssueTotals(source) : null;

              return (
                <article key={issue.id} className={styles.issueCard}>
                  <div className={styles.issueHeader}>
                    <div>
                      <p className={styles.issueId}>{issue.id}</p>
                      <h3>{issue.title}</h3>
                    </div>
                    <div className={styles.issueMeta}>
                      <span>{issue.owner}</span>
                      <span>{issue.status === "done" ? "Done" : "In progress"}</span>
                    </div>
                  </div>

                  <div className={styles.issueTotals}>
                    <span>
                      {issue.tokensPerCompletedIssue === null
                        ? "Open issue"
                        : formatTokens(issue.tokensPerCompletedIssue)}
                    </span>
                    <span>{issue.reworkLoops} rework loops</span>
                    <span>{issue.commentsBeforeDone} comments before done</span>
                    <span>{issue.touchpoints} touchpoints</span>
                  </div>

                  {totals ? (
                    <div className={styles.stageTable}>
                      {totals.stages.map((stage) => (
                        <div key={stage.stage} className={styles.stageRow}>
                          <span>{stageLabels[stage.stage]}</span>
                          <span>{formatTokens(stage.baselineTokens)}</span>
                          <span>{formatTokens(stage.actualTokens)}</span>
                          <span
                            className={
                              stage.deltaTokens > 0 ? styles.danger : styles.safe
                            }
                          >
                            {stage.deltaTokens > 0 ? "+" : ""}
                            {formatTokens(stage.deltaTokens)}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.reportGrid}>
          <article className={styles.panel}>
            <div className={styles.panelHeading}>
              <div>
                <p className={styles.kicker}>Weekly summary</p>
                <h2>Top 3 token leaks</h2>
              </div>
            </div>

            <ol className={styles.leakList}>
              {topLeaks.map((leak) => (
                <li key={`${leak.issueId}-${leak.stage}`} className={styles.leakItem}>
                  <div>
                    <p className={styles.issueId}>
                      {leak.issueId} / {stageLabels[leak.stage]}
                    </p>
                    <h3>{leak.title}</h3>
                    <p>
                      {leak.owner} used {leak.efficiency}% of baseline on this stage.
                    </p>
                  </div>
                  <strong className={styles.danger}>
                    +{formatTokens(leak.deltaTokens)}
                  </strong>
                </li>
              ))}
            </ol>
          </article>

          <article className={styles.panel}>
            <div className={styles.panelHeading}>
              <div>
                <p className={styles.kicker}>7-day cadence</p>
                <h2>Monitoring loop for CTO and CEO</h2>
              </div>
            </div>

            <div className={styles.timeline}>
              {monitoringPlan.map((day) => (
                <article key={day.day} className={styles.timelineCard}>
                  <div className={styles.timelineHeader}>
                    <strong>{day.day}</strong>
                    <span>{day.owner}</span>
                  </div>
                  <p>{day.checkpoint}</p>
                  <p>
                    <strong>Output:</strong> {day.output}
                  </p>
                </article>
              ))}
            </div>
          </article>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <p className={styles.kicker}>Sample report</p>
              <h2>Compact weekly handoff format</h2>
            </div>
          </div>

          <div className={styles.reportBody}>
            <p>Week ending 2026-05-18</p>
            <p>Closeout KPIs</p>
            <ul>
              {kpiSummary.map((metric) => (
                <li key={`${metric.label}-report`}>
                  {metric.label}: {metric.value} ({metric.detail})
                </li>
              ))}
            </ul>
            <p>Top leaks</p>
            <ul>
              {topLeaks.map((leak) => (
                <li key={`${leak.issueId}-${leak.stage}-report`}>
                  {leak.issueId} {stageLabels[leak.stage]} over baseline by{" "}
                  {formatTokens(leak.deltaTokens)}
                </li>
              ))}
            </ul>
            <p>Next action</p>
            <ul>
              <li>Reduce review loops on issues with more than one return.</li>
              <li>Trim comment threads above six human comments before done.</li>
              <li>Keep the median closeout under 1,500 tokens.</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
