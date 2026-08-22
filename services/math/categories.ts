import { MathCategory } from '../../types';

const keywords: Record<MathCategory, string[]> = {
  'arithmetic': ['add', 'sum', 'subtract', 'difference', 'multiply', 'product', 'divide', 'quotient', 'what is', 'calculate', 'compute', 'find', 'value of'],
  'fractions': ['fraction', 'numerator', 'denominator', 'simplify fraction', 'reduce fraction'],
  'percentages': ['percent', 'percentage', '%', 'of'],
  'ratios': ['ratio', 'proportion', 'proportional'],
  'algebra': ['algebra', 'expression', 'expand', 'simplify', 'factor', 'variable'],
  'linear-equations': ['linear equation', 'solve for x', 'linear'],
  'quadratic-equations': ['quadratic', 'x^2', 'x²', 'parabola', 'discriminant'],
  'polynomials': ['polynomial', 'polynomials', 'degree'],
  'factorization': ['factor', 'factorize', 'factors of'],
  'inequalities': ['inequality', 'inequalities', 'greater than', 'less than', '≥', '≤', '>', '<'],
  'systems': ['system of equations', 'simultaneous', 'two equations', 'system'],
  'geometry': ['area', 'perimeter', 'volume', 'triangle', 'circle', 'rectangle', 'square', 'pythagoras', 'hypotenuse', 'angle', 'polygon'],
  'trigonometry': ['sin', 'cos', 'tan', 'csc', 'sec', 'cot', 'trig', 'trigonometry', 'angle', 'radian', 'degree'],
  'calculus': ['calculus', 'limit', 'continuous', 'differentiate', 'integrate', 'function'],
  'limits': ['limit', 'approaches', 'lim'],
  'derivatives': ['derivative', 'differentiate', 'rate of change', 'slope', "\u2032", 'dy/dx'],
  'integrals': ['integral', 'integrate', 'area under curve', '∫'],
  'statistics': ['mean', 'median', 'mode', 'average', 'standard deviation', 'variance', 'range', 'statistics'],
  'probability': ['probability', 'chance', 'odds', 'coin', 'dice', 'deck', 'random', 'outcome'],
  'matrices': ['matrix', 'matrices', 'determinant', 'inverse matrix', 'transpose'],
  'vectors': ['vector', 'vectors', 'magnitude', 'direction', 'dot product', 'cross product'],
  'complex-numbers': ['complex number', 'imaginary', 'i', 'real part', 'modulus'],
  'logarithms': ['log', 'ln', 'logarithm', 'base'],
  'exponents': ['exponent', 'power', '^', 'raise to', 'root'],
  'number-theory': ['prime', 'factorial', 'gcd', 'lcm', 'divisible', 'modulo', 'remainder'],
  'unit-conversion': ['convert', 'in', 'to', 'unit', 'km', 'miles', 'kg', 'pounds', 'cm'],
  'unknown': [],
};

export function detectCategory(input: string): MathCategory {
  const lower = input.toLowerCase();
  const scores: Record<string, number> = {};
  for (const [cat, words] of Object.entries(keywords)) {
    scores[cat] = words.filter((w) => lower.includes(w.toLowerCase())).length;
  }
  const [best] = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  if (best && best[1] > 0) return best[0] as MathCategory;
  if (/\bsin\b|\bcos\b|\btan\b/.test(lower)) return 'trigonometry';
  if (/[a-z]\s*=/.test(lower)) return 'algebra';
  if (/[a-z]\^2/.test(lower)) return 'quadratic-equations';
  if (/\d+\s*\%|\bpercent\b/.test(lower)) return 'percentages';
  if (/\bfactor\b/.test(lower)) return 'factorization';
  if (/\bmean\b|\bmedian\b|\bmode\b|\baverage\b/.test(lower)) return 'statistics';
  if (/\bprobability\b|\bchance\b/.test(lower)) return 'probability';
  if (/\bconvert\b|\bto\b/.test(lower)) return 'unit-conversion';
  if (/[\+\-\*\/\^]/.test(lower)) return 'arithmetic';
  return 'unknown';
}
