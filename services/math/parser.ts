import * as math from 'mathjs';

export function normalizeInput(input: string): string {
  return input
    .toLowerCase()
    .replace(/[−]/g, '-')
    .replace(/[×]/g, '*')
    .replace(/[÷]/g, '/')
    .replace(/\s+/g, ' ')
    .replace(/\bof\b/g, '*')
    .replace(/\bsquared\b/g, '^2')
    .replace(/\bcubed\b/g, '^3')
    .replace(/\bsquare root of\b/g, 'sqrt(')
    .replace(/\bcube root of\b/g, 'cbrt(')
    .replace(/\bpercent\b/g, '%')
    .replace(/\bpi\b/g, 'pi')
    .replace(/\bdegrees?\b/g, 'deg')
    .replace(/\bplus\b/g, '+')
    .replace(/\bminus\b/g, '-')
    .replace(/\btimes\b/g, '*')
    .replace(/\bdivided by\b/g, '/')
    .replace(/\bequals?\b/g, '=')
    .replace(/x squared/g, 'x^2')
    .replace(/x cubed/g, 'x^3')
    .replace(/(\d)\s*x\s*\^?\s*(\d)/g, '$1*x^$2')
    .replace(/(\d)x\b/g, '$1*x')
    .replace(/(\d)\(/g, '$1*(')
    .replace(/\)(\d)/g, ')*$1')
    .replace(/\)\(/g, ')*(')
    .replace(/sqrt\(([^)]+)\)/g, 'sqrt($1)')
    .replace(/(\d+)%/g, '($1/100)')
    .replace(/\bkm to m\b/g, 'km in m')
    .replace(/\bcm to m\b/g, 'cm in m')
    .replace(/\bmm to m\b/g, 'mm in m')
    .replace(/\bm to km\b/g, 'm in km')
    .replace(/\bkg to g\b/g, 'kg in g')
    .replace(/\bg to kg\b/g, 'g in kg')
    .replace(/\bmiles? to km\b/g, 'mi in km')
    .replace(/\bkm to miles?\b/g, 'km in mi')
    .trim();
}

export function isEquation(expr: string): boolean {
  return expr.includes('=') && expr.split('=').length === 2;
}

export function isInequality(expr: string): boolean {
  return /[<>]|>=|<=/.test(expr) && !expr.includes('=');
}

export function isUnitConversion(input: string): boolean {
  return /\b(in|to|convert)\b/.test(input) && /\b(m|km|cm|mm|kg|g|lb|oz|mi|ft|in)\b/.test(input);
}

export function isMatrixInput(input: string): boolean {
  return /matrix|det|determinant|\[\s*\[/.test(input.toLowerCase());
}

export function safeEvaluate(expr: string): number {
  try {
    const scope = {};
    const compiled = math.compile(expr);
    return Number(compiled.evaluate(scope));
  } catch {
    throw new Error('Could not evaluate expression');
  }
}

export function simplifyExpression(expr: string): string {
  try {
    return math.simplify(expr).toString();
  } catch {
    return expr;
  }
}

export function derivative(expr: string, variable = 'x'): string {
  try {
    return math.derivative(expr, variable).toString();
  } catch {
    throw new Error('Could not compute derivative');
  }
}

export function integral(expr: string, variable = 'x'): string {
  try {
    // mathjs does not have symbolic integration; use numerical approximation at 0 for display
    return `Unable to symbolically integrate "${expr}" locally. Numerical integration is available in the calculator.`;
  } catch {
    throw new Error('Could not compute integral');
  }
}
