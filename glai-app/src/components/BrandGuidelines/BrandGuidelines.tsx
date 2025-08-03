import React from 'react';
import { X, Palette, Type, Image, Link, Globe } from 'lucide-react';

interface BrandGuidelinesProps {
  onClose: () => void;
}

export const BrandGuidelines: React.FC<BrandGuidelinesProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[1000]">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Brand Guidelines</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Brand Overview */}
          <section>
            <div className="flex items-center space-x-3 mb-4">
              <Globe className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-semibold text-gray-900">GLAI Brand Overview</h3>
            </div>
            <p className="text-gray-600 mb-4">
              GLAI (Global Scaling AI Agent) represents innovation in international business expansion, 
              combining artificial intelligence with strategic market analysis to help companies scale globally.
            </p>
          </section>

          {/* Color Palette */}
          <section>
            <div className="flex items-center space-x-3 mb-4">
              <Palette className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-semibold text-gray-900">Color Palette</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-lg mx-auto mb-2"></div>
                <p className="text-sm font-medium text-gray-900">Primary Blue</p>
                <p className="text-xs text-gray-500">#2563eb</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-900 rounded-lg mx-auto mb-2"></div>
                <p className="text-sm font-medium text-gray-900">Dark Gray</p>
                <p className="text-xs text-gray-500">#111827</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-600 rounded-lg mx-auto mb-2"></div>
                <p className="text-sm font-medium text-gray-900">Medium Gray</p>
                <p className="text-xs text-gray-500">#4b5563</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-50 border border-gray-200 rounded-lg mx-auto mb-2"></div>
                <p className="text-sm font-medium text-gray-900">Light Gray</p>
                <p className="text-xs text-gray-500">#f9fafb</p>
              </div>
            </div>
          </section>

          {/* Typography */}
          <section>
            <div className="flex items-center space-x-3 mb-4">
              <Type className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-semibold text-gray-900">Typography</h3>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="text-3xl font-bold text-gray-900 mb-2">Heading 1 - Bold, 30px</h4>
                <p className="text-sm text-gray-500">Used for main page titles and primary headings</p>
              </div>
              <div>
                <h5 className="text-xl font-semibold text-gray-900 mb-2">Heading 2 - Semibold, 20px</h5>
                <p className="text-sm text-gray-500">Used for section headings and card titles</p>
              </div>
              <div>
                <p className="text-base text-gray-600 mb-2">Body Text - Regular, 16px</p>
                <p className="text-sm text-gray-500">Used for main content and descriptions</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-2">Small Text - Regular, 14px</p>
                <p className="text-xs text-gray-400">Used for captions and secondary information</p>
              </div>
            </div>
          </section>

          {/* Logo Usage */}
          <section>
            <div className="flex items-center space-x-3 mb-4">
              <Image className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-semibold text-gray-900">Logo Usage</h3>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center justify-center w-12 h-12 bg-primary-600 rounded-lg">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">GLAI</h4>
                  <p className="text-sm text-gray-500">Global Scaling AI Agent</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                The GLAI logo combines the globe icon with clean typography. Always maintain proper spacing 
                and never alter the proportions or colors.
              </p>
            </div>
          </section>

          {/* Link Previews */}
          <section>
            <div className="flex items-center space-x-3 mb-4">
              <Link className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-semibold text-gray-900">Link Preview Standards</h3>
            </div>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Social Media Link Previews</h4>
                <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-primary-600">
                  <h5 className="font-semibold text-gray-900">GLAI - Global Scaling AI Agent</h5>
                  <p className="text-sm text-gray-600 mt-1">
                    Intelligent AI-powered platform for global business expansion and market analysis
                  </p>
                  <p className="text-xs text-gray-500 mt-2">glai.example.com</p>
                </div>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Email Signature Format</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary-600 rounded">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">GLAI</p>
                      <p className="text-xs text-gray-500">Global Scaling AI Agent</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Usage Guidelines */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Usage Guidelines</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <p className="text-gray-600">Always use the primary blue (#2563eb) for interactive elements</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <p className="text-gray-600">Maintain consistent spacing and alignment across all components</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <p className="text-gray-600">Use rounded corners (8px radius) for cards and buttons</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <p className="text-gray-600">Never stretch or distort the logo proportions</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <p className="text-gray-600">Avoid using colors outside the defined palette</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};