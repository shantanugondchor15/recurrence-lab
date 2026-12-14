/**
 * Complexity comparison of algorithmic approaches
 */

export function analyzeFibonacciComplexities(n) {
  // Naive recursive: calls approx 2*F(n+1) - 1, time O(2^n), space O(n) call stack
  // Memoized: n+1 function calls, time O(n), space O(n)
  // Iterative: 1 function call, n loop iterations, time O(n), space O(1)
  // Matrix exponentiation: log2(n) multiplications, time O(log n), space O(1)

  let naiveCalls = 0;
  if (n <= 25) {
    function countNaive(k) {
      naiveCalls++;
      if (k <= 1) return;
      countNaive(k - 1);
      countNaive(k - 2);
    }
    countNaive(n);
  } else {
    // Exact mathematical formula for naive calls
    const phi = (1 + Math.sqrt(5)) / 2;
    const psi = (1 - Math.sqrt(5)) / 2;
    const f_n_plus_1 = Math.round((Math.pow(phi, n + 1) - Math.pow(psi, n + 1)) / Math.sqrt(5));
    naiveCalls = 2 * f_n_plus_1 - 1;
  }

  const memoCalls = n <= 1 ? 1 : 2 * n - 1;
  const iterativeOps = Math.max(1, n);

  return [
    {
      name: "Naive Recursion",
      timeComplexity: "O(2^n)",
      spaceComplexity: "O(n) [Stack Depth]",
      operations: naiveCalls,
      type: "exponential",
      pseudocode: `function fib(n):\n  if n <= 1 return n\n  return fib(n - 1) + fib(n - 2)`
    },
    {
      name: "Memoized (Top-Down DP)",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n) [Cache + Stack]",
      operations: memoCalls,
      type: "linear",
      pseudocode: `function fib(n, memo = {}):\n  if n in memo return memo[n]\n  if n <= 1 return n\n  memo[n] = fib(n-1, memo) + fib(n-2, memo)\n  return memo[n]`
    },
    {
      name: "Iterative (Bottom-Up)",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1) [Auxiliary]",
      operations: iterativeOps,
      type: "optimal_linear",
      pseudocode: `function fib(n):\n  if n <= 1 return n\n  a = 0, b = 1\n  for i = 2 to n:\n    c = a + b; a = b; b = c\n  return b`
    },
    {
      name: "Matrix Exponentiation",
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      operations: Math.max(1, Math.round(Math.log2(n || 1)) * 4),
      type: "logarithmic",
      pseudocode: `[[F(n+1), F(n)], [F(n), F(n-1)]] = [[1, 1], [1, 0]]^n\nUsing binary exponentiation in O(log n)`
    }
  ];
}

export function analyzeHanoiComplexity(disks) {
  const moves = Math.pow(2, disks) - 1;
  return {
    disks,
    moves,
    timeComplexity: "O(2^n)",
    spaceComplexity: "O(n) [Call Stack Depth]",
    recurrence: "T(n) = 2T(n-1) + 1, T(1) = 1",
    closedForm: "T(n) = 2^n - 1",
    explanation: `Doubling subproblem size with 1 additional move per step leads to pure exponential growth. For 64 legendary disks, it would take 2^64 - 1 moves (~1.84 x 10^19 moves), which at 1 move per second would take 584 billion years!`
  };
}
