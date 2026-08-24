import React from 'react';
import { useAgent } from '../context/AgentContext';
import { ProductItem } from '../types';
import {
  Scale,
  Sparkles,
  Download,
  X,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

export const ComparisonView: React.FC = () => {
  const {
    comparisonList,
    toggleProductInComparison,
    setSelectedProduct,
    navigateTo,
    formatPrice,
    showNotification,
  } = useAgent();

  const handleExport = () => {
    showNotification('Exporting Matrix Analysis to structured JSON report...');
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(comparisonList, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `AgentGrowth_Matrix_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleProceedWithProduct = (product: ProductItem) => {
    setSelectedProduct(product);
    navigateTo('decision');
  };

  if (comparisonList.length === 0) {
    return (
      <div className="py-16 text-center max-w-lg mx-auto px-4">
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mx-auto mb-3">
          <Scale className="w-5 h-5 text-purple-400" />
        </div>
        <h2 className="text-lg font-display font-bold text-white mb-1">No Candidates Selected</h2>
        <p className="text-xs text-slate-400 mb-5">
          Select at least one candidate from the evaluation results to inspect the side-by-side spec matrix.
        </p>
        <button
          onClick={() => navigateTo('evaluation')}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-md shadow-md"
        >
          Return to Candidate Evaluation
        </button>
      </div>
    );
  }

  const specRows = [
    {
      label: 'Match Score',
      render: (p: ProductItem) => (
        <div className="flex items-center gap-1.5 font-mono font-bold text-purple-300">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>{p.matchScore}%</span>
          {p.isTopPick && (
            <span className="text-[9px] bg-purple-900/40 text-purple-300 px-1.5 py-0.2 rounded font-semibold border border-purple-800/50">
              TOP PICK
            </span>
          )}
        </div>
      ),
    },
    {
      label: 'Verified Price',
      render: (p: ProductItem) => (
        <div>
          <span className="font-mono font-bold text-white text-sm">{formatPrice(p.price)}</span>
          <span className="text-[10px] text-slate-500 block font-mono">
            via {p.merchants.find((m) => m.isBestPrice)?.name || 'Direct'}
          </span>
        </div>
      ),
    },
    {
      label: 'Processor (CPU)',
      render: (p: ProductItem) => <span className="font-mono text-xs text-slate-200">{p.specs.processor}</span>,
    },
    {
      label: 'RAM & Memory',
      render: (p: ProductItem) => <span className="font-mono text-xs text-slate-200">{p.specs.ram}</span>,
    },
    {
      label: 'Storage Capacity',
      render: (p: ProductItem) => <span className="font-mono text-xs text-slate-200">{p.specs.storage}</span>,
    },
    {
      label: 'Display Technology',
      render: (p: ProductItem) => (
        <span className={`font-mono text-xs ${p.isTopPick ? 'text-purple-300 font-semibold' : 'text-slate-300'}`}>
          {p.specs.display}
        </span>
      ),
    },
    {
      label: 'Battery Runtime',
      render: (p: ProductItem) => (
        <div className="flex items-center gap-1.5 text-green-400 font-mono text-xs font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{p.specs.batteryHours} ({p.specs.battery})</span>
        </div>
      ),
    },
    {
      label: 'Weight & Chassis',
      render: (p: ProductItem) => <span className="font-mono text-xs text-slate-200">{p.specs.weight}</span>,
    },
    {
      label: 'Thermals & Cooling',
      render: (p: ProductItem) => <span className="font-mono text-xs text-slate-300">{p.specs.thermals}</span>,
    },
    {
      label: 'Port Array',
      render: (p: ProductItem) => (
        <div className="flex flex-wrap gap-1">
          {p.specs.ports.slice(0, 3).map((port, idx) => (
            <span key={idx} className="text-[10px] bg-[#050610] px-1.5 py-0.5 rounded border border-[#1E1F35] text-slate-300 font-mono">
              {port}
            </span>
          ))}
        </div>
      ),
    },
    {
      label: 'Agent Recommendation Summary',
      render: (p: ProductItem) => (
        <p className="text-xs text-slate-300 leading-relaxed font-sans">
          {p.agentPerspective.strategicFit}
        </p>
      ),
    },
  ];

  return (
    <div className="py-6 max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
      {/* Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded bg-purple-950/40 border border-purple-800/40 text-purple-300 text-[10px] font-mono font-semibold">
              SPECIFICATION MATRIX
            </span>
            <span className="text-xs text-slate-400 font-mono">Developer Hardware Synthesis</span>
          </div>
          <h1 className="text-xl font-display font-bold text-white tracking-tight">
            Multi-Dimensional Candidate Matrix
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono bg-[#0A0B1E] hover:bg-[#11122D] text-slate-200 border border-[#1E1F35] transition-all shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-purple-400" />
            <span>Export JSON</span>
          </button>

          <button
            onClick={() => navigateTo('evaluation')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono bg-purple-600/20 hover:bg-purple-600/30 text-purple-200 border border-purple-500/40 transition-all"
          >
            <span>Back to Candidates</span>
          </button>
        </div>
      </div>

      {/* Comparison Table Container */}
      <div className="bg-[#0A0B1E] rounded-xl border border-[#1E1F35] overflow-x-auto shadow-xl">
        <table className="w-full text-left border-collapse min-w-[650px]">
          <thead>
            <tr className="border-b border-[#1E1F35] bg-[#070818]">
              <th className="p-3.5 w-44 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Specification Metric
              </th>
              {comparisonList.map((product) => (
                <th
                  key={product.id}
                  className={`p-3.5 w-60 align-top relative ${
                    product.isTopPick ? 'bg-purple-950/20 border-x border-purple-500/30' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-mono text-slate-400 font-semibold">
                        {product.brand}
                      </span>
                      <button
                        onClick={() => toggleProductInComparison(product.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                        title="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="relative rounded-lg overflow-hidden h-24 bg-[#050610] border border-[#1E1F35]">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <h3 className="font-display font-bold text-xs sm:text-sm text-white line-clamp-1">
                      {product.title}
                    </h3>

                    <button
                      onClick={() => handleProceedWithProduct(product)}
                      className={`w-full py-1 px-2 rounded text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                        product.isTopPick
                          ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/30'
                          : 'bg-[#11122D] hover:bg-[#1E1F35] text-slate-200 border border-[#1E1F35]'
                      }`}
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>Authorize</span>
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#1E1F35] text-xs font-mono">
            {specRows.map((row, idx) => (
              <tr key={idx} className="hover:bg-[#11122D]/40 transition-colors">
                <td className="p-3.5 font-semibold text-slate-400 bg-[#070818]/60 text-[11px]">
                  {row.label}
                </td>
                {comparisonList.map((product) => (
                  <td
                    key={product.id}
                    className={`p-3.5 align-top ${
                      product.isTopPick ? 'bg-purple-950/10 border-x border-purple-500/20' : ''
                    }`}
                  >
                    {row.render(product)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
