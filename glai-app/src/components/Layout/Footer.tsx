import React from 'react';
import { FileText, Bot } from 'lucide-react';

interface FooterProps {
  onBrandGuidelinesClick: () => void;
  onAgentsExplainedClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  onBrandGuidelinesClick, 
  onAgentsExplainedClick 
}) => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-center space-x-8">
          <button
            onClick={onBrandGuidelinesClick}
            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">Brand Guidelines</span>
          </button>
          <div className="w-px h-4 bg-gray-300" />
          <button
            onClick={onAgentsExplainedClick}
            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <Bot className="w-4 h-4" />
            <span className="text-sm font-medium">Agents Explained</span>
          </button>
        </div>
      </div>
    </footer>
  );
};