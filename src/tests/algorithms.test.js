import { describe, it, expect } from 'vitest';
import { getFibonacciIterative, getFibonacciSequence } from '../algorithms/fibonacci.js';
import { getHanoiMinMoves, generateHanoiMoves, validateHanoiMove } from '../algorithms/towerOfHanoi.js';
import { getCatalanNumber, getCatalanSequence } from '../algorithms/catalan.js';
import { getDerangement, getDerangementSequence } from '../algorithms/derangements.js';
import { getPartitionCountDP, generatePartitions } from '../algorithms/partitions.js';
import { solveSecondOrderHomogeneous, generateLinearSequence } from '../algorithms/linearRecurrence.js';

describe('Fibonacci Algorithm Tests', () => {
  it('computes correct Fibonacci values: F(0)=0, F(1)=1, F(5)=5, F(10)=55', () => {
    expect(getFibonacciIterative(0)).toBe(0n);
    expect(getFibonacciIterative(1)).toBe(1n);
    expect(getFibonacciIterative(5)).toBe(5n);
    expect(getFibonacciIterative(10)).toBe(55n);
  });

  it('handles modular arithmetic for Fibonacci', () => {
    // F(10) = 55 mod 10 = 5
    expect(getFibonacciIterative(10, 10)).toBe(5n);
  });
});

describe('Tower of Hanoi Tests', () => {
  it('calculates minimum moves T(1)=1, T(2)=3, T(3)=7, T(4)=15', () => {
    expect(getHanoiMinMoves(1)).toBe(1n);
    expect(getHanoiMinMoves(2)).toBe(3n);
    expect(getHanoiMinMoves(3)).toBe(7n);
    expect(getHanoiMinMoves(4)).toBe(15n);
  });

  it('generates moves obeying legal disk placement rules', () => {
    const n = 3;
    const moves = generateHanoiMoves(n, 'A', 'C', 'B');
    expect(moves.length).toBe(7);

    // Simulate pegs and verify no larger disk is placed on smaller disk
    const pegs = { A: [3, 2, 1], B: [], C: [] };
    for (const move of moves) {
      const check = validateHanoiMove(pegs, move.disk, move.from, move.to);
      expect(check.valid).toBe(true);
      pegs[move.from].pop();
      pegs[move.to].push(move.disk);
    }
    expect(pegs.C).toEqual([3, 2, 1]);
    expect(pegs.A.length).toBe(0);
    expect(pegs.B.length).toBe(0);
  });
});

describe('Catalan Numbers Tests', () => {
  it('calculates C(0)=1, C(1)=1, C(2)=2, C(3)=5, C(4)=14', () => {
    expect(getCatalanNumber(0)).toBe(1n);
    expect(getCatalanNumber(1)).toBe(1n);
    expect(getCatalanNumber(2)).toBe(2n);
    expect(getCatalanNumber(3)).toBe(5n);
    expect(getCatalanNumber(4)).toBe(14n);
  });
});

describe('Derangements Tests', () => {
  it('calculates D(0)=1, D(1)=0, D(2)=1, D(3)=2, D(4)=9', () => {
    expect(getDerangement(0)).toBe(1n);
    expect(getDerangement(1)).toBe(0n);
    expect(getDerangement(2)).toBe(1n);
    expect(getDerangement(3)).toBe(2n);
    expect(getDerangement(4)).toBe(9n);
  });
});

describe('Integer Partitions Tests', () => {
  it('calculates p(0)=1, p(1)=1, p(2)=2, p(3)=3, p(4)=5', () => {
    expect(getPartitionCountDP(0)).toBe(1n);
    expect(getPartitionCountDP(1)).toBe(1n);
    expect(getPartitionCountDP(2)).toBe(2n);
    expect(getPartitionCountDP(3)).toBe(3n);
    expect(getPartitionCountDP(4)).toBe(5n);
  });

  it('generates exact partitions for n=4', () => {
    const parts = generatePartitions(4);
    expect(parts.length).toBe(5);
    // [4], [3,1], [2,2], [2,1,1], [1,1,1,1]
  });
});

describe('Linear Recurrence Solver Tests', () => {
  it('solves a(n) = 5a(n-1) - 6a(n-2) with a(0)=2, a(1)=5 -> a(n) = 2^n + 3^n', () => {
    const solution = solveSecondOrderHomogeneous(5, -6, 2, 5);
    expect(solution.type).toBe('distinct_real');
    expect(solution.roots.sort()).toEqual([2, 3]);
    
    // Test evaluated closed form against sequence
    expect(Math.round(solution.evaluate(0))).toBe(2);
    expect(Math.round(solution.evaluate(1))).toBe(5);
    expect(Math.round(solution.evaluate(2))).toBe(13); // 2^2 + 3^2 = 4 + 9 = 13
    expect(Math.round(solution.evaluate(3))).toBe(35); // 2^3 + 3^3 = 8 + 27 = 35
    expect(Math.round(solution.evaluate(4))).toBe(97); // 2^4 + 3^4 = 16 + 81 = 97
  });

  it('generates sequence recursively: a(0)=2, a(1)=5, a(2)=13, a(3)=35, a(4)=97', () => {
    const gen = generateLinearSequence([5, -6], [2, 5], 5);
    expect(gen.sequence).toEqual([2, 5, 13, 35, 97]);
  });
});
