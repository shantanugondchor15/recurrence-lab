export const PRACTICE_QUESTIONS = [
  {
    id: "q1",
    unit: "Unit 4",
    topic: "Fibonacci Sequence",
    difficulty: "Beginner",
    type: "numerical",
    question: "Given F(0) = 0 and F(1) = 1 with recurrence F(n) = F(n-1) + F(n-2), what is the value of F(7)?",
    hint: "Calculate step-by-step: F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8...",
    correctAnswer: "13",
    explanation: "F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8, F(7)=8+5=13."
  },
  {
    id: "q2",
    unit: "Unit 4",
    topic: "Tower of Hanoi",
    difficulty: "Beginner",
    type: "numerical",
    question: "What is the minimum number of moves required to solve the Tower of Hanoi problem for n = 4 disks?",
    hint: "Use the closed-form formula T(n) = 2^n - 1.",
    correctAnswer: "15",
    explanation: "T(4) = 2^4 - 1 = 16 - 1 = 15 moves."
  },
  {
    id: "q3",
    unit: "Unit 4",
    topic: "Catalan Numbers",
    difficulty: "Intermediate",
    type: "mcq",
    question: "Which of the following combinatorial structures is NOT counted by the Catalan number C_n?",
    options: [
      "Number of full binary trees with n internal nodes",
      "Number of balanced parentheses strings with n pairs",
      "Number of ways to triangulate a regular convex polygon with (n+2) sides",
      "Number of derangements of an n-element set"
    ],
    hint: "Derangements count permutations with no fixed points, which is a different sequence (!n).",
    correctAnswer: "Number of derangements of an n-element set",
    explanation: "Derangements are counted by !n (subfactorial), not Catalan numbers. All other three options are canonical Catalan families."
  },
  {
    id: "q4",
    unit: "Unit 4",
    topic: "Derangements",
    difficulty: "Intermediate",
    type: "numerical",
    question: "How many derangements exist for a set of n = 4 elements (i.e., what is D(4) or !4)?",
    hint: "Recall D(n) = (n-1)(D(n-1) + D(n-2)) with D(1)=0, D(2)=1, D(3)=2.",
    correctAnswer: "9",
    explanation: "D(0)=1, D(1)=0, D(2)=1, D(3)=2*(1+0)=2, D(4)=3*(2+1)=3*3=9."
  },
  {
    id: "q5",
    unit: "Unit 4",
    topic: "Integer Partitions",
    difficulty: "Intermediate",
    type: "numerical",
    question: "What is the number of partitions p(5) of the integer 5 into positive integer sums?",
    hint: "List them: 5, 4+1, 3+2, 3+1+1, 2+2+1, 2+1+1+1, 1+1+1+1+1.",
    correctAnswer: "7",
    explanation: "The partitions of 5 are: {5}, {4+1}, {3+2}, {3+1+1}, {2+2+1}, {2+1+1+1}, {1+1+1+1+1}. Thus p(5) = 7."
  },
  {
    id: "q6",
    unit: "Unit 4",
    topic: "Linear Recurrence Relations",
    difficulty: "Advanced",
    type: "mcq",
    question: "What is the characteristic equation for the recurrence relation a(n) = 7a(n-1) - 10a(n-2)?",
    options: [
      "r^2 - 7r + 10 = 0",
      "r^2 + 7r - 10 = 0",
      "r^2 - 7r - 10 = 0",
      "r^2 + 10r - 7 = 0"
    ],
    hint: "Substitute a(n) = r^n and divide through by r^(n-2).",
    correctAnswer: "r^2 - 7r + 10 = 0",
    explanation: "Moving all terms to one side yields a(n) - 7a(n-1) + 10a(n-2) = 0, giving the characteristic polynomial r^2 - 7r + 10 = (r-2)(r-5) = 0."
  },
  {
    id: "q7",
    unit: "Unit 4",
    topic: "Generating Functions",
    difficulty: "Advanced",
    type: "mcq",
    question: "What is the ordinary generating function (OGF) for the Fibonacci sequence with F(0)=0 and F(1)=1?",
    options: [
      "x / (1 - x - x^2)",
      "1 / (1 - x - x^2)",
      "x / (1 + x + x^2)",
      "1 / (1 - 2x)"
    ],
    hint: "F(x)(1 - x - x^2) = F(0) + (F(1) - F(0))x = x.",
    correctAnswer: "x / (1 - x - x^2)",
    explanation: "Multiplying F(x) by (1 - x - x^2) cancels all terms of degree >= 2 due to the recurrence F(n) - F(n-1) - F(n-2) = 0, leaving F(0) + (F(1)-F(0))x = 0 + 1x = x."
  },
  {
    id: "q8",
    unit: "Unit 1",
    topic: "Mathematical Induction",
    difficulty: "Beginner",
    type: "mcq",
    question: "In proving by mathematical induction that T(n) = 2^n - 1 for Tower of Hanoi, what is the inductive step assuming T(k) = 2^k - 1?",
    options: [
      "T(k+1) = 2·T(k) + 1 = 2(2^k - 1) + 1 = 2^(k+1) - 1",
      "T(k+1) = T(k) + 2 = (2^k - 1) + 2 = 2^(k+1)",
      "T(k+1) = 2·T(k) - 1 = 2(2^k - 1) - 1",
      "T(k+1) = T(k)^2 + 1"
    ],
    hint: "Substitute the inductive hypothesis into the recurrence T(k+1) = 2*T(k) + 1.",
    correctAnswer: "T(k+1) = 2·T(k) + 1 = 2(2^k - 1) + 1 = 2^(k+1) - 1",
    explanation: "By recurrence definition T(k+1) = 2*T(k) + 1. Substituting T(k) = 2^k - 1 yields 2*(2^k - 1) + 1 = 2^(k+1) - 2 + 1 = 2^(k+1) - 1."
  },
  {
    id: "q9",
    unit: "Unit 5",
    topic: "Modular Arithmetic & Fibonacci",
    difficulty: "Intermediate",
    type: "numerical",
    question: "What is F(8) modulo 4? (Hint: F(8) = 21)",
    hint: "Compute 21 mod 4.",
    correctAnswer: "1",
    explanation: "F(8) = 21. Dividing 21 by 4 gives quotient 5 and remainder 1. Hence 21 = 1 (mod 4). In general, Fibonacci numbers modulo m form a periodic sequence called the Pisano period."
  },
  {
    id: "q10",
    unit: "Unit 6",
    topic: "Recursion Trees & Graphs",
    difficulty: "Intermediate",
    type: "numerical",
    question: "What is the maximum depth (height) of the recursion tree when computing Fibonacci F(4) naively?",
    hint: "Root is F(4) at depth 0. Base cases are F(1) and F(0).",
    correctAnswer: "4",
    explanation: "The longest recursion path goes F(4) -> F(3) -> F(2) -> F(1) which has 4 edge transitions (depth 4 or 5 levels)."
  }
];
