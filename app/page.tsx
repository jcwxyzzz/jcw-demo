import styles from "./page.module.css";
import {
  formatTokens,
  getIssueTotals,
  getStageTotals,
  getTopLeaks,
  issueLifecycles,
  stageLabels,
} from "./token-baselines";

const stageTotals = getStageTotals(issueLifecycles);
const topLeaks = getTopLeaks(issueLifecycles);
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
          <p className={styles.eyebrow}>Issue Lifecycle Token Baseline</p>
          <h1>Track where issue work overruns before token waste becomes normal.</h1>
          <p className={styles.summary}>
            Each issue records a baseline and actual token count for brief,
            execution, review, and rework. The dashboard rolls that data into
            stage totals and a weekly leak report.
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

        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <p className={styles.kicker}>Stage totals</p>
              <h2>Baseline vs actual by lifecycle stage</h2>
            </div>
            <p className={styles.panelNote}>
              Delta shows how far a stage drifted past its planned budget.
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
              <h2>Lifecycle baselines recorded on every issue</h2>
            </div>
          </div>

          <div className={styles.issueList}>
            {issueLifecycles.map((issue) => {
              const totals = getIssueTotals(issue);

              return (
                <article key={issue.id} className={styles.issueCard}>
                  <div className={styles.issueHeader}>
                    <div>
                      <p className={styles.issueId}>{issue.id}</p>
                      <h3>{issue.title}</h3>
                    </div>
                    <div className={styles.issueMeta}>
                      <span>{issue.owner}</span>
                      <span>{issue.updatedAt}</span>
                    </div>
                  </div>

                  <div className={styles.issueTotals}>
                    <span>{formatTokens(totals.baselineTokens)} baseline</span>
                    <span>{formatTokens(totals.actualTokens)} actual</span>
                    <span
                      className={totals.deltaTokens > 0 ? styles.danger : styles.safe}
                    >
                      {totals.deltaTokens > 0 ? "+" : ""}
                      {formatTokens(totals.deltaTokens)}
                    </span>
                    <span>{totals.touchpoints} touchpoints</span>
                  </div>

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
                <p className={styles.kicker}>Sample report</p>
                <h2>Completed weekly report format</h2>
              </div>
            </div>

            <div className={styles.reportBody}>
              <p>Week ending 2026-05-18</p>
              <p>Per-stage totals</p>
              <ul>
                {stageTotals.map((stage) => (
                  <li key={stage.stage}>
                    {stageLabels[stage.stage]}: {formatTokens(stage.actualTokens)} actual
                    against {formatTokens(stage.baselineTokens)} baseline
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
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
