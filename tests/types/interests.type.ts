export const INTERESTS = ['manual', 'automation', 'performance', 'localization', 'api'] as const;

export type Interest = typeof INTERESTS[number];

export const INTEREST_LABELS: Record<Interest, string> = {
    manual: 'Manual testing',
    automation: 'Automation testing',
    performance: 'Performance testing',
    localization: 'Localization testing',
    api: 'API testing',
};
