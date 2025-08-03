import React from 'react';
import { CompanyPicker } from './CompanyPicker';
import { Company } from '../../types';
import { X, Building2 } from 'lucide-react';

interface CompanyPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCompanyGenerated: (company: Company) => void;
}

export const CompanyPickerModal: React.FC<CompanyPickerModalProps> = ({
  isOpen,
  onClose,
  onCompanyGenerated
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[1000]">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary-100 rounded-lg">
                <Building2 className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Company Picker</h2>
                <p className="text-sm text-gray-600">Generate a new company profile</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-2">How it works</h3>
            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full"></div>
                <span>Enter company registration number from Companies House</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full"></div>
                <span>Provide company website for business analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full"></div>
                <span>Add LinkedIn profile for enhanced insights (optional)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full"></div>
                <span>AI generates comprehensive company profile automatically</span>
              </div>
            </div>
          </div>

          <CompanyPicker 
            onCompanyGenerated={onCompanyGenerated}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
};