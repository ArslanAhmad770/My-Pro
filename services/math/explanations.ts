import { MathCategory } from '../../types';

export function generateExplanation(category: MathCategory, answer: string): string {
  const map: Record<string, string> = {
    arithmetic: 'Arithmetic is the foundation of math. We combine numbers using the correct order of operations.',
    fractions: 'Fractions represent parts of a whole. Simplify by dividing numerator and denominator by their greatest common divisor.',
    percentages: 'Percentages are ratios out of 100. Convert "%" to a decimal by dividing by 100, then multiply.',
    ratios: 'Ratios compare two quantities. Keep units consistent and reduce like a fraction.',
    algebra: 'Algebra uses variables to represent unknown values. Keep the equation balanced by doing the same operation to both sides.',
    'linear-equations': 'Linear equations form straight lines. Isolate the variable step by step.',
    'quadratic-equations': 'Quadratic equations have a squared variable. They can have two solutions, one solution, or none.',
    polynomials: 'Polynomials are sums of powers of a variable. Combine like terms and factor when possible.',
    factorization: 'Factorization rewrites an expression as a product of simpler expressions.',
    inequalities: 'Inequalities show a range of values. Flip the inequality sign when multiplying or dividing by a negative number.',
    systems: 'Systems of equations involve multiple equations. Solve them together to find shared values.',
    geometry: 'Geometry deals with shapes, sizes, and properties of space. Use the correct formula for the shape.',
    trigonometry: 'Trigonometry studies triangles and angles. Remember SOH CAH TOA for right triangles.',
    calculus: 'Calculus studies change and accumulation. Derivatives measure rates of change; integrals measure accumulation.',
    limits: 'Limits describe the value a function approaches as the input gets close to a point.',
    derivatives: 'Derivatives tell us how fast a function changes at any point.',
    integrals: 'Integrals calculate the total accumulation or area under a curve.',
    statistics: 'Statistics summarizes data. Mean, median, and mode describe the center of a dataset.',
    probability: 'Probability measures how likely an event is. It ranges from 0 (impossible) to 1 (certain).',
    matrices: 'Matrices are arrays of numbers used to organize data and solve systems.',
    vectors: 'Vectors have magnitude and direction. Add them component by component.',
    'complex-numbers': 'Complex numbers include a real part and an imaginary part (i = √-1).',
    logarithms: 'Logarithms are the inverse of exponents. They answer "how many times to multiply?"',
    exponents: 'Exponents show repeated multiplication. Negative exponents mean reciprocal.',
    'number-theory': 'Number theory explores properties of integers, like primes, factors, and remainders.',
    'unit-conversion': 'Unit conversion changes a measurement from one unit to another using a conversion factor.',
    unknown: 'We are analyzing this problem. Try rephrasing with a clear equation.',
  };
  return map[category] || map.unknown;
}

export function explainStep(category: MathCategory, step: number): string {
  const ideas = [
    'Read the problem carefully and identify the quantities.',
    'Choose the correct operation or formula.',
    'Perform the calculation one step at a time.',
    'Check the result by substituting back or using a related method.',
  ];
  return ideas[step % ideas.length];
}
