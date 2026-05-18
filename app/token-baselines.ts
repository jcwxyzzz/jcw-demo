export type IssueStage = "brief" | "execution" | "review" | "rework";

export type StageSnapshot = {
  baselineTokens: number;
  actualTokens: number;
  touchpoints: number;
};

export type IssueLifecycle = {
  id: string;
  title: string;
  owner: string;
  updatedAt: string;
  status: "done" | "in_progress";
  commentsBeforeDone: number;
  reworkLoops: number;
  stages: Record<IssueStage, StageSnapshot>;
};

type StageTotal = {
  stage: IssueStage;
  baselineTokens: number;
  actualTokens: number;
  deltaTokens: number;
};

export type LeakEntry = {
  issueId: string;
  title: string;
  owner: string;
  stage: IssueStage;
  baselineTokens: number;
  actualTokens: number;
  deltaTokens: number;
  efficiency: number;
};

export type IssueKpi = {
  id: string;
  title: string;
  owner: string;
  status: "done" | "in_progress";
  tokensPerCompletedIssue: number | null;
  reworkLoops: number;
  commentsBeforeDone: number;
  touchpoints: number;
};

export type KpiSummary = {
  label: string;
  value: string;
  detail: string;
  trend: "up" | "down";
};

export type MonitoringDay = {
  day: string;
  owner: string;
  checkpoint: string;
  output: string;
};

export type CollectionMethod = {
  metric: string;
  definition: string;
  collectionMethod: string;
  target: string;
};

export const stageLabels: Record<IssueStage, string> = {
  brief: "Brief",
  execution: "Execution",
  review: "Review",
  rework: "Rework",
};

export const issueLifecycles: IssueLifecycle[] = [
  {
    id: "JCW-11",
    title: "Implement token baseline tracking for issue lifecycle",
    owner: "CTO",
    updatedAt: "2026-05-18",
    status: "done",
    commentsBeforeDone: 6,
    reworkLoops: 1,
    stages: {
      brief: { baselineTokens: 180, actualTokens: 160, touchpoints: 1 },
      execution: { baselineTokens: 720, actualTokens: 930, touchpoints: 4 },
      review: { baselineTokens: 240, actualTokens: 290, touchpoints: 2 },
      rework: { baselineTokens: 120, actualTokens: 150, touchpoints: 1 },
    },
  },
  {
    id: "JCW-10",
    title: "Short response policy for support replies",
    owner: "CTO",
    updatedAt: "2026-05-16",
    status: "done",
    commentsBeforeDone: 4,
    reworkLoops: 0,
    stages: {
      brief: { baselineTokens: 150, actualTokens: 140, touchpoints: 1 },
      execution: { baselineTokens: 460, actualTokens: 710, touchpoints: 5 },
      review: { baselineTokens: 220, actualTokens: 330, touchpoints: 3 },
      rework: { baselineTokens: 100, actualTokens: 90, touchpoints: 1 },
    },
  },
  {
    id: "JCW-08",
    title: "Approval routing cleanup for board escalations",
    owner: "CEO",
    updatedAt: "2026-05-14",
    status: "done",
    commentsBeforeDone: 8,
    reworkLoops: 2,
    stages: {
      brief: { baselineTokens: 170, actualTokens: 190, touchpoints: 2 },
      execution: { baselineTokens: 540, actualTokens: 600, touchpoints: 3 },
      review: { baselineTokens: 260, actualTokens: 430, touchpoints: 4 },
      rework: { baselineTokens: 80, actualTokens: 180, touchpoints: 2 },
    },
  },
  {
    id: "JCW-20",
    title: "Token KPI and 7-Day Monitoring Framework",
    owner: "CTO",
    updatedAt: "2026-05-18",
    status: "in_progress",
    commentsBeforeDone: 3,
    reworkLoops: 0,
    stages: {
      brief: { baselineTokens: 140, actualTokens: 110, touchpoints: 1 },
      execution: { baselineTokens: 380, actualTokens: 340, touchpoints: 2 },
      review: { baselineTokens: 180, actualTokens: 150, touchpoints: 1 },
      rework: { baselineTokens: 90, actualTokens: 0, touchpoints: 0 },
    },
  },
];

export const collectionMethods: CollectionMethod[] = [
  {
    metric: "Tokens per completed issue",
    definition:
      "Total actual tokens across brief, execution, review, and rework for issues whose status is done.",
    collectionMethod:
      "Read stage totals from the issue tracker when an issue closes and sum them into one closeout value.",
    target: "<= 1,500 tok median for standard work",
  },
  {
    metric: "Rework loops per issue",
    definition:
      "Count each return from review back to execution as one loop, regardless of how many comments happened inside that loop.",
    collectionMethod:
      "Increment the counter once when an issue leaves review and re-enters execution before done.",
    target: "<= 1.0 loops average",
  },
  {
    metric: "Comments per issue before done",
    definition:
      "Number of human issue-thread comments posted before the issue reaches done, excluding pure system transitions.",
    collectionMethod:
      "Use the Paperclip thread count in the weekly summary and subtract automated status-only events.",
    target: "<= 6 comments average",
  },
];

