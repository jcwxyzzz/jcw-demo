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
    stages: {
      brief: { baselineTokens: 170, actualTokens: 190, touchpoints: 2 },
      execution: { baselineTokens: 540, actualTokens: 600, touchpoints: 3 },
      review: { baselineTokens: 260, actualTokens: 430, touchpoints: 4 },
      rework: { baselineTokens: 80, actualTokens: 180, touchpoints: 2 },
    },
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
