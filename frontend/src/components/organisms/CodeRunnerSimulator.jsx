import React, { useState } from 'react';
import { executeCodeEvaluation } from '../../services/api';
import Button from '../atoms/Button';
import { Play, Loader2, CheckCircle, ShieldCheck, Terminal, Cpu } from 'lucide-react';

export default function CodeRunnerSimulator() {
  const [selectedLang, setSelectedLang] = useState('python');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const codeSnippets = {
    python: `def find_optimal_path(nodes: int, edges: list) -> int:
    # Python 3.12 Sandboxed Runner (Memory: 256MB, CPU: 0.5 vCPU)
    graph = collections.defaultdict(list)
    for u, v, weight in edges:
        graph[u].append((v, weight))
        graph[v].append((u, weight))
        
    pq = [(0, 0)] # (cost, node)
    visited = {}
    while pq:
        cost, u = heapq.heappop(pq)
        if u in visited: continue
        visited[u] = cost
        for v, w in graph[u]:
            if v not in visited:
                heapq.heappush(pq, (cost + w, v))
    return visited.get(nodes - 1, -1)`,

    java: `public class Solution {
    // Java 21 OpenJDK Runner (Memory: 256MB, CPU: 0.5 vCPU)
    public static int findOptimalPath(int nodes, int[][] edges) {
        Map<Integer, List<int[]>> graph = new HashMap<>();
        for (int[] e : edges) {
            graph.computeIfAbsent(e[0], k -> new ArrayList<>()).add(new int[]{e[1], e[2]});
            graph.computeIfAbsent(e[1], k -> new ArrayList<>()).add(new int[]{e[0], e[2]});
        }
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.offer(new int[]{0, 0});
        int[] dist = new int[nodes];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        while (!pq.isEmpty()) {
            int[] curr = pq.poll();
            int cost = curr[0], u = curr[1];
            if (cost > dist[u]) continue;
            for (int[] next : graph.getOrDefault(u, List.of())) {
                if (dist[u] + next[1] < dist[next[0]]) {
                    dist[next[0]] = dist[u] + next[1];
                    pq.offer(new int[]{dist[next[0]], next[0]});
                }
            }
        }
        return dist[nodes - 1] == Integer.MAX_VALUE ? -1 : dist[nodes - 1];
    }
}`,

    javascript: `function findOptimalPath(nodes, edges) {
  // Node.js 20 LTS Sandbox Runner (Memory: 256MB, CPU: 0.5 vCPU)
  const adj = Array.from({ length: nodes }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const dist = new Array(nodes).fill(Infinity);
  dist[0] = 0;
  const pq = [[0, 0]]; // [cost, node]
  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0]);
    const [cost, u] = pq.shift();
    if (cost > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.push([dist[v], v]);
      }
    }
  }
  return dist[nodes - 1] === Infinity ? -1 : dist[nodes - 1];
}`
  };

  const handleRun = async () => {
    setLoading(true);
    const res = await executeCodeEvaluation(codeSnippets[selectedLang], selectedLang);
    if (res && res.data) {
      setResults(res.data);
    }
    setLoading(false);
  };

  return (
    <div className="card-soft overflow-hidden shadow-lg border border-slate-300">
      {/* Editor Header with 3 Language Selectors */}
      <div className="bg-slate-100 px-6 py-3.5 border-b border-slate-200 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-red-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-emerald-400" />
          <span className="text-xs text-slate-700 font-semibold ml-2">Problem #104: Optimal Network Path</span>
        </div>

        {/* 3 Supported Launch Languages */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { setSelectedLang('python'); setResults(null); }}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              selectedLang === 'python'
                ? 'bg-primary text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            🐍 Python 3.12
          </button>
          <button
            type="button"
            onClick={() => { setSelectedLang('java'); setResults(null); }}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              selectedLang === 'java'
                ? 'bg-primary text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            ☕ Java 21
          </button>
          <button
            type="button"
            onClick={() => { setSelectedLang('javascript'); setResults(null); }}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              selectedLang === 'javascript'
                ? 'bg-primary text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            ⚡ JavaScript
          </button>
        </div>
      </div>

      {/* Code View */}
      <div className="p-6 bg-slate-900 text-sm text-slate-200 leading-relaxed overflow-x-auto border-b border-slate-800">
        <pre className="font-sans leading-relaxed">{codeSnippets[selectedLang]}</pre>
      </div>

      {/* Action Bar & Results */}
      <div className="p-6 bg-white">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 font-medium">Container Environment:</span>
            <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1.5 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Docker Sandbox (0.5 vCPU • 256MB RAM)
            </span>
          </div>
          <Button variant="primary" onClick={handleRun} disabled={loading} className="font-semibold shadow-md shadow-primary/20">
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2 text-white" />
                Compiling in {selectedLang.toUpperCase()} Sandbox...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2 text-secondary fill-secondary" />
                Run Test Cases & Verify
              </>
            )}
          </Button>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
          {results ? (
            <div className="space-y-2">
              {results.testCases.map((tc) => (
                <div key={tc.id} className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <span className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <strong>Test Case {tc.id}:</strong> {tc.name}
                  </span>
                  <span className="text-emerald-700 font-bold bg-white px-2 py-0.5 rounded border border-emerald-200">
                    PASSED ({tc.timeMs}ms, {tc.memoryMb}MB)
                  </span>
                </div>
              ))}
              <div className="mt-3 p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-slate-900 flex justify-between items-center">
                <div>
                  <span className="text-xs text-slate-500 font-semibold uppercase">Score Awarded:</span>
                  <span className="text-lg font-bold text-primary ml-2">100 / 100</span>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-semibold border border-emerald-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {results.plagiarismShield}
                </span>
              </div>
            </div>
          ) : (
            'Click "Run Test Cases & Verify" to simulate sandbox container spin-up, hidden test evaluation against edge cases, and AST plagiarism scanning.'
          )}
        </div>
      </div>
    </div>
  );
}