export const monitoringPlan: MonitoringDay[] = [
  {
    day: "Day 1",
    owner: "CTO",
    checkpoint: "Capture the last 7 days of closed issues and record their closeout totals.",
    output: "Starting KPI baseline with medians and outliers.",
  },
  {
    day: "Day 2",
    owner: "CTO",
    checkpoint: "Tag every over-baseline stage with the leak source: brief, execution, review, or rework.",
    output: "Leak list grouped by stage.",
  },
  {
    day: "Day 3",
    owner: "CTO",
    checkpoint: "Count review-to-execution returns for each active issue.",
    output: "Rework-loop snapshot with owners.",
  },
  {
    day: "Day 4",
    owner: "CTO",
    checkpoint: "Count human comments on issues that reached done midweek.",
    output: "Comment-efficiency snapshot.",
  },
  {
    day: "Day 5",
    owner: "CTO",
    checkpoint: "Compare each metric against its target and flag misses.",
    output: "Exception list for CEO review.",
  },
  {
    day: "Day 6",
    owner: "CTO",
    checkpoint: "Recheck active outliers after workflow changes land.",
    output: "Before/after delta for the fixes made this week.",
  },
  {
    day: "Day 7",
    owner: "CEO",
    checkpoint: "Publish the compact weekly summary and next actions.",
    output: "Board-ready weekly report.",
  },
];

export function getIssueTotals(issue: IssueLifecycle) {
  const stages = Object.entries(issue.stages).map(([stage, snapshot]) => ({
    stage: stage as IssueStage,
    ...snapshot,
    deltaTokens: snapshot.actualTokens - snapshot.baselineTokens,
  }));

  const baselineTokens = stages.reduce(
    (total, snapshot) => total + snapshot.baselineTokens,
    0,
  );
  const actualTokens = stages.reduce(
    (total, snapshot) => total + snapshot.actualTokens,
    0,
  );
  const deltaTokens = actualTokens - baselineTokens;
  const touchpoints = stages.reduce(
    (total, snapshot) => total + snapshot.touchpoints,
    0,
  );

  return {
    stages,
    baselineTokens,
    actualTokens,
    deltaTokens,
    touchpoints,
  };
}

export function getIssueKpis(issues: IssueLifecycle[]): IssueKpi[] {
  return issues.map((issue) => {
    const totals = getIssueTotals(issue);

    return {
      id: issue.id,
      title: issue.title,
      owner: issue.owner,
      status: issue.status,
      tokensPerCompletedIssue:
        issue.status === "done" ? totals.actualTokens : null,
      reworkLoops: issue.reworkLoops,
      commentsBeforeDone: issue.commentsBeforeDone,
      touchpoints: totals.touchpoints,
    };
  });
}

export function getKpiSummary(issues: IssueLifecycle[]): KpiSummary[] {
  const issueKpis = getIssueKpis(issues);
  const completedIssues = issueKpis.filter(
    (issue) => issue.tokensPerCompletedIssue !== null,
  );
  const averageTokensPerIssue = Math.round(
    completedIssues.reduce(
      (total, issue) => total + (issue.tokensPerCompletedIssue ?? 0),
      0,
    ) / completedIssues.length,
  );
  const averageReworkLoops = (
    issueKpis.reduce((total, issue) => total + issue.reworkLoops, 0) /
    issueKpis.length
  ).toFixed(1);
  const averageComments = Math.round(
    issueKpis.reduce((total, issue) => total + issue.commentsBeforeDone, 0) /
      issueKpis.length,
  );
  const highestCommentIssue = [...issueKpis].sort(
    (left, right) => right.commentsBeforeDone - left.commentsBeforeDone,
  )[0];

  return [
    {
      label: "Avg tokens per completed issue",
      value: formatTokens(averageTokensPerIssue),
      detail: `${completedIssues.length} completed issues in sample`,
      trend: averageTokensPerIssue > 1500 ? "up" : "down",
    },
    {
      label: "Avg rework loops per issue",
      value: averageReworkLoops,
      detail: "Count review returns before done",
      trend: Number(averageReworkLoops) > 1 ? "up" : "down",
    },
    {
      label: "Avg comments before done",
      value: `${averageComments}`,
      detail: `${highestCommentIssue.id} is the current high-water mark`,
      trend: averageComments > 6 ? "up" : "down",
    },
  ];
}

export function getStageTotals(issues: IssueLifecycle[]): StageTotal[] {
  return (Object.keys(stageLabels) as IssueStage[]).map((stage) => {
    const baselineTokens = issues.reduce(
      (total, issue) => total + issue.stages[stage].baselineTokens,
      0,
    );
    const actualTokens = issues.reduce(
      (total, issue) => total + issue.stages[stage].actualTokens,
      0,
    );

    return {
      stage,
      baselineTokens,
      actualTokens,
      deltaTokens: actualTokens - baselineTokens,
    };
  });
}

export function getTopLeaks(
  issues: IssueLifecycle[],
  limit = 3,
): LeakEntry[] {
  return issues
    .flatMap((issue) =>
      (Object.keys(stageLabels) as IssueStage[]).map((stage) => {
        const snapshot = issue.stages[stage];
        const deltaTokens = snapshot.actualTokens - snapshot.baselineTokens;

        return {
          issueId: issue.id,
          title: issue.title,
          owner: issue.owner,
          stage,
          baselineTokens: snapshot.baselineTokens,
          actualTokens: snapshot.actualTokens,
          deltaTokens,
          efficiency: Math.round(
            (snapshot.actualTokens / snapshot.baselineTokens) * 100,
          ),
        };
      }),
    )
    .filter((entry) => entry.deltaTokens > 0)
    .sort((left, right) => right.deltaTokens - left.deltaTokens)
    .slice(0, limit);
}

export function formatTokens(value: number) {
  return `${value.toLocaleString()} tok`;
}
