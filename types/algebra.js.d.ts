declare module 'algebra.js' {
  export class Expression {
    constructor(variable?: string | number);
    add(expression: Expression | Fraction): Expression;
    subtract(expression: Expression | Fraction): Expression;
    multiply(expression: Expression | Fraction): Expression;
    divide(expression: Expression | Fraction): Expression;
    pow(n: number): Expression;
    eval(values: Record<string, number>): number;
    toString(): string;
  }

  export class Equation {
    constructor(lhs: Expression, rhs: Expression);
    solveFor(variable: string): Fraction[] | number[];
    toString(): string;
  }

  export class Fraction {
    constructor(numerator: number, denominator: number);
    reduce(): Fraction;
    toString(): string;
    valueOf(): number;
  }
}
