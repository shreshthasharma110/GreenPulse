import React, { useState } from 'react';
import { 
  Sparkles, 
  AlertTriangle, 
  AlertCircle, 
  CheckCircle2, 
  Lightbulb, 
  ArrowRight, 
  DollarSign, 
  Leaf, 
  Zap, 
  Check, 
  Clock,
  Filter
} from 'lucide-react';

export default function AIInsightPanel({ alerts, optimizations, onApplyOptimization }) {
  const [filterSeverity, setFilterSeverity] = useState('all'); // 'all' | 'critical' | 'warning' | 'optimization'
  const [justApplied, setJustApplied] = useState(null);

  const handleApply = (optId) => {
    onApplyOptimization(optId);
    setJustApplied(optId);
    setTimeout(() => {
      setJustApplied(null);
    }, 2500);
  };

  const filteredAlerts = (alerts || []).filter(alert => {
    if (filterSeverity === 'all') return true;
    return alert.severity === filterSeverity;
  });

  return (
    <div className="rounded-2xl bg-[#111726]/80 border border-slate-800/90 p-5 shadow-lg backdrop-blur-md flex flex-col h-full">
      
      {/* Panel Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white tracking-tight">
              AI Insight Engine & Anomaly Feed
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time pattern anomaly classification and proactive microgrid dispatch
          </p>
        </div>

        {/* Severity Filter */}
        <div className="flex items-center gap-1 p-1 bg-slate-900/90 rounded-xl border border-slate-800 text-xs font-mono">
          <Filter className="w-3 h-3 text-slate-500 ml-1.5 mr-0.5" />
          {['all', 'warning', 'optimization', 'critical'].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-2 py-0.5 rounded-lg capitalize transition-all ${
                filterSeverity === sev
                  ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1">
        
        {/* Left Column: Anomaly Alert Feed */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
              Live Anomaly Feed ({filteredAlerts.length})
            </span>
            <span className="text-[10px] font-mono text-slate-500">Auto-refreshing</span>
          </div>

          <div className="space-y-2.5 overflow-y-auto max-h-[320px] pr-1">
            {filteredAlerts.length === 0 ? (
              <div className="p-6 text-center rounded-xl bg-slate-900/40 border border-slate-800/60 text-slate-500 text-xs">
                No alerts matching the selected filter.
              </div>
            ) : (
              filteredAlerts.map((alert) => {
                let badgeClass = 'bg-amber-500/10 text-amber-300 border-amber-500/30';
                let Icon = AlertTriangle;

                if (alert.severity === 'critical') {
                  badgeClass = 'bg-rose-500/10 text-rose-300 border-rose-500/30';
                  Icon = AlertCircle;
                } else if (alert.severity === 'optimization') {
                  badgeClass = 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30';
                  Icon = Lightbulb;
                } else if (alert.severity === 'info') {
                  badgeClass = 'bg-slate-700/20 text-slate-300 border-slate-700';
                  Icon = CheckCircle2;
                }

                return (
                  <div 
                    key={alert.id}
                    className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700 transition-all text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase border ${badgeClass}`}>
                          {alert.severity}
                        </span>
                        <span className="font-semibold text-slate-200">
                          {alert.title}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        {alert.timestamp}
                      </span>
                    </div>

                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      {alert.description}
                    </p>

                    <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-800/60 pt-1">
                      <span>Source: {alert.category}</span>
                      <span className={alert.resolved ? 'text-emerald-400' : 'text-amber-400'}>
                        {alert.resolved ? '✓ Resolved' : '● Monitoring'}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: AI Optimization Suggestions */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <Lightbulb className="w-3.5 h-3.5 text-cyan-400" />
              Autonomous Optimization Proposals
            </span>
            <span className="text-[10px] font-mono text-cyan-400 font-medium">Actionable AI</span>
          </div>

          <div className="space-y-2.5 overflow-y-auto max-h-[320px] pr-1">
            {(optimizations || []).map((opt) => (
              <div 
                key={opt.id}
                className={`p-3.5 rounded-xl border transition-all ${
                  opt.applied 
                    ? 'bg-slate-900/40 border-emerald-500/20 text-slate-400' 
                    : 'bg-slate-900/80 border-cyan-500/30 hover:border-cyan-500/50 shadow-md shadow-cyan-950/20'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded bg-cyan-500/10 text-cyan-400">
                      <Zap className="w-3.5 h-3.5" />
                    </span>
                    <h4 className={`text-xs font-bold ${opt.applied ? 'text-slate-300 line-through' : 'text-white'}`}>
                      {opt.title}
                    </h4>
                  </div>
                  <span className={`text-[10px] font-mono font-medium px-1.5 py-0.5 rounded border ${
                    opt.impact === 'High' 
                      ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' 
                      : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                  }`}>
                    {opt.impact} Impact
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
                  {opt.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/70">
                  <div className="flex items-center gap-3 text-[10px] font-mono">
                    <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                      <DollarSign className="w-3 h-3" />
                      {opt.estimatedSavings}
                    </span>
                    <span className="text-teal-300 flex items-center gap-1">
                      <Leaf className="w-3 h-3" />
                      {opt.co2Reduction}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleApply(opt.id)}
                    disabled={opt.applied}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all font-mono ${
                      opt.applied
                        ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30 cursor-default'
                        : justApplied === opt.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400'
                    }`}
                  >
                    {opt.applied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        Dispatched
                      </>
                    ) : justApplied === opt.id ? (
                      <>
                        <Check className="w-3 h-3" />
                        Applying...
                      </>
                    ) : (
                      <>
                        Apply Dispatch
                        <ArrowRight className="w-3 h-3" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
