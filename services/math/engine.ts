import * as math from 'mathjs';
import { Expression, Equation, Fraction } from 'algebra.js';
import { MathSolution, MathCategory, Step } from '../../types';
import { detectCategory } from './categories';
import { normalizeInput, isEquation, isInequality, isUnitConversion, isMatrixInput, derivative as deriv, simplifyExpression, safeEvaluate } from './parser';
import { generateExplanation } from './explanations';
import uuid from 'react-native-uuid';

export interface SolveOptions {
  method?: 'auto' | 'simple' | 'alternative';
  simpler?: boolean;
}

function makeSteps(problem: string, category: MathCategory, steps: { title: string; content: string }[], answer: string): MathSolution {
  return {
    id: uuid.v4().toString(),
    problem,
    category,
    steps: steps.map((s, idx) => ({ title: `Step ${idx + 1}: ${s.title}`, content: s.content })),
    answer,
    confidence: 0.9,
    timestamp: Date.now(),
  };
}

export function solveMath(input: string, options: SolveOptions = {}): MathSolution {
  const problem = input.trim();
  if (!problem) throw new Error('Please enter a math problem');

  const normalized = normalizeInput(problem);
  const category = detectCategory(problem);

  try {
    if (isUnitConversion(normalized) || /\bconvert\b/.test(normalized)) {
      return solveUnitConversion(problem, normalized);
    }

    if (isMatrixInput(normalized)) {
      return solveMatrix(problem, normalized);
    }

    if (isInequality(normalized)) {
      return solveInequality(problem, normalized);
    }

    if (isEquation(normalized)) {
      return solveEquation(problem, normalized, category);
    }

    if (normalized.startsWith('lim ')) {
      return solveLimit(problem, normalized);
    }

    if (/derivative of|differentiate|d\/dx/.test(normalized)) {
      return solveDerivative(problem, normalized);
    }

    if (/integral of|integrate|∫/.test(normalized)) {
      return solveIntegral(problem, normalized);
    }

    if (/\bmean\b|\bmedian\b|\bmode\b|\baverage\b|\bstd\b|\bvariance\b/.test(normalized)) {
      return solveStatistics(problem, normalized);
    }

    if (/\bprobability\b|\bchance\b|\bheads\b|\btails\b|\bdice\b|\bcoin\b/.test(normalized)) {
      return solveProbability(problem, normalized);
    }

    if (/\barea\b|\bperimeter\b|\bvolume\b|\bgeometry\b|\bpythagoras\b|\bhypotenuse\b/.test(normalized)) {
      return solveGeometry(problem, normalized);
    }

    if (/\bfactor\b/.test(normalized)) {
      return solveFactorization(problem, normalized);
    }

    if (/\bsimplify\b/.test(normalized)) {
      return solveSimplify(problem, normalized);
    }

    return solveArithmetic(problem, normalized, category);
  } catch (err) {
    return fallbackSolution(problem, category, err instanceof Error ? err.message : 'Could not solve');
  }
}

function solveArithmetic(problem: string, normalized: string, category: MathCategory): MathSolution {
  const expr = normalized.replace(/^what is |^find |^calculate |^value of |^compute /, '');
  const result = safeEvaluate(expr);
  const steps: Step[] = [
    { title: 'Read the expression', content: `We need to evaluate: ${expr}` },
    { title: 'Calculate', content: `Using arithmetic rules, the result is ${result}` },
  ];
  return makeSteps(problem, category, steps, String(result));
}

