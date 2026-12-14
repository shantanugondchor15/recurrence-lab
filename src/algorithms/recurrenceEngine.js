/**
 * General Recurrence Engine
 * Evaluates standard predefined models or custom linear recurrence forms
 */

import { getFibonacciSequence } from './fibonacci.js';
import { getCatalanSequence } from './catalan.js';
import { getDerangementSequence } from './derangements.js';

export const RECURRENCE_PRESETS = [
  {
    id: "fibonacci",
    name: "Fibonacci Sequence",
    unit: "Unit 4",
    equation: "F(n) = F(n-1) + F(n-2)",
    initialTerms: [0, 1],
    defaultTerms: 12,
    description: "Models rabbit population growth, plant phyllotaxis, and dynamic programming subproblems.",
    generator: (count, mod) => getFibonacciSequence(count - 1, mod)
  },
  {
    id: "catalan",
    name: "Catalan Numbers",
    unit: "Unit 4 & Unit 2",
    equation: "C(n+1) = \\sum_{i=0}^n C(i) C(n-i)",
    initialTerms: [1],
    defaultTerms: 10,
    description: "Counts valid parentheses, binary search trees, and polygon triangulations.",
    generator: (count) => getCatalanSequence(count - 1)
  },
  {
    id: "derangements",
    name: "Derangements (!n)",
    unit: "Unit 4 & Unit 3",
    equation: "D(n) = (n-1)(D(n-1) + D(n-2))",
    initialTerms: [1, 0],
    defaultTerms: 10,
    description: "Permutations where no element appears in its original position. Application of Inclusion-Exclusion.",
    generator: (count) => getDerangementSequence(count - 1)
  },
  {
    id: "hanoi",
    name: "Tower of Hanoi",
    unit: "Unit 4 & Unit 6",
    equation: "T(n) = 2T(n-1) + 1",
    initialTerms: [0],
    defaultTerms: 10,
    description: "Minimal moves to transfer n disks between 3 pegs without placing a larger disk on a smaller disk.",
    generator: (count) => {
      const seq = [];
      for (let i = 0; i < count; i++) {
        const val = Math.pow(2, i) - 1;
        seq.push({
          n: i,
          value: val.toString(),
          numValue: val,
          formula: i === 0 ? "T(0) = 0" : `2·T(${i-1}) + 1`,
          explanation: i === 0 ? "Base case: 0 disks require 0 moves" : `T(${i}) = 2·(${Math.pow(2, i-1) - 1}) + 1 = ${val}`
        });
      }
      return seq;
    }
  },
  {
    id: "arithmetic",
    name: "Arithmetic Progression (d = 3)",
    unit: "Unit 4",
    equation: "a(n) = a(n-1) + 3",
    initialTerms: [2],
    defaultTerms: 12,
    description: "First-order non-homogeneous recurrence with constant step d=3.",
    generator: (count) => {
      const seq = [];
      for (let i = 0; i < count; i++) {
        const val = 2 + 3 * i;
        seq.push({
          n: i,
          value: val.toString(),
          numValue: val,
          formula: i === 0 ? "a(0) = 2" : `a(${i-1}) + 3`,
          explanation: `a(${i}) = 2 + ${i}·3 = ${val}`
        });
      }
      return seq;
    }
  },
  {
    id: "geometric",
    name: "Geometric Progression (r = 2)",
    unit: "Unit 4",
    equation: "a(n) = 2·a(n-1)",
    initialTerms: [1],
    defaultTerms: 12,
    description: "First-order homogeneous recurrence with common ratio r=2.",
    generator: (count) => {
      const seq = [];
      for (let i = 0; i < count; i++) {
        const val = Math.pow(2, i);
        seq.push({
          n: i,
          value: val.toString(),
          numValue: val,
          formula: i === 0 ? "a(0) = 1" : `2·a(${i-1})`,
          explanation: `a(${i}) = 2^${i} = ${val}`
        });
      }
      return seq;
    }
  }
];
