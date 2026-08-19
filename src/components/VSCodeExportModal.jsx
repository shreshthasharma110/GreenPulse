import React, { useState } from 'react';
import { 
  Code2, 
  Copy, 
  Check, 
  FolderOpen, 
  Terminal, 
  ExternalLink, 
  X, 
  CheckCircle2, 
  Sparkles,
  FileCode,
  Layers
} from 'lucide-react';

export default function VSCodeExportModal({ isOpen, onClose }) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedPath, setCopiedPath] = useState(false);

  if (!isOpen) return null;

  const projectPath = 'C:\\Users\\Welcome\\.gemini\\antigravity\\scratch\\greenpulse';
  const openCommand = `code "${projectPath}"`;
  const devCommand = `cd "${projectPath}"\nnpm run dev`;

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'path') {
      setCopiedPath(true);
      setTimeout(() => setCopiedPath(false), 2000);
    } else {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="max-w-2xl w-full bg-[#111726] border border-cyan-500/40 rounded-2xl p-6 shadow-2xl shadow-cyan-950/60 flex flex-col max-h-[90vh] overflow-y-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/30 text-cyan-400">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                Open in Visual Studio Code
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Pre-configured
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Direct workspace location and one-click IDE setup
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Open Folder in VS Code */}
        <div className="space-y-4 text-xs font-mono">
          
          <div>
            <span className="text-slate-300 font-bold block mb-1 text-xs">
              1. Project Directory Path:
            </span>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-300">
              <span className="truncate mr-2 font-mono text-emerald-400">{projectPath}</span>
              <button
                type="button"
                onClick={() => copyToClipboard(projectPath, 'path')}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-sans transition-colors flex-shrink-0"
              >
                {copiedPath ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedPath ? 'Copied' : 'Copy Path'}
              </button>
            </div>
          </div>

          {/* Step 2: One-click CLI command */}
          <div>
            <span className="text-slate-300 font-bold block mb-1 text-xs">
              2. Launch VS Code from Terminal:
            </span>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-300">
              <span className="font-mono text-cyan-300">{openCommand}</span>
              <button
                type="button"
                onClick={() => copyToClipboard(openCommand, 'code')}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-sans transition-colors flex-shrink-0"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedCode ? 'Copied' : 'Copy Command'}
              </button>
            </div>
          </div>

          {/* Included Configurations Summary */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 font-sans">
            <h4 className="font-bold text-white mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Pre-Installed VS Code Workspace Features:
            </h4>
            <ul className="space-y-1.5 text-slate-300 text-xs font-mono">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span><strong className="text-white">.vscode/settings.json:</strong> Auto-formatting & Tailwind CSS autocomplete</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span><strong className="text-white">.vscode/launch.json:</strong> F5 one-click Chrome & Edge live debugging</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span><strong className="text-white">.vscode/tasks.json:</strong> Quick build & dev server launch tasks</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span><strong className="text-white">README.md:</strong> Complete architecture & developer guide</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 font-mono">
            GreenPulse EMS • React 18 + Tailwind CSS + Recharts
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
}
