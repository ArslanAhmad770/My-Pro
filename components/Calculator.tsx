import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TText, TView } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { AnimatedButton } from './AnimatedButton';
import { evaluate, parse, sqrt, mean, median, std, det, inv, matrix, add, multiply, subtract, divide, fraction } from 'mathjs';
import { formatNumber } from '../utils/format';
import { CalculatorMode } from '../types';

const modes: CalculatorMode[] = ['basic', 'scientific', 'fractions', 'percentage', 'equation', 'matrix', 'statistics', 'geometry', 'converter'];

interface CalculatorProps {
  initialMode?: CalculatorMode;
  onResult?: (text: string) => void;
}

export function Calculator({ initialMode = 'basic', onResult }: CalculatorProps) {
  const { theme } = useTheme();
  const [mode, setMode] = useState<CalculatorMode>(initialMode);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const press = useCallback((key: string) => {
    setError('');
    if (key === 'AC') {
      setInput('');
      setOutput('');
    } else if (key === '⌫') {
      setInput((p) => p.slice(0, -1));
    } else if (key === '=') {
      try {
        let result = '';
        if (mode === 'fractions') {
          const f = fraction(input);
          result = `${f.n}/${f.d}`;
        } else if (mode === 'percentage') {
          result = String(evaluate(input.replace(/%/g, '/100')));
        } else if (mode === 'statistics') {
          const nums = input.split(',').map(Number).filter((n) => !isNaN(n));
          result = `mean=${formatNumber(mean(nums))}, median=${median(nums)}, std=${formatNumber(std(nums))}`;
        } else if (mode === 'matrix') {
          result = 'Use semicolon rows and comma cols. e.g. 1,2;3,4';
          const rows = input.split(';').map((r) => r.split(',').map(Number));
          const m = matrix(rows);
          result = `det=${formatNumber(det(m))}`;
        } else if (mode === 'geometry') {
          result = handleGeometry(input);
        } else if (mode === 'converter') {
          result = handleConversion(input);
        } else {
          result = String(evaluate(input));
        }
        setOutput(result);
        onResult?.(result);
      } catch (err) {
        setError('Invalid input');
      }
    } else {
      setInput((p) => p + key);
    }
  }, [input, mode, onResult]);

  const basicKeys = ['AC', '⌫', '%', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', 'π', '='];
  const scientificKeys = ['AC', '⌫', '(', ')', 'sin', 'cos', 'tan', 'log', 'ln', 'sqrt', '^', 'π', 'e', '7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '+', '='];

  const keys = mode === 'basic' ? basicKeys : mode === 'scientific' ? scientificKeys : ['AC', '⌫', ',', ';', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/', '=', '(', ')', 'π', 'e', 'sqrt', '^'];

  return (
    <TView style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.modeBar}>
        {modes.map((m) => (
          <AnimatedButton
            key={m}
            title={m.charAt(0).toUpperCase() + m.slice(1)}
            onPress={() => { setMode(m); setInput(''); setOutput(''); setError(''); }}
            variant={mode === m ? 'primary' : 'ghost'}
            style={styles.modeBtn}
          />
        ))}
      </ScrollView>

      <TView style={[styles.display, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <TText style={[styles.input, { color: theme.textMuted }]}>{input || '0'}</TText>
        <TText style={[styles.output, { color: theme.text }]}>{output || error || ' '}</TText>
      </TView>

      <TText style={[styles.hint, { color: theme.textMuted }]}>
        {mode === 'fractions' ? 'Enter a decimal to convert to fraction' : mode === 'matrix' ? 'Rows separated by ; values by ,' : mode === 'converter' ? 'e.g. 5 km in m' : mode === 'geometry' ? 'e.g. area circle 5' : ''}
      </TText>

      <View style={styles.keypad}>
        {keys.map((k) => {
          const isOp = ['+', '-', '*', '/', '=', '%', '^'].includes(k);
          const isClear = k === 'AC';
          return (
            <AnimatedButton
              key={k}
              title={k}
              onPress={() => press(k)}
              variant={isClear ? 'secondary' : isOp ? 'primary' : 'ghost'}
              style={styles.key}
            />
          );
        })}
      </View>
    </TView>
  );
}

function handleGeometry(input: string): string {
  const nums = (input.match(/-?\d+(\.\d+)?/g) || []).map(Number);
  if (/circle/.test(input)) {
    const r = nums[0] || 0;
    return `A=${formatNumber(Math.PI * r * r)}, C=${formatNumber(2 * Math.PI * r)}`;
  }
  if (/rectangle/.test(input) && nums.length >= 2) {
    return `A=${nums[0] * nums[1]}, P=${2 * (nums[0] + nums[1])}`;
  }
  if (/triangle/.test(input) && nums.length >= 2) {
    return `A=${0.5 * nums[0] * nums[1]}`;
  }
  if (/pythagoras/.test(input) && nums.length >= 2) {
    return `c=${formatNumber(Math.sqrt(nums[0] ** 2 + nums[1] ** 2))}`;
  }
  return 'Try: circle 5, rectangle 4 6, triangle 5 4, pythagoras 3 4';
}

function handleConversion(input: string): string {
  try {
    return String(evaluate(input));
  } catch {
    return 'Try: 5 km in m, 100 cm in m, 2 kg in g';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  modeBar: {
    paddingBottom: 12,
  },
  modeBtn: {
    marginRight: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  display: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  input: {
    fontSize: 24,
    minHeight: 32,
  },
  output: {
    fontSize: 36,
    fontWeight: '700',
    marginTop: 8,
  },
  hint: {
    fontSize: 12,
    marginBottom: 12,
    textAlign: 'center',
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  key: {
    width: '23%',
    aspectRatio: 1,
    marginBottom: 8,
    paddingHorizontal: 0,
  },
});
