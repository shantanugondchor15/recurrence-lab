/**
 * Derangements (Subfactorial !n)
 * D(0) = 1, D(1) = 0
 * Recurrence: D(n) = (n-1) * (D(n-1) + D(n-2))
 * Also: D(n) = n*D(n-1) + (-1)^n
 * Approximation: round(n! / e)
 */

import { factorialBigInt } from './catalan.js';

export function getDerangement(n) {
  if (n < 0) throw new Error("Index must be non-negative");
  if (n === 0) return 1n;
  if (n === 1) return 0n;

  let d0 = 1n;
  let d1 = 0n;
  for (let i = 2; i <= n; i++) {
    const cur = BigInt(i - 1) * (d1 + d0);
    d0 = d1;
    d1 = cur;
  }
  return d1;
}

export function getDerangementSequence(limit) {
  const seq = [];
  for (let i = 0; i <= limit; i++) {
    const val = getDerangement(i);
    let approx = null;
    if (i >= 1 && i <= 20) {
      const fact = Number(factorialBigInt(i));
      approx = Math.round(fact / Math.E);
    }
    
    let explanation = `D(${i}) = (${i}-1) * (D(${i-1}) + D(${i-2})) = ${val}`;
    if (i === 0) explanation = "Base case: D(0) = 1 (empty permutation vacuously deranged)";
    if (i === 1) explanation = "Base case: D(1) = 0 (1 element must stay in place 1)";

    seq.push({
      n: i,
      value: val.toString(),
      numValue: Number(val),
      approx: approx !== null ? approx.toString() : "N/A",
      explanation
    });
  }
  return seq;
}

/**
 * Generate all permutations and check derangements for small n (n <= 5)
 */
export function generatePermutationsAndDerangements(n) {
  if (n < 1 || n > 5) return { all: [], derangements: [] };
  const arr = Array.from({ length: n }, (_, i) => i + 1);
  const all = [];
  const derangements = [];

  function permute(curr, remaining) {
    if (remaining.length === 0) {
      all.push(curr);
      const isDerangement = curr.every((val, idx) => val !== idx + 1);
      if (isDerangement) {
        derangements.push(curr);
      }
      return;
    }
    for (let i = 0; i < remaining.length; i++) {
      permute([...curr, remaining[i]], [...remaining.slice(0, i), ...remaining.slice(i + 1)]);
    }
  }

  permute([], arr);
  return { all, derangements };
}
