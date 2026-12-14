export const FORMULA_LIBRARY = [
  {
    id: "fib-recurrence",
    name: "Fibonacci Recurrence",
    topic: "Recurrence Relations",
    unit: "Unit 4",
    latex: "F(n) = F(n-1) + F(n-2)",
    initialConditions: "F(0) = 0, F(1) = 1",
    closedForm: "F(n) = \\frac{1}{\\sqrt{5}}\\left[\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n - \\left(\\frac{1-\\sqrt{5}}{2}\\right)^n\\right]",
    explanation: "Second-order linear homogeneous recurrence with constant coefficients. Represents population models, rabbit pairs, phyllotaxis, and dynamic programming.",
    example: "For n=5: F(5) = F(4) + F(3) = 3 + 2 = 5.",
    relatedModule: "/fibonacci"
  },
  {
    id: "hanoi-recurrence",
    name: "Tower of Hanoi Recurrence",
    topic: "Recurrence Relations",
    unit: "Unit 4",
    latex: "T(n) = 2T(n-1) + 1",
    initialConditions: "T(1) = 1, T(0) = 0",
    closedForm: "T(n) = 2^n - 1",
    explanation: "First-order linear non-homogeneous recurrence relation modeling the minimum moves to transfer n disks across 3 pegs.",
    example: "For n=3 disks: T(3) = 2(3) + 1 = 7 moves.",
    relatedModule: "/hanoi"
  },
  {
    id: "catalan-closed",
    name: "Catalan Numbers Closed Form",
    topic: "Combinatorics & Recurrence",
    unit: "Unit 4 & Unit 2",
    latex: "C(n) = \\frac{1}{n+1}\\binom{2n}{n} = \\frac{(2n)!}{(n+1)!n!}",
    initialConditions: "C(0) = 1",
    closedForm: "C(n+1) = \\sum_{i=0}^n C(i)C(n-i)",
    explanation: "Counts balanced parentheses of length 2n, full binary trees with n internal nodes, polygon triangulations, and Dyck paths.",
    example: "For n=3: C(3) = (1/4)*binom(6,3) = (1/4)*20 = 5.",
    relatedModule: "/catalan"
  },
  {
    id: "derangement-recurrence",
    name: "Derangements Recurrence",
    topic: "Combinatorics",
    unit: "Unit 4 & Unit 3",
    latex: "D(n) = (n-1)(D(n-1) + D(n-2))",
    initialConditions: "D(0) = 1, D(1) = 0",
    closedForm: "D(n) = n! \\sum_{k=0}^n \\frac{(-1)^k}{k!} \\approx \\left[\\frac{n!}{e}\\right]",
    explanation: "Counts permutations of n elements where no element appears in its original position. Direct application of the Principle of Inclusion-Exclusion.",
    example: "For n=4: D(4) = 3*(D(3) + D(2)) = 3*(2 + 1) = 9.",
    relatedModule: "/derangements"
  },
  {
    id: "partitions-euler",
    name: "Integer Partitions (Euler Generating Function)",
    topic: "Generating Functions",
    unit: "Unit 4",
    latex: "\\sum_{n=0}^\\infty p(n)x^n = \\prod_{k=1}^\\infty \\frac{1}{1-x^k}",
    initialConditions: "p(0) = 1",
    closedForm: "p(n) = \\sum_{k \\ne 0} (-1)^{k-1} p\\left(n - \\frac{k(3k-1)}{2}\\right)",
    explanation: "Number of ways to write integer n as a sum of positive integers regardless of order. Computed via Euler's pentagonal number recurrence or DP.",
    example: "For n=4: p(4) = 5 -> {4, 3+1, 2+2, 2+1+1, 1+1+1+1}.",
    relatedModule: "/partitions"
  },
  {
    id: "linear-char-eq",
    name: "Characteristic Equation (2nd Order)",
    topic: "Linear Recurrences",
    unit: "Unit 4",
    latex: "r^2 - c_1 r - c_2 = 0 \\implies a(n) = A r_1^n + B r_2^n",
    initialConditions: "Requires a(0) and a(1)",
    closedForm: "Distinct roots: a(n) = A r_1^n + B r_2^n; Repeated root: a(n) = (A + Bn)r^n",
    explanation: "Solves homogeneous linear recurrence relations with constant coefficients by transforming difference equations into algebraic polynomials.",
    example: "a(n) = 5a(n-1) - 6a(n-2) -> r^2 - 5r + 6 = 0 -> roots r=2,3 -> a(n) = 2^n + 3^n.",
    relatedModule: "/linear-solver"
  },
  {
    id: "fib-ogf",
    name: "Fibonacci Generating Function",
    topic: "Generating Functions",
    unit: "Unit 4",
    latex: "F(x) = \\frac{x}{1 - x - x^2} = \\sum_{n=0}^\\infty F_n x^n",
    initialConditions: "F(0) = 0, F(1) = 1",
    closedForm: "F(x)(1 - x - x^2) = x",
    explanation: "Encodes the entire Fibonacci sequence into a formal power series rational function.",
    example: "F(x) = 0 + 1x + 1x^2 + 2x^3 + 3x^4 + 5x^5 + ...",
    relatedModule: "/generating-functions"
  },
  {
    id: "pie-inclusion-exclusion",
    name: "Principle of Inclusion-Exclusion (PIE)",
    topic: "Combinatorics",
    unit: "Unit 3",
    latex: "|\\bigcup_{i=1}^n A_i| = \\sum_i |A_i| - \\sum_{i < j} |A_i \\cap A_j| + \\dots + (-1)^{n-1}|\\bigcap_{i=1}^n A_i|",
    initialConditions: "Finite sets A_1, ..., A_n",
    closedForm: "Used to derive Derangements formula and Surjective (onto) function counts",
    explanation: "Fundamental combinatorial counting rule that corrects for multi-counting common intersections.",
    example: "For 2 sets: |A U B| = |A| + |B| - |A n B|.",
    relatedModule: "/derangements"
  }
];
