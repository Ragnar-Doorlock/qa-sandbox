export const OCCUPATIONS = ['Writer', 'Engineer', 'Developer', 'Marketing', 'CEO', 'Designer', 'Doctor'] as const;

export type Occupation = typeof OCCUPATIONS[number];
