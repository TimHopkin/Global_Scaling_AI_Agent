import React from 'react';
import { Globe, Building2 } from 'lucide-react';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  onBrandGuidelinesClick: () => void;
  onAgentsExplainedClick: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  onBrandGuidelinesClick, 
  onAgentsExplainedClick 
}) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary-600 rounded-lg">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">GLAI</h1>
                <p className="text-xs text-gray-500">Global Scaling AI Agent</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        {children}
      </main>
      <Footer 
        onBrandGuidelinesClick={onBrandGuidelinesClick}
        onAgentsExplainedClick={onAgentsExplainedClick}
      />
    </div>
  );
};