export const SYLLABUS_MODULES = [
  {
    unit: "Unit 4",
    title: "Recurrence Relations & Generating Functions (Primary Focus)",
    topics: [
      {
        name: "Recurrence Relations & Modeling",
        status: "Implemented",
        description: "Interactive formulation, initial conditions, term generation, and step-by-step evaluation.",
        modulePath: "/playground",
        moduleName: "Recurrence Playground"
      },
      {
        name: "Fibonacci Numbers & Memoization",
        status: "Implemented",
        description: "Iterative vs recursive vs memoized subproblems, modular arithmetic, exact BigInt calculations.",
        modulePath: "/fibonacci",
        moduleName: "Fibonacci Explorer"
      },
      {
        name: "Tower of Hanoi Problem",
        status: "Implemented",
        description: "Exact recursive simulator with disk animations, move-by-move navigation, and T(n) = 2^n - 1 derivation.",
        modulePath: "/hanoi",
        moduleName: "Tower of Hanoi Simulator"
      },
      {
        name: "Catalan Numbers",
        status: "Implemented",
        description: "Closed-form binomial formula, convolution recurrence, balanced parentheses, and binary tree representations.",
        modulePath: "/catalan",
        moduleName: "Catalan Numbers Explorer"
      },
      {
        name: "Derangements (!n)",
        status: "Implemented",
        description: "Subfactorial recurrence D(n) = (n-1)(D(n-1)+D(n-2)), permutation verification, and n!/e approximation.",
        modulePath: "/derangements",
        moduleName: "Derangements Calculator"
      },
      {
        name: "Integer Partitions p(n)",
        status: "Implemented",
        description: "Dynamic programming partition counts, Euler generating function, Ferrers-like visual blocks, and distinct partitions.",
        modulePath: "/partitions",
        moduleName: "Integer Partitions Explorer"
      },
      {
        name: "Linear Recurrence Relations with Constant Coefficients",
        status: "Implemented",
        description: "Characteristic equation solver for 2nd order homogeneous recurrences (distinct and repeated real roots) plus step verification.",
        modulePath: "/linear-solver",
        moduleName: "Linear Recurrence Solver"
      },
      {
        name: "Generating Functions (OGF)",
        status: "Implemented",
        description: "Ordinary generating functions algebraic derivation, rational fraction expansion, and counting applications.",
        modulePath: "/generating-functions",
        moduleName: "Generating Functions Lab"
      }
    ]
  },
  {
    unit: "Unit 1",
    title: "Logic, Proofs & Mathematical Induction",
    topics: [
      {
        name: "Mathematical Induction & Recurrence Verification",
        status: "Implemented",
        description: "Inductive proofs for Tower of Hanoi T(n) = 2^n - 1 and Fibonacci identities integrated in formulas and practice arena.",
        modulePath: "/practice",
        moduleName: "Practice Arena & Formula Library"
      }
    ]
  },
  {
    unit: "Unit 2",
    title: "Elementary Discrete Structures & Basic Counting",
    topics: [
      {
        name: "Combinations, Binomial Coefficients & Catalan Structures",
        status: "Implemented",
        description: "C(2n, n)/(n+1) binomial computations and counting valid structural trees and balanced strings.",
        modulePath: "/catalan",
        moduleName: "Catalan Explorer"
      }
    ]
  },
  {
    unit: "Unit 3",
    title: "Advanced Combinatorial Techniques",
    topics: [
      {
        name: "Principle of Inclusion-Exclusion & Derangements",
        status: "Implemented",
        description: "Derivation of subfactorial !n formula via alternating union intersections.",
        modulePath: "/derangements",
        moduleName: "Derangements Calculator"
      }
    ]
  },
  {
    unit: "Unit 5",
    title: "Modular Arithmetic",
    topics: [
      {
        name: "Modular Recurrence & Pisano Periods",
        status: "Implemented",
        description: "Interactive Fibonacci modulo m computation demonstrating periodic modular cycles in recurrence sequences.",
        modulePath: "/fibonacci",
        moduleName: "Fibonacci Explorer (Modular Mode)"
      }
    ]
  },
  {
    unit: "Unit 6",
    title: "Graph Theory & Trees",
    topics: [
      {
        name: "Recursion Trees & Call Graph Visualizations",
        status: "Implemented",
        description: "Interactive SVG rendering of recursive branching trees, node depth, leaf inspection, and repeated subproblem analysis.",
        modulePath: "/trees",
        moduleName: "Recursion Tree Visualizer"
      }
    ]
  }
];
