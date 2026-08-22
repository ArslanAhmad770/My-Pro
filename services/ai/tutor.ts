import { MathCategory, PracticeQuestion } from '../../types';
import { detectCategory } from '../math/categories';
import { generateExplanation } from '../math/explanations';

export interface TutorResponse {
  topic: string;
  explanation: string;
  example: string;
  steps: string[];
  difficulty: 'Beginner' | 'Student' | 'Advanced' | 'Exam Mode';
}

const topicExamples: Record<string, string> = {
  quadratic: 'x² + 5x + 6 = 0',
  integration: '∫ 2x dx',
  derivative: 'd/dx(x³)',
  pythagoras: '3² + 4² = c²',
  algebra: '2x + 3 = 7',
  probability: 'Probability of rolling a 4 on a fair die',
  trigonometry: 'sin(30°)',
};

export function tutorResponse(question: string, difficulty: TutorResponse['difficulty'] = 'Student'): TutorResponse {
  const category = detectCategory(question) as MathCategory;
  const topic = question || 'general mathematics';
  const simple = difficulty === 'Beginner';
  const advanced = difficulty === 'Advanced' || difficulty === 'Exam Mode';

  let explanation = generateExplanation(category, '');
  if (simple) explanation = 'Let me explain this simply. ' + explanation;
  if (advanced) explanation = 'Here is a deeper look. ' + explanation + ' We will also discuss edge cases and proofs.';

  const example = topicExamples[category] || '2 + 2 = 4';

  const steps: string[] = [
    'Identify what the question is asking.',
    'Recall the relevant definition, formula, or theorem.',
    'Apply the formula to the given values.',
    'Simplify and verify the answer.',
  ];

  if (simple) steps.unshift('Start with the basics: what do each symbol mean?');
  if (advanced) steps.push('Prove the result and consider special cases.');

  return { topic, explanation, example, steps, difficulty };
}

export function generateHint(question: string): string {
  const category = detectCategory(question) as MathCategory;
  const hints: Record<string, string> = {
    'quadratic-equations': 'Try to factor the quadratic, or use the quadratic formula.',
    'linear-equations': 'Get all x terms on one side and constants on the other.',
    derivatives: 'Use the power rule: d/dx(x^n) = n*x^(n-1).',
    integrals: 'Think of integration as the reverse of differentiation.',
    geometry: 'Draw a diagram and label the known values.',
    trigonometry: 'Use SOH CAH TOA for right triangles.',
    probability: 'Count favorable outcomes and divide by total outcomes.',
    statistics: 'Sort the data first when looking for median or range.',
  };
  return hints[category] || 'Break the problem into smaller steps and try one operation at a time.';
}

export function checkAnswer(question: string, userAnswer: string, correctAnswer: string): { correct: boolean; feedback: string } {
  const u = userAnswer.replace(/\s/g, '').toLowerCase();
  const c = correctAnswer.replace(/\s/g, '').toLowerCase();
  const correct = u === c || parseFloat(u) === parseFloat(c);
  if (correct) return { correct: true, feedback: 'Great job! Your answer is correct.' };
  return { correct: false, feedback: 'Not quite. Check your work and try again. Remember: ' + generateHint(question) };
}

export function generatePracticeQuestion(subject: string, difficulty: string): PracticeQuestion {
  const templates: Record<string, Record<string, { q: string; a: string; exp: string }[]>> = {
    Algebra: {
      Easy: [{ q: 'Solve x + 3 = 7', a: '4', exp: 'Subtract 3 from both sides: x = 4.' }],
      Medium: [{ q: 'Solve 2x - 5 = 11', a: '8', exp: 'Add 5: 2x = 16, divide by 2: x = 8.' }],
      Hard: [{ q: 'Solve x² - 5x + 6 = 0', a: '2, 3', exp: 'Factor: (x-2)(x-3) = 0, so x = 2 or 3.' }],
    },
    Geometry: {
      Easy: [{ q: 'Find area of rectangle with l=5 and w=4', a: '20', exp: 'Area = length × width = 5 × 4.' }],
      Medium: [{ q: 'Find hypotenuse when a=6, b=8', a: '10', exp: 'c² = 6² + 8² = 100, c = 10.' }],
      Hard: [{ q: 'Find area of circle with radius 7', a: '153.94', exp: 'A = πr² = π × 49 ≈ 153.94.' }],
    },
    Calculus: {
      Easy: [{ q: 'Derivative of x²', a: '2x', exp: 'Power rule: 2*x^(2-1) = 2x.' }],
      Medium: [{ q: 'Derivative of 3x³ + 2x', a: '9x² + 2', exp: 'Derivative of 3x³ is 9x², derivative of 2x is 2.' }],
      Hard: [{ q: 'Derivative of sin(x)', a: 'cos(x)', exp: 'Standard derivative: d/dx sin(x) = cos(x).' }],
    },
    Trigonometry: {
      Easy: [{ q: 'sin(30°)', a: '0.5', exp: 'sin(30°) = 1/2.' }],
      Medium: [{ q: 'cos(60°)', a: '0.5', exp: 'cos(60°) = 1/2.' }],
      Hard: [{ q: 'tan(45°)', a: '1', exp: 'tan(45°) = 1.' }],
    },
    Statistics: {
      Easy: [{ q: 'Mean of 2, 4, 6', a: '4', exp: 'Sum = 12, count = 3, mean = 4.' }],
      Medium: [{ q: 'Median of 1, 3, 8, 10, 12', a: '8', exp: 'Sorted middle value is 8.' }],
      Hard: [{ q: 'Range of 5, 12, 3, 20, 8', a: '17', exp: 'Max = 20, min = 3, range = 17.' }],
    },
    Arithmetic: {
      Easy: [{ q: '12 + 18', a: '30', exp: 'Add the two numbers.' }],
      Medium: [{ q: '7 × 8', a: '56', exp: '7 times 8 equals 56.' }],
      Hard: [{ q: '144 ÷ 12', a: '12', exp: '144 divided by 12 is 12.' }],
    },
  };

  const set = templates[subject]?.[difficulty] || templates.Arithmetic.Easy;
  const chosen = set[Math.floor(Math.random() * set.length)];
  return {
    id: Math.random().toString(36).slice(2),
    subject: subject as any,
    difficulty: difficulty as any,
    question: chosen.q,
    answer: chosen.a,
    explanation: chosen.exp,
  };
}

export function generatePracticeSet(subject: string, difficulty: string, count: number): PracticeQuestion[] {
  return Array.from({ length: count }).map(() => generatePracticeQuestion(subject, difficulty));
}
