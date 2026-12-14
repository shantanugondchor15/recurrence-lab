import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  PlayCircle,
  Binary,
  Layers,
  GitBranch,
  FolderTree,
  Repeat,
  Sigma,
  Box,
  GraduationCap,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import MathRenderer from '../components/MathRenderer';

export default function LandingPage() {
  const featureList = [
    {
      title: "Interactive Recurrence Playground",
      desc: "Simulate linear recurrences with constant coefficients, customizable initial states, and tabular derivations.",
      icon: PlayCircle,
      link: "/playground",
      example: "F(n) = F(n-1) + F(n-2)"
    },
    {
      title: "Tower of Hanoi Simulator",
      desc: "Interactive step-by-step animation solving T(n) = 2T(n-1) + 1 with move logs and validation.",
      icon: Layers,
      link: "/hanoi",
      example: "T(n) = 2^n - 1"
    },
    {
      title: "Recursion Tree Visualizer",
      desc: "Interactive SVG call graph displaying parent-child subproblems, recursion depth, and repeated nodes.",
      icon: GitBranch,
      link: "/trees",
      example: "T(n) = a T(n/b) + f(n)"
    },
    {
      title: "Catalan Numbers Explorer",
      desc: "Dyck paths, full binary trees, and balanced parenthesis generation based on C(n) convolution recurrence.",
      icon: FolderTree,
      link: "/catalan",
      example: "C(n) = \\frac{1}{n+1}\\binom{2n}{n}"
    },
    {
      title: "Linear Recurrence Solver",
      desc: "Solves characteristic equations (distinct and repeated real roots) with exact particular solution constants.",
      icon: Sigma,
      link: "/linear-solver",
      example: "r^2 - c_1 r - c_2 = 0"
    },
    {
      title: "Generating Functions Lab",
      desc: "Ordinary generating functions (OGF) derivations, power series conversions, and algebraic expansions.",
      icon: Sparkles,
      link: "/generating-functions",
      example: "F(x) = \\frac{x}{1 - x - x^2}"
    }
  ];

  return (
    <div className="space-y-16 py-4">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 p-8 sm:p-14 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles size={14} /> Discrete Mathematics (MDM) Course Laboratory
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Understand Recursion. <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
              Visualize Mathematics.
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            An interactive mathematics laboratory that transforms recurrence relations into
            visual explanations, animated algorithms, and step-by-step solutions for college-level
            discrete structures.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/playground"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
            >
              Launch Simulator <ArrowRight size={16} />
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border border-slate-700 font-semibold text-sm transition-all"
            >
              Student Dashboard
            </Link>
            <Link
              to="/syllabus"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-slate-400 hover:text-white text-sm font-medium transition"
            >
              <GraduationCap size={16} /> Syllabus Alignment
            </Link>
          </div>
        </div>

        {/* Animated Visual Canvas in Hero */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <span className="text-2xl sm:text-3xl font-extrabold text-indigo-400 font-mono block">16+</span>
            <span className="text-xs text-slate-400 mt-1 block">Interactive Modules</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <span className="text-2xl sm:text-3xl font-extrabold text-purple-400 font-mono block">100%</span>
            <span className="text-xs text-slate-400 mt-1 block">In-Browser Calculation</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <span className="text-2xl sm:text-3xl font-extrabold text-pink-400 font-mono block">SDG 4</span>
            <span className="text-xs text-slate-400 mt-1 block">Quality Education</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono block">Unit 4</span>
            <span className="text-xs text-slate-400 mt-1 block">MDM Syllabus Focus</span>
          </div>
        </div>
      </section>

      {/* Interactive Feature Cards */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Explore Simulation Engines
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Dedicated laboratory environments for discrete structures and recurrence sequences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 shadow-xs transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="mt-4 p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-center font-mono text-xs text-indigo-300">
                    <MathRenderer math={item.example} />
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <Link
                    to={item.link}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition"
                  >
                    Open Simulator <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Learning Flow Theory */}
      <section className="rounded-2xl bg-slate-900/40 border border-slate-800 p-8 sm:p-10">
        <h2 className="text-2xl font-bold text-white tracking-tight mb-2">
          From Mathematical Theory to Visualization
        </h2>
        <p className="text-sm text-slate-400 mb-8 max-w-2xl">
          RecurrenceLab scaffolds your discrete mathematics learning into 5 verifiable steps:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { step: "01", title: "Select or Define", desc: "Choose a predefined recurrence model or formulate custom coefficients." },
            { step: "02", title: "Set Conditions", desc: "Input base conditions (e.g., F(0), F(1)) and optional modulo limits." },
            { step: "03", title: "Visualize Graph", desc: "Observe growth trends on responsive Recharts plots and SVG trees." },
            { step: "04", title: "Inspect Steps", desc: "Read step-by-step algebraic substitutions in the derivation table." },
            { step: "05", title: "Practice & Test", desc: "Solve questions in the Practice Arena with immediate feedback." },
          ].map((s, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800/80 relative">
              <span className="text-xs font-mono font-bold text-indigo-400 block mb-2">{s.step}</span>
              <h4 className="text-sm font-bold text-white mb-1">{s.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Info */}
      <footer className="pt-8 border-t border-slate-800 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-semibold text-slate-300">RecurrenceLab</span> — Discrete Mathematics Interactive Laboratory
        </div>
        <div className="flex items-center gap-4">
          <Link to="/about" className="hover:text-white transition">About Project</Link>
          <Link to="/syllabus" className="hover:text-white transition">Syllabus Breakdown</Link>
          <span className="text-indigo-400 font-mono">UN SDG 4: Quality Education</span>
        </div>
      </footer>
    </div>
  );
}
