/**
 * Fibonacci Sequence Algorithms
 * F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2)
 */

export function getFibonacciIterative(n, mod = null) {
  if (n < 0) throw new Error("Index must be non-negative");
  if (n === 0) return 0n;
  if (n === 1) return 1n;

  let a = 0n;
  let b = 1n;
  const bigMod = mod !== null && mod !== undefined && mod !== '' ? BigInt(mod) : null;

  for (let i = 2; i <= n; i++) {
    let c = a + b;
    if (bigMod && bigMod > 0n) {
      c = c % bigMod;
    }
    a = b;
    b = c;
  }
  return b;
}

export function getFibonacciSequence(limit, mod = null) {
  if (limit < 0) return [];
  const seq = [];
  for (let i = 0; i <= limit; i++) {
    const val = getFibonacciIterative(i, mod);
    seq.push({
      n: i,
      value: val.toString(),
      numValue: Number(val),
      formula: i === 0 ? "F(0) = 0" : i === 1 ? "F(1) = 1" : `F(${i-1}) + F(${i-2})`,
      explanation: i < 2 
        ? `Base case: F(${i}) = ${val}` 
        : `F(${i}) = F(${i-1}) + F(${i-2}) = ${seq[i-1].value} + ${seq[i-2].value} = ${val}`
    });
  }
  return seq;
}

export function getFibonacciCallCount(n) {
  // Naive calls C(n) = 2*F(n+1) - 1
  if (n < 0) return 0;
  if (n === 0 || n === 1) return 1;
  let count = 0;
  function fib(k) {
    count++;
    if (k <= 1) return k;
    return fib(k - 1) + fib(k - 2);
  }
  fib(n);
  return count;
}