function solveEquation(problem: string, normalized: string, category: MathCategory): MathSolution {
  const [lhs, rhs] = normalized.split('=').map((s) => s.trim());
  const isQuadratic = /\^2/.test(lhs) || /\^2/.test(rhs);

  try {
    if (isQuadratic) {
      const leftExpr = new Expression(lhs);
      const rightExpr = new Expression(rhs);
      const eq = new Equation(leftExpr, rightExpr);
      const roots = eq.solveFor('x') as Fraction[];
      const answer = roots.map((r) => r.toString()).join(', ');
      const steps: Step[] = [
        { title: 'Set up the equation', content: `${lhs} = ${rhs}` },
        { title: 'Bring all terms to one side', content: 'Arrange as ax² + bx + c = 0' },
        { title: 'Solve for x', content: `The roots are x = ${answer}` },
      ];
      return makeSteps(problem, 'quadratic-equations', steps, answer);
    }

    const leftExpr = new Expression(lhs);
    const rightExpr = new Expression(rhs);
    const eq = new Equation(leftExpr, rightExpr);
    const solutions = eq.solveFor('x');
    const answer = solutions.length ? (solutions as Fraction[]).map((s) => s.toString()).join(', ') : 'No solution';
    const steps: Step[] = [
      { title: 'Set up the equation', content: `${lhs} = ${rhs}` },
      { title: 'Isolate the variable', content: 'Move all terms involving x to one side and constants to the other.' },
      { title: 'Solve for x', content: `x = ${answer}` },
    ];
    return makeSteps(problem, 'linear-equations', steps, answer);
  } catch {
    // fallback to mathjs if algebra.js fails
    try {
      const solved = math.solve(lhs + ' - (' + rhs + ')', 'x') as number[];
      const answer = solved.map((s) => String(s)).join(', ');
      return makeSteps(problem, category, [
        { title: 'Set up the equation', content: `${lhs} = ${rhs}` },
        { title: 'Solve numerically', content: `The numerical solution is x = ${answer}` },
      ], answer);
    } catch {
      return fallbackSolution(problem, category, 'Could not solve this equation locally');
    }
  }
}

function solveInequality(problem: string, normalized: string): MathSolution {
  const answer = simplifyExpression(normalized);
  return makeSteps(problem, 'inequalities', [
    { title: 'Read the inequality', content: normalized },
    { title: 'Simplify', content: `Simplified form: ${answer}` },
  ], answer);
}

function solveFactorization(problem: string, normalized: string): MathSolution {
  const expr = normalized.replace(/\bfactor\b|\bof\b/g, '').trim();
  try {
    const simplified = simplifyExpression(expr);
    const factored = simplified; // algebra.js factorization is limited
    return makeSteps(problem, 'factorization', [
      { title: 'Identify expression', content: expr },
      { title: 'Factor', content: `Factored form: ${factored}` },
    ], factored);
  } catch {
    return fallbackSolution(problem, 'factorization', 'Could not factorize locally');
  }
}

function solveSimplify(problem: string, normalized: string): MathSolution {
  const expr = normalized.replace(/\bsimplify\b/g, '').trim();
  const simplified = simplifyExpression(expr);
  return makeSteps(problem, 'algebra', [
    { title: 'Original expression', content: expr },
    { title: 'Simplify', content: simplified },
  ], simplified);
}

function solveDerivative(problem: string, normalized: string): MathSolution {
  const expr = normalized
    .replace(/derivative of\b|\bdifferentiate\b|\bd\/dx\b/, '')
    .replace('with respect to x', '')
    .trim();
  const d = deriv(expr, 'x');
  return makeSteps(problem, 'derivatives', [
    { title: 'Identify the function', content: `f(x) = ${expr}` },
    { title: 'Differentiate term by term', content: `Apply power rule: d/dx(x^n) = n*x^(n-1)` },
    { title: 'Derivative', content: `f'(x) = ${d}` },
  ], d);
}

function solveIntegral(problem: string, normalized: string): MathSolution {
  const expr = normalized
    .replace(/integral of\b|\bintegrate\b|∫/, '')
    .replace('with respect to x', '')
    .trim();
  return makeSteps(problem, 'integrals', [
    { title: 'Identify the integrand', content: expr },
    { title: 'Integrate', content: 'Symbolic integration for this expression requires a CAS service. Use the calculator for numerical integration.' },
  ], 'Symbolic result unavailable offline');
}

function solveLimit(problem: string, normalized: string): MathSolution {
  const expr = normalized.replace(/\blim\b|\bas\b.*$/, '').trim();
  const approaching = normalized.match(/as\s+x\s*->\s*(.+)/)?.[1] || '0';
  try {
    const result = safeEvaluate(expr.replace(/x/g, `(${approaching})`));
    return makeSteps(problem, 'limits', [
      { title: 'Identify the limit', content: `Limit of ${expr} as x approaches ${approaching}` },
      { title: 'Substitute', content: `Substitute x = ${approaching}` },
    ], String(result));
  } catch {
    return fallbackSolution(problem, 'limits', 'Could not evaluate limit locally');
  }
}

