import React from 'react';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface OutputBoxProps {
  title?: string;
  content: string;
  copyable?: boolean;
  className?: string;
}

export const OutputBox: React.FC<OutputBoxProps> = ({ 
  title, 
  content, 
  copyable = true,
  className = '' 
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`bg-slate-900/50 border border-slate-700/50 rounded-xl p-5 ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-slate-300">{title}</h4>
          {copyable && (
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-400 transition-colors px-2 py-1 rounded-lg hover:bg-slate-800/50"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  Copy
                </>
              )}
            </button>
          )}
        </div>
      )}
      <div className="text-sm text-slate-200 whitespace-pre-wrap font-mono bg-slate-950/50 p-4 rounded-lg border border-slate-800/50 max-h-96 overflow-y-auto">
        {content || <span className="text-slate-600">No output yet...</span>}
      </div>
    </div>
  );
};
