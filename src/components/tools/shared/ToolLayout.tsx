import React from 'react';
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
      <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
        <div className="p-3 bg-primary-100 rounded-xl">
          <Icon className="w-6 h-6 text-primary-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
          <p className="text-gray-600 text-sm">{description}</p>
        </div>
      </div>
      
      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
          <span className="ml-3 text-gray-600">Processing...</span>
        </div>
      )}
      
      <div className={isLoading ? 'opacity-50 pointer-events-none' : ''}>
        {children}
      </div>
    </div>
  );
};

