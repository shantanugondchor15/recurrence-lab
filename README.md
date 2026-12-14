# RecurrenceLab — Interactive Recurrence Relation Simulator

**RecurrenceLab** is a responsive, client-side educational laboratory designed for college-level **Discrete Mathematics (MDM)** courses. It provides interactive visualizations, animated algorithms, and step-by-step algebraic derivations for recurrence relations, generating functions, and discrete structures.

---

## 🎯 Domain & SDG Alignment
- **Domain:** Educational Technology / Discrete Mathematics & Algorithm Visualization
- **UN SDG Goal 4:** Quality Education — Demystifying recursive reasoning through intuitive visual models, accessible on all modern devices with zero backend lock-in.

---

## 🌟 Key Features & Module Overview

1. **Interactive Recurrence Playground**
   - Formulate customizable linear recurrences: $a(n) = c_1 a(n-1) + c_2 a(n-2) + \dots$
   - Instant step-by-step evaluation tables and real-time Recharts trajectory curves.
   - Built-in presets: Fibonacci, Catalan, Tower of Hanoi, Derangements, AP, and GP.
2. **Tower of Hanoi Simulator**
   - Interactive disk transitions obeying all legal Hanoi constraints.
   - Animated play, pause, step forward, step backward, speed control, and move counter.
   - Mathematical inductive proof of $T(n) = 2^n - 1$.
3. **Recursion Tree Visualizer**
   - Interactive SVG call graph showing parent-child subproblems, recursion tree depth, and repeated states.
   - Naive vs memoized pruning comparison.
4. **Fibonacci Explorer**
   - Naive recursion vs top-down memoization vs bottom-up iteration vs matrix exponentiation.
   - Modular arithmetic mode demonstrating cyclic **Pisano periods**.
5. **Catalan Numbers Explorer**
   - Evaluates closed-form binomial coefficient $C(n) = \frac{1}{n+1}\binom{2n}{n}$ and convolution recurrence.
   - Enumerates valid balanced parentheses expressions and binary trees.
6. **Derangements Calculator (!n)**
   - Subfactorial recurrence $D(n) = (n-1)(D(n-1) + D(n-2))$.
   - Principle of Inclusion-Exclusion (PIE) derivation and $[n!/e]$ asymptotic approximation.
7. **Integer Partitions Explorer $p(n)$**
   - Unrestricted partitions calculation via dynamic programming and Euler's generating function $\prod_{k=1}^\infty \frac{1}{1-x^k}$.
   - Ferrers visual block diagrams and DP grid display.
8. **Linear Recurrence Solver**
   - Solves 2nd order homogeneous linear difference equations $a(n) = c_1 a(n-1) + c_2 a(n-2)$.
   - Characteristic equation factorization, distinct and repeated real roots, and particular solution constants.
9. **Generating Functions Lab**
   - Ordinary Generating Functions (OGF) algebraic derivations and Maclaurin power series expansion.
10. **Complexity Comparison Lab**
    - Deterministic operation counts and asymptotic bounds $O(2^n)$ vs $O(n)$ vs $O(\log n)$.
11. **Practice Arena**
    - Interactive multiple-choice and numerical questions with step-by-step explanations and score tracking.
12. **Formula Library**
    - Searchable, categorized mathematical knowledge base with KaTeX formatting and LocalStorage bookmarking.
13. **Syllabus Coverage**
    - Transparent audit mapping features directly to MDM syllabus Units 1, 2, 3, 4, 5, and 6.

---

## 🛠 Technology Stack

- **Frontend:** React 18, Vite 6, JavaScript (ES2022)
- **Styling:** Tailwind CSS 4, Lucide React icons
- **Math & Visuals:** KaTeX for LaTeX rendering, Recharts for sequence plots, SVG for recursive trees
- **State & Storage:** React Context API and browser `LocalStorage`
- **Testing:** Vitest for mathematical algorithm assertions

---

## 📁 System Architecture & Directory Structure

```
DM Course Project/
├── dist/                         # Production build bundle
├── public/                       # Static public assets
├── src/
│   ├── algorithms/               # Pure mathematical engine (testable)
│   │   ├── catalan.js
│   │   ├── complexity.js
│   │   ├── derangements.js
│   │   ├── fibonacci.js
│   │   ├── generatingFunctions.js
│   │   ├── linearRecurrence.js
│   │   ├── partitions.js
│   │   ├── recurrenceEngine.js
│   │   └── towerOfHanoi.js
│   ├── components/               # Reusable UI components
│   │   ├── FormulaCard.jsx
│   │   ├── MathRenderer.jsx
│   │   ├── Navbar.jsx
│   │   ├── PageHeader.jsx
│   │   ├── SequenceChart.jsx
│   │   ├── Sidebar.jsx
│   │   └── StepTable.jsx
│   ├── context/
│   │   └── AppContext.jsx        # Theme, bookmarks, and learning stats
│   ├── data/
│   │   ├── formulas.js
│   │   ├── questions.js
│   │   └── syllabus.js
│   ├── pages/                    # Application pages
│   │   ├── About.jsx
│   │   ├── CatalanExplorer.jsx
│   │   ├── ComplexityLab.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Derangements.jsx
│   │   ├── FibonacciExplorer.jsx
│   │   ├── FormulaLibrary.jsx
│   │   ├── GeneratingFunctions.jsx
│   │   ├── IntegerPartitions.jsx
│   │   ├── LandingPage.jsx
│   │   ├── LinearRecurrenceSolver.jsx
│   │   ├── PracticeArena.jsx
│   │   ├── RecurrencePlayground.jsx
│   │   ├── RecursionTreePage.jsx
│   │   ├── SyllabusCoverage.jsx
│   │   └── TowerOfHanoi.jsx
│   ├── tests/
│   │   └── algorithms.test.js    # Vitest automated test suite
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Installation & Running the Application

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

### 3. Run Automated Tests
```bash
npm test
```

### 4. Build for Production
```bash
npm run build
```

---

## 🧪 Testing Verification
Automated test suite (`src/tests/algorithms.test.js`) verifies:
- **Fibonacci:** $F(0)=0, F(1)=1, F(5)=5, F(10)=55$ and modular Pisano arithmetic.
- **Tower of Hanoi:** $T(1)=1, T(2)=3, T(3)=7, T(4)=15$ and legal peg placement validation.
- **Catalan:** $C(0)=1, C(1)=1, C(2)=2, C(3)=5, C(4)=14$.
- **Derangements:** $D(0)=1, D(1)=0, D(2)=1, D(3)=2, D(4)=9$.
- **Integer Partitions:** $p(0)=1, p(1)=1, p(2)=2, p(3)=3, p(4)=5$ and exact partition combinations.
- **Linear Recurrences:** $a(n) = 5a(n-1) - 6a(n-2)$ yields characteristic roots $r \in \{2, 3\}$ and closed form $a(n) = 2^n + 3^n$.