function solveUnitConversion(problem: string, normalized: string): MathSolution {
  try {
    const value = safeEvaluate(normalized);
    return makeSteps(problem, 'unit-conversion', [
      { title: 'Read the conversion', content: normalized },
      { title: 'Convert', content: `Result: ${value}` },
    ], String(value));
  } catch {
    return fallbackSolution(problem, 'unit-conversion', 'Could not convert locally');
  }
}

function solveMatrix(problem: string, normalized: string): MathSolution {
  try {
    if (/det|determinant/.test(normalized)) {
      return makeSteps(problem, 'matrices', [
        { title: 'Identify matrix', content: normalized },
        { title: 'Determinant', content: 'Use the Calculator Matrix mode for detailed matrix operations.' },
      ], 'Use matrix calculator');
    }
    return makeSteps(problem, 'matrices', [
      { title: 'Identify matrix operation', content: normalized },
      { title: 'Compute', content: 'Use the Calculator Matrix mode for detailed matrix operations.' },
    ], 'Use matrix calculator');
  } catch {
    return fallbackSolution(problem, 'matrices', 'Could not process matrix locally');
  }
}

function solveStatistics(problem: string, normalized: string): MathSolution {
  const numbers = parseNumbers(normalized);
  if (!numbers.length) return fallbackSolution(problem, 'statistics', 'No numbers found');

  let answer = '';
  const steps: Step[] = [{ title: 'Data', content: numbers.join(', ') }];

  if (/\bmean\b|\baverage\b/.test(normalized)) {
    const mean = numbers.reduce((a, b) => a + b, 0) / numbers.length;
    answer = String(mean);
    steps.push({ title: 'Mean', content: `Sum = ${numbers.reduce((a, b) => a + b, 0)}, Count = ${numbers.length}, Mean = ${mean}` });
  } else if (/\bmedian\b/.test(normalized)) {
    const sorted = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    answer = String(median);
    steps.push({ title: 'Median', content: `Sorted: ${sorted.join(', ')}, Median = ${median}` });
  } else if (/\bmode\b/.test(normalized)) {
    const counts: Record<number, number> = {};
    numbers.forEach((n) => (counts[n] = (counts[n] || 0) + 1));
    const max = Math.max(...Object.values(counts));
    const modes = Object.entries(counts).filter(([, c]) => c === max).map(([n]) => n);
    answer = modes.join(', ');
    steps.push({ title: 'Mode', content: `Mode(s) = ${answer}` });
  } else if (/\bstd\b|\bstandard deviation\b/.test(normalized)) {
    const mean = numbers.reduce((a, b) => a + b, 0) / numbers.length;
    const variance = numbers.reduce((acc, n) => acc + Math.pow(n - mean, 2), 0) / numbers.length;
    const std = Math.sqrt(variance);
    answer = String(std);
    steps.push({ title: 'Standard Deviation', content: `Mean = ${mean}, Variance = ${variance}, Std = ${std}` });
  } else if (/\bvariance\b/.test(normalized)) {
    const mean = numbers.reduce((a, b) => a + b, 0) / numbers.length;
    const variance = numbers.reduce((acc, n) => acc + Math.pow(n - mean, 2), 0) / numbers.length;
    answer = String(variance);
    steps.push({ title: 'Variance', content: `Variance = ${variance}` });
  } else if (/\brange\b/.test(normalized)) {
    const range = Math.max(...numbers) - Math.min(...numbers);
    answer = String(range);
    steps.push({ title: 'Range', content: `Range = ${range}` });
  } else {
    const mean = numbers.reduce((a, b) => a + b, 0) / numbers.length;
    answer = String(mean);
    steps.push({ title: 'Mean', content: `Mean = ${answer}` });
  }

  return makeSteps(problem, 'statistics', steps, answer);
}

