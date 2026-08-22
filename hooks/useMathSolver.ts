import { useState, useCallback } from 'react';
import { MathSolution, SolveOptions } from '../types';
import { solveMath, simplerSolution, alternativeSolution, verifySolution } from '../services/math/engine';
import { addHistory } from '../services/storage/history';
import { incrementProblemsSolved } from '../services/storage/user';

export function useMathSolver() {
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState<MathSolution | null>(null);
  const [error, setError] = useState<string | null>(null);

  const solve = useCallback(async (input: string, options?: SolveOptions) => {
    setLoading(true);
    setError(null);
    try {
      await new Promise((res) => setTimeout(res, 900)); // premium thinking animation
      const result = solveMath(input, options);
      setSolution(result);
      await addHistory(result);
      await incrementProblemsSolved(true);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const explainAgain = useCallback(async (s: MathSolution) => {
    return s; // return same solution (UI re-renders)
  }, []);

  const simpler = useCallback((s: MathSolution) => {
    const updated = simplerSolution(s);
    setSolution(updated);
    return updated;
  }, []);

  const anotherMethod = useCallback((s: MathSolution) => {
    const updated = alternativeSolution(s);
    setSolution(updated);
    return updated;
  }, []);

  const verify = useCallback((s: MathSolution) => {
    const updated = verifySolution(s);
    setSolution(updated);
    return updated;
  }, []);

  return { solve, solution, setSolution, loading, error, explainAgain, simpler, anotherMethod, verify };
}
