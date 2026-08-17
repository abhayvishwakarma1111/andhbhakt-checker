// ============================================
// Fisher–Yates shuffle
// ============================================

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];

  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [a[i], a[j]] = [a[j], a[i]];
  }

  return a;
}


// ============================================
// Generic random picker
// ============================================

export function pickN<T>(
  arr: T[],
  n: number
): T[] {
  return shuffle(arr).slice(0, n);
}


// ============================================
// Pick random questions AND shuffle options
// ============================================

export function pickQuestions(
  questions: Question[],
  n: number
): Question[] {

  // First randomize the questions
  const selected = shuffle(questions).slice(0, n);

  // Then randomize the options inside each question
  return selected.map((question) => ({
    ...question,
    options: shuffle(question.options),
  }));
}


// ============================================
// Percentage
// ============================================

export function calcPercentage(
  totalScore: number,
  maxScore: number
) {
  if (maxScore <= 0) {
    return 0;
  }

  return Math.round(
    (totalScore / maxScore) * 100
  );
}


// ============================================
// Score map
// ============================================

export const SCORE_MAP: Record<string, number> = {
  a1: 0,
  b2: 10,
  c3: 25,
};


// ============================================
// Resolve score from option token
// ============================================

export function resolveScore(
  token: string
) {
  return SCORE_MAP[token] ?? 0;
}


// ============================================
// Archetype
// ============================================

export type Archetype = {
  id: string;
  min: number;
  max: number;
  title: string;
  desc: string;
  share?: string;
};


// ============================================
// Random archetype within score range
// ============================================

export function pickArchetype(
  archetypes: Archetype[],
  percent: number
) {
  const matches = archetypes.filter(
    (archetype) =>
      percent >= archetype.min &&
      percent <= archetype.max
  );

  if (!matches.length) {
    return archetypes[0];
  }

  return matches[
    Math.floor(
      Math.random() * matches.length
    )
  ];
}


// ============================================
// Option
// ============================================

export type Option = {
  id: string;
  text: string;
};


// ============================================
// Question
// ============================================

export type Question = {
  id: string;
  q: string;
  options: Option[];
};