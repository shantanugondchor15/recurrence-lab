import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// Pages
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import RecurrencePlayground from './pages/RecurrencePlayground';
import FibonacciExplorer from './pages/FibonacciExplorer';
import TowerOfHanoi from './pages/TowerOfHanoi';
import RecursionTreePage from './pages/RecursionTreePage';
import CatalanExplorer from './pages/CatalanExplorer';
import Derangements from './pages/Derangements';
import IntegerPartitions from './pages/IntegerPartitions';
import LinearRecurrenceSolver from './pages/LinearRecurrenceSolver';
import GeneratingFunctions from './pages/GeneratingFunctions';
import ComplexityLab from './pages/ComplexityLab';
import PracticeArena from './pages/PracticeArena';
import FormulaLibrary from './pages/FormulaLibrary';
import SyllabusCoverage from './pages/SyllabusCoverage';
import About from './pages/About';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="lg:pl-64 flex flex-col flex-1 min-h-screen">
        <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/playground" element={<RecurrencePlayground />} />
            <Route path="/fibonacci" element={<FibonacciExplorer />} />
            <Route path="/hanoi" element={<TowerOfHanoi />} />
            <Route path="/trees" element={<RecursionTreePage />} />
            <Route path="/catalan" element={<CatalanExplorer />} />
            <Route path="/derangements" element={<Derangements />} />
            <Route path="/partitions" element={<IntegerPartitions />} />
            <Route path="/linear-solver" element={<LinearRecurrenceSolver />} />
            <Route path="/generating-functions" element={<GeneratingFunctions />} />
            <Route path="/complexity" element={<ComplexityLab />} />
            <Route path="/practice" element={<PracticeArena />} />
            <Route path="/formulas" element={<FormulaLibrary />} />
            <Route path="/syllabus" element={<SyllabusCoverage />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
