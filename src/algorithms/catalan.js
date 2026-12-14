/**
 * Catalan Numbers
 * C(0) = 1, C(n) = (1 / (n+1)) * (2n choose n)
 * Recurrence: C(n+1) = \sum_{i=0}^n C(i) C(n-i)
 */

export function factorialBigInt(n) {
  let res = 1n;
  for (let i = 2n; i <= BigInt(n); i++) res *= i;
  return res;
}

export function combinationsBigInt(n, k) {
  if (k < 0 || k > n) return 0n;
  if (k === 0 || k === n) return 1n;
  let num = 1n;
  let den = 1n;
  const bigK = BigInt(k);
  const bigN = BigInt(n);
  const m = bigK < bigN - bigK ? bigK : bigN - bigK;
  for (let i = 1n; i <= m; i++) {
    num *= (bigN - i + 1n);
    den *= i;
  }
  return num / den;
}

export function getCatalanNumber(n) {
  if (n < 0) throw new Error("Index must be non-negative");
  if (n === 0) return 1n;
  const bigN = BigInt(n);
  const c2n_n = combinationsBigInt(2 * n, n);
  return c2n_n / (bigN + 1n);
}

export function getCatalanSequence(limit) {
  const seq = [];
  for (let i = 0; i <= limit; i++) {
    const val = getCatalanNumber(i);
    let explanation = `C(${i}) = (1 / ${i+1}) * (${2*i} choose ${i}) = ${val}`;
    if (i === 0) explanation = "Base case: C(0) = 1";
    seq.push({
      n: i,
      value: val.toString(),
      numValue: Number(val),
      explanation
    });
  }
  return seq;
}

/**
 * Generate all balanced parentheses strings of length 2n
 */
export function generateBalancedParentheses(n) {
  if (n <= 0) return [""];
  if (n > 6) return []; // safe limit
  const results = [];

  function backtrack(s, open, close) {
    if (s.length === 2 * n) {
      results.push(s);
      return;
    }
    if (open < n) backtrack(s + "(", open + 1, close);
    if (close < open) backtrack(s + ")", open, close + 1);
  }

  backtrack("", 0, 0);
  return results;
}

/**
 * Generate binary tree structures for Catalan number n
 */
export function generateBinaryTrees(n) {
  if (n <= 0) return [{ label: "empty" }];
  if (n > 4) return []; // Keep small for rendering
  
  function buildTrees(count) {
    if (count === 0) return [null];
    const trees = [];
    for (let left = 0; left < count; left++) {
      const right = count - 1 - left;
      const leftSubtrees = buildTrees(left);
      const rightSubtrees = buildTrees(right);
      for (const l of leftSubtrees) {
        for (const r of rightSubtrees) {
          trees.push({
            id: Math.random().toString(36).substring(2, 9),
            left: l,
            right: r
          });
        }
      }
    }
    return trees;
  }

  return buildTrees(n);
}
