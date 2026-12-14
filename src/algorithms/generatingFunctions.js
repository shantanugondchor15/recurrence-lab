/**
 * Generating Functions Lab
 * Models ordinary generating functions (OGF):
 * A(x) = \sum_{n=0}^\infty a_n x^n
 */

export const GENERATING_FUNCTION_CATALOG = [
  {
    id: "fibonacci",
    title: "Fibonacci Sequence",
    sequenceName: "F_n",
    recurrence: "F(n) = F(n-1) + F(n-2), \\quad F(0)=0, F(1)=1",
    ogf: "F(x) = \\frac{x}{1 - x - x^2}",
    derivationSteps: [
      "Let F(x) = F_0 + F_1 x + F_2 x^2 + F_3 x^3 + \\dots",
      "Multiply by x: x F(x) = F_0 x + F_1 x^2 + F_2 x^3 + \\dots",
      "Multiply by x^2: x^2 F(x) = F_0 x^2 + F_1 x^3 + \\dots",
      "Subtract: F(x) - x F(x) - x^2 F(x) = F_0 + (F_1 - F_0)x + \\sum_{n=2}^\\infty (F_n - F_{n-1} - F_{n-2})x^n",
      "Since F_n - F_{n-1} - F_{n-2} = 0 for n \\ge 2, the higher terms vanish!",
      "With F_0 = 0 and F_1 = 1: F(x)(1 - x - x^2) = 0 + (1 - 0)x = x",
      "Conclusion: F(x) = \\frac{x}{1 - x - x^2}"
    ],
    countingApplication: "Counts the number of compositions of n into 1s and 2s, tilings of a 2 x n board with 2 x 1 dominoes, and valid binary strings without consecutive zeros."
  },
  {
    id: "catalan",
    title: "Catalan Numbers",
    sequenceName: "C_n",
    recurrence: "C(n+1) = \\sum_{i=0}^n C(i) C(n-i), \\quad C(0)=1",
    ogf: "C(x) = \\frac{1 - \\sqrt{1 - 4x}}{2x}",
    derivationSteps: [
      "Let C(x) = \\sum_{n=0}^\\infty C_n x^n = C_0 + C_1 x + C_2 x^2 + \\dots",
      "Square the series: C(x)^2 = \\sum_{n=0}^\\infty \\left(\\sum_{i=0}^n C_i C_{n-i}\\right) x^n",
      "Notice that \\sum_{i=0}^n C_i C_{n-i} = C_{n+1}",
      "Thus: x C(x)^2 = \\sum_{n=0}^\\infty C_{n+1} x^{n+1} = C(x) - C_0 = C(x) - 1",
      "Rearrange into a quadratic equation in C(x): x C(x)^2 - C(x) + 1 = 0",
      "Apply quadratic formula: C(x) = \\frac{1 \\pm \\sqrt{1 - 4x}}{2x}",
      "Since C(0) = 1, taking the limit x \\to 0 requires the minus sign: C(x) = \\frac{1 - \\sqrt{1 - 4x}}{2x}"
    ],
    countingApplication: "Counts balanced parentheses expressions, full binary trees with n internal nodes, triangulations of regular (n+2)-gons, and non-crossing Dyck paths."
  },
  {
    id: "geometric",
    title: "Geometric Progression (Powers of 2)",
    sequenceName: "a_n = 2^n",
    recurrence: "a(n) = 2 a(n-1), \\quad a(0) = 1",
    ogf: "A(x) = \\frac{1}{1 - 2x}",
    derivationSteps: [
      "Let A(x) = 1 + 2x + 4x^2 + 8x^3 + \\dots",
      "Multiply by 2x: 2x A(x) = 2x + 4x^2 + 8x^3 + \\dots",
      "Subtract: A(x) - 2x A(x) = 1",
      "A(x)(1 - 2x) = 1",
      "Conclusion: A(x) = \\frac{1}{1 - 2x}"
    ],
    countingApplication: "Counts total number of subsets (power set) of an n-element set, or binary strings of length n."
  },
  {
    id: "hanoi",
    title: "Tower of Hanoi Sequence",
    sequenceName: "T_n",
    recurrence: "T(n) = 2 T(n-1) + 1, \\quad T(0) = 0",
    ogf: "T(x) = \\frac{x}{(1 - x)(1 - 2x)}",
    derivationSteps: [
      "Let T(x) = \\sum_{n=1}^\\infty T_n x^n",
      "T(n) = 2 T(n-1) + 1 gives closed form T_n = 2^n - 1",
      "T(x) = \\sum_{n=0}^\\infty 2^n x^n - \\sum_{n=0}^\\infty x^n = \\frac{1}{1 - 2x} - \\frac{1}{1 - x}",
      "Combine fractions: \\frac{(1 - x) - (1 - 2x)}{(1 - 2x)(1 - x)} = \\frac{x}{(1 - x)(1 - 2x)}"
    ],
    countingApplication: "Calculates the minimal number of legal disk transitions across three rods with n disks."
  },
  {
    id: "partitions",
    title: "Euler's Partition Generating Function",
    sequenceName: "p(n)",
    recurrence: "Euler pentagonal theorem: p(n) = \\sum_{k \\ne 0} (-1)^{k-1} p(n - g_k)",
    ogf: "P(x) = \\prod_{k=1}^\\infty \\frac{1}{1 - x^k} = \\frac{1}{(1-x)(1-x^2)(1-x^3)\\dots}",
    derivationSteps: [
      "Each factor \\frac{1}{1 - x^k} expands as (1 + x^k + x^{2k} + x^{3k} + \\dots)",
      "When we multiply these together: (1 + x + x^2 + \\dots)(1 + x^2 + x^4 + \\dots)(1 + x^3 + x^6 + \\dots)",
      "The coefficient of x^n counts the number of ways to form n as c_1(1) + c_2(2) + c_3(3) + \\dots",
      "This is by definition the number of partitions of integer n into unordered parts!"
    ],
    countingApplication: "Determines unrestricted integer partitions, coin exchange problems, and symmetric polynomial bases in algebraic combinatorics."
  }
];

export function expandOGFCoefficients(catalogId, numTerms = 10) {
  switch (catalogId) {
    case "fibonacci": {
      const coeffs = [0, 1];
      for (let i = 2; i < numTerms; i++) coeffs.push(coeffs[i - 1] + coeffs[i - 2]);
      return coeffs.slice(0, numTerms);
    }
    case "catalan": {
      // 1, 1, 2, 5, 14, 42, 132...
      const coeffs = [];
      for (let i = 0; i < numTerms; i++) {
        let val = 1;
        if (i > 0) {
          let num = 1;
          let den = 1;
          for (let j = 1; j <= i; j++) {
            num *= (2 * i - j + 1);
            den *= j;
          }
          val = Math.round((num / den) / (i + 1));
        }
        coeffs.push(val);
      }
      return coeffs;
    }
    case "geometric": {
      const coeffs = [];
      for (let i = 0; i < numTerms; i++) coeffs.push(Math.pow(2, i));
      return coeffs;
    }
    case "hanoi": {
      const coeffs = [];
      for (let i = 0; i < numTerms; i++) coeffs.push(Math.pow(2, i) - 1);
      return coeffs;
    }
    case "partitions": {
      const dp = new Array(numTerms).fill(0);
      dp[0] = 1;
      for (let i = 1; i < numTerms; i++) {
        for (let j = i; j < numTerms; j++) {
          dp[j] += dp[j - i];
        }
      }
      return dp;
    }
    default:
      return [];
  }
}
