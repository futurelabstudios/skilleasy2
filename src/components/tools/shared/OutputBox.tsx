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
    <div className={`bg-gray-50 border border-gray-200 rounded-lg p-4 ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-semibold text-gray-700">{title}</h4>
          {copyable && (
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs text-gray-600 hover:text-primary-600 transition-colors"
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
      <div className="text-sm text-gray-800 whitespace-pre-wrap font-mono bg-white p-3 rounded border border-gray-200 max-h-96 overflow-y-auto">
        {content || <span className="text-gray-400">No output yet...</span>}
      </div>
    </div>
  );
};