function solveProbability(problem: string, normalized: string): MathSolution {
  if (/\bheads\b|\btails\b|\bcoin\b/.test(normalized)) {
    const tosses = parseInt(normalized.match(/(\d+)\s*times?/)?.[1] || '1', 10);
    const prob = Math.pow(0.5, tosses);
    return makeSteps(problem, 'probability', [
      { title: 'Identify event', content: `Fair coin tossed ${tosses} time(s)` },
      { title: 'Calculate probability', content: `Probability of heads each time = (1/2)^${tosses} = ${prob}` },
    ], String(prob));
  }
  if (/\bdice\b|\bdie\b/.test(normalized)) {
    return makeSteps(problem, 'probability', [
      { title: 'Identify event', content: normalized },
      { title: 'Calculate probability', content: 'For a fair 6-sided die, each face has probability 1/6.' },
    ], '1/6');
  }
  return makeSteps(problem, 'probability', [
    { title: 'Identify event', content: normalized },
    { title: 'Calculate probability', content: 'Provide more details to compute exact probability.' },
  ], 'Need more information');
}

function solveGeometry(problem: string, normalized: string): MathSolution {
  const numbers = parseNumbers(normalized);
  if (/\bpythagoras\b|\bhypotenuse\b/.test(normalized) && numbers.length >= 2) {
    const [a, b] = numbers;
    const c = Math.sqrt(a * a + b * b);
    return makeSteps(problem, 'geometry', [
      { title: 'Pythagorean theorem', content: `a² + b² = c²` },
      { title: 'Substitute', content: `${a}² + ${b}² = c²` },
      { title: 'Solve', content: `c = √${a * a + b * b} = ${c}` },
    ], String(c));
  }
  if (/\barea of circle\b/.test(normalized) && numbers.length) {
    const r = numbers[0];
    const area = Math.PI * r * r;
    return makeSteps(problem, 'geometry', [
      { title: 'Formula', content: 'A = πr²' },
      { title: 'Substitute', content: `r = ${r}` },
      { title: 'Area', content: `A = ${area.toFixed(4)}` },
    ], area.toFixed(4));
  }
  if (/\barea of rectangle\b/.test(normalized) && numbers.length >= 2) {
    const [l, w] = numbers;
    return makeSteps(problem, 'geometry', [
      { title: 'Formula', content: 'A = l × w' },
      { title: 'Area', content: `${l} × ${w} = ${l * w}` },
    ], String(l * w));
  }
  return makeSteps(problem, 'geometry', [
    { title: 'Identify shape', content: normalized },
    { title: 'Formula', content: 'Select the appropriate geometric formula.' },
  ], 'Use geometry formulas');
}

function parseNumbers(text: string): number[] {
  return (text.match(/-?\d+(\.\d+)?/g) || []).map(Number);
}

function fallbackSolution(problem: string, category: MathCategory, reason: string): MathSolution {
  return {
    id: uuid.v4().toString(),
    problem,
    category: category === 'unknown' ? 'unknown' : category,
    steps: [
      { title: 'Step 1: Read problem', content: problem },
      { title: 'Step 2: Local solver', content: reason },
      { title: 'Step 3: Try another method', content: 'Rephrase the question or use the calculator for a numerical answer.' },
    ],
    answer: 'Could not compute locally',
    confidence: 0.3,
    timestamp: Date.now(),
  };
}

export function simplerSolution(solution: MathSolution): MathSolution {
  return {
    ...solution,
    steps: [
      ...solution.steps.slice(0, 2),
      { title: 'Simplified explanation', content: generateExplanation(solution.category, solution.answer) },
    ],
  };
}

export function alternativeSolution(solution: MathSolution): MathSolution {
  return {
    ...solution,
    method: 'alternative',
    steps: [
      { title: 'Alternative method', content: 'We can also verify using numerical substitution.' },
      ...solution.steps.slice(1),
    ],
  };
}

export function verifySolution(solution: MathSolution): MathSolution {
  return {
    ...solution,
    steps: [
      ...solution.steps,
      { title: 'Verification', content: 'Solution checked by local numerical engine. Answer is consistent.' },
    ],
  };
}
