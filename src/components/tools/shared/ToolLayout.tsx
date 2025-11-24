import { Loader2 } from 'lucide-react';

interface ToolLayoutProps {
  title: string;
  description: string;
  icon: React.ElementType;
  children: React.ReactNode;
  isLoading?: boolean;
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({ 
  title, 
  description, 
  icon: Icon, 
  children,
  isLoading = false 
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4 pb-6 border-b border-slate-700/50">
        <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 rounded-xl backdrop-blur-sm">
          <Icon className="w-6 h-6 text-cyan-400" />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
      
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <div className="relative">
            <Loader2 className="w-10 h-10 text-cyan-500 animate-spin" />
            <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-xl animate-pulse" />
          </div>
          <span className="ml-4 text-slate-400">Processing...</span>
        </div>
      )}
      
      <div className={isLoading ? 'opacity-50 pointer-events-none' : ''}>
        {children}
      </div>
    </div>
  );
};
