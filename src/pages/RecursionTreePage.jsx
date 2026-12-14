import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { useApp } from '../context/AppContext';
import { GitBranch, Eye, EyeOff, Layers } from 'lucide-react';

export default function RecursionTreePage() {
  const { recordModuleVisit } = useApp();
  useEffect(() => {
    recordModuleVisit('/trees', 'Recursion Trees');
  }, []);

  const [treeType, setTreeType] = useState('fibonacci'); // 'fibonacci' or 'divide_conquer'
  const [n, setN] = useState(4);
  const [memoizedView, setMemoizedView] = useState(false);

  // Build recursive Fibonacci tree structure
  const buildFibTree = (val, id = '1', depth = 0) => {
    const node = {
      id,
      label: `F(${val})`,
      val,
      depth,
      isLeaf: val <= 1,
      children: []
    };
    if (val > 1) {
      node.children.push(buildFibTree(val - 1, `${id}-L`, depth + 1));
      node.children.push(buildFibTree(val - 2, `${id}-R`, depth + 1));
    }
    return node;
  };

  // Build divide and conquer tree: T(n) = 2T(n/2) + O(n)
  const buildDandCTree = (val, id = '1', depth = 0) => {
    const node = {
      id,
      label: `T(${val})`,
      cost: `O(${val})`,
      val,
      depth,
      isLeaf: val <= 1,
      children: []
    };
    if (val > 1) {
      const half = Math.floor(val / 2);
      node.children.push(buildDandCTree(half, `${id}-L`, depth + 1));
      node.children.push(buildDandCTree(half, `${id}-R`, depth + 1));
    }
    return node;
  };

  const currentTree = treeType === 'fibonacci' 
    ? buildFibTree(Math.min(Math.max(Number(n) || 0, 0), 5))
    : buildDandCTree(Math.min(Math.max(Number(n) || 1, 1), 8));

  // Count total nodes and depth
  const getStats = (root) => {
    let totalNodes = 0;
    let leaves = 0;
    let maxDepth = 0;
    const seenVals = new Set();
    let duplicates = 0;

    const traverse = (node) => {
      totalNodes++;
      maxDepth = Math.max(maxDepth, node.depth);
      if (node.isLeaf) leaves++;
      if (seenVals.has(node.val)) duplicates++;
      else seenVals.add(node.val);

      node.children.forEach(traverse);
    };
    traverse(root);
    return { totalNodes, leaves, maxDepth, duplicates };
  };

  const treeStats = getStats(currentTree);

  // Layout tree coordinates for SVG rendering
  const renderSVGNodes = (root) => {
    const nodes = [];
    const edges = [];
    const width = 850;
    const height = 400;

    const computeCoords = (node, left, right, y) => {
      const x = (left + right) / 2;
      nodes.push({ ...node, x, y });

      if (node.children.length === 2) {
        const mid = (left + right) / 2;
        const leftCoords = computeCoords(node.children[0], left, mid, y + 70);
        const rightCoords = computeCoords(node.children[1], mid, right, y + 70);

        edges.push({ x1: x, y1: y, x2: leftCoords.x, y2: leftCoords.y });
        edges.push({ x1: x, y1: y, x2: rightCoords.x, y2: rightCoords.y });
      } else if (node.children.length === 1) {
        const childCoords = computeCoords(node.children[0], left, right, y + 70);
        edges.push({ x1: x, y1: y, x2: childCoords.x, y2: childCoords.y });
      }

      return { x, y };
    };

    computeCoords(root, 20, width - 20, 50);
    return { nodes, edges };
  };

  const { nodes, edges } = renderSVGNodes(currentTree);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Recursion Tree Visualizer"
        subtitle="Inspect function call graphs, analyze repeated subproblems, and observe recursion depth."
        badge="Unit 6: Graph Theory & Trees"
      />

      {/* Control Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <label className="text-xs text-slate-300 font-mono">Algorithm:</label>
          <select
            value={treeType}
            onChange={(e) => setTreeType(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:outline-hidden"
          >
            <option value="fibonacci">Fibonacci: F(n) = F(n-1) + F(n-2)</option>
            <option value="divide_conquer">Divide & Conquer: T(n) = 2T(n/2) + O(n)</option>
          </select>

          <label className="text-xs text-slate-300 font-mono flex items-center gap-2 ml-4">
            <span>Input (n):</span>
            <input
              type="number"
              min="1"
              max={treeType === 'fibonacci' ? 5 : 8}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono text-center focus:outline-hidden"
            />
          </label>
        </div>

        <button
          onClick={() => setMemoizedView(!memoizedView)}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition ${
            memoizedView
              ? 'bg-emerald-950/60 border-emerald-600 text-emerald-300'
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
          }`}
        >
          {memoizedView ? <Eye size={16} /> : <EyeOff size={16} />}
          {memoizedView ? 'Highlight Memoized Saves' : 'Show Naive Expansion'}
        </button>
      </div>

      {/* Tree Complexity Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
          <span className="text-xs text-slate-400 font-mono">Total Recursive Nodes</span>
          <div className="text-2xl font-extrabold text-white font-mono mt-1">{treeStats.totalNodes}</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
          <span className="text-xs text-slate-400 font-mono">Max Tree Depth (Height)</span>
          <div className="text-2xl font-extrabold text-indigo-400 font-mono mt-1">{treeStats.maxDepth}</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
          <span className="text-xs text-slate-400 font-mono">Base Case Leaves</span>
          <div className="text-2xl font-extrabold text-purple-400 font-mono mt-1">{treeStats.leaves}</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
          <span className="text-xs text-slate-400 font-mono">Repeated Subproblems</span>
          <div className="text-2xl font-extrabold text-rose-400 font-mono mt-1">{treeStats.duplicates}</div>
        </div>
      </div>

      {/* Interactive SVG Tree Area */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xs overflow-x-auto">
        <div className="min-w-[850px] flex justify-center">
          <svg width="850" height="420" className="overflow-visible">
            {/* Edges */}
            {edges.map((edge, idx) => (
              <line
                key={idx}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke="#475569"
                strokeWidth="2"
                strokeDasharray={memoizedView ? "4 4" : "none"}
              />
            ))}

            {/* Nodes */}
            {nodes.map((node) => {
              const isBase = node.isLeaf;
              return (
                <g key={node.id} className="cursor-pointer transition-transform hover:scale-110">
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="20"
                    fill={isBase ? '#10b981' : '#6366f1'}
                    stroke="#1e293b"
                    strokeWidth="3"
                    className="shadow-lg"
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Graph Theory Educational Insight */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xs">
        <h4 className="text-sm font-bold text-white mb-2">Discrete Mathematics Connection (Unit 6: Trees)</h4>
        <p className="text-xs text-slate-300 leading-relaxed">
          A recursion tree is a rooted, directed acyclic tree graph where vertices represent subproblem instances
          and edges represent recursive invocations. The number of vertices at each level represents the recursive branching
          factor <code className="text-indigo-400">b^k</code>. Notice how for naive Fibonacci recursion, multiple nodes compute
          identical states (e.g., F(2) and F(3) recomputed repeatedly). Dynamic programming / memoization prunes this tree
          into a directed acyclic linear chain of <code className="text-emerald-400">O(n)</code> nodes.
        </p>
      </div>
    </div>
  );
}
