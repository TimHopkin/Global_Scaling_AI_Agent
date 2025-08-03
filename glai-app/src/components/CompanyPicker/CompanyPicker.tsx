import React, { useState } from 'react';
import { CompanyPickerData, Company } from '../../types';
import { 
  Building2, 
  Globe, 
  Linkedin, 
  Search, 
  Loader2, 
  CheckCircle, 
  AlertCircle,
  X
} from 'lucide-react';

interface CompanyPickerProps {
  onCompanyGenerated: (company: Company) => void;
  onClose: () => void;
}

const mockCompanyGeneration = async (data: CompanyPickerData): Promise<Company> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Mock company data generation based on inputs
  const companyName = `Generated Company ${data.registrationNumber}`;
  
  return {
    id: `gen-${Date.now()}`,
    name: companyName,
    registrationNumber: data.registrationNumber,
    incorporatedDate: "2020-05-15",
    address: {
      street: "Mock Street 123",
      city: "London",
      postalCode: "SW1A 1AA",
      country: "United Kingdom"
    },
    industry: "Technology",
    businessType: "Private Limited Company",
    description: `${companyName} is a forward-thinking technology company focused on innovative solutions and global expansion opportunities.`,
    website: data.website,
    employees: "11-50",
    revenue: "£1M-5M",
    strengths: [
      "Strong digital presence",
      "Scalable business model",
      "International market potential",
      "Innovative technology stack"
    ],
    globalExpansionReadiness: {
      score: 7.8,
      factors: [
        "Digital-first approach",
        "Established web presence",
        "Growth-oriented strategy",
        "Market expansion capability"
      ]
    }
  };
};

export const CompanyPicker: React.FC<CompanyPickerProps> = ({ onCompanyGenerated, onClose }) => {
  const [formData, setFormData] = useState<CompanyPickerData>({
    registrationNumber: '',
    website: '',
    linkedinUrl: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<CompanyPickerData>>({});
  const [step, setStep] = useState<'form' | 'loading' | 'success' | 'error'>('form');
  const [generatedCompany, setGeneratedCompany] = useState<Company | null>(null);

  const validateForm = (): boolean => {
    const newErrors: Partial<CompanyPickerData> = {};
    
    if (!formData.registrationNumber.trim()) {
      newErrors.registrationNumber = 'Company number is required';
    } else if (!/^\d{8}$/.test(formData.registrationNumber.trim())) {
      newErrors.registrationNumber = 'Company number must be 8 digits';
    }
    
    if (!formData.website.trim()) {
      newErrors.website = 'Website URL is required';
    } else if (!/^https?:\/\/.+\..+/.test(formData.website.trim())) {
      newErrors.website = 'Please enter a valid website URL';
    }
    
    if (formData.linkedinUrl && !/^https?:\/\/(www\.)?linkedin\.com/.test(formData.linkedinUrl.trim())) {
      newErrors.linkedinUrl = 'Please enter a valid LinkedIn URL';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setStep('loading');
    
    try {
      const company = await mockCompanyGeneration(formData);
      setGeneratedCompany(company);
      setStep('success');
    } catch (error) {
      setStep('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseCompany = () => {
    if (generatedCompany) {
      onCompanyGenerated(generatedCompany);
      onClose();
    }
  };

  const handleStartOver = () => {
    setStep('form');
    setFormData({ registrationNumber: '', website: '', linkedinUrl: '' });
    setErrors({});
    setGeneratedCompany(null);
  };

  if (step === 'loading') {
    return (
      <div className="text-center py-12">
        <div className="flex justify-center mb-4">
          <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Generating Company Profile</h3>
        <p className="text-gray-600 mb-4">
          Analyzing company data from multiple sources...
        </p>
        <div className="space-y-2 text-sm text-gray-500">
          <p>✓ Fetching Companies House data</p>
          <p>✓ Analyzing website content</p>
          <p>✓ Processing business information</p>
          <p className="text-primary-600">• Generating expansion readiness score</p>
        </div>
      </div>
    );
  }

  if (step === 'success' && generatedCompany) {
    return (
      <div className="text-center py-8">
        <div className="flex justify-center mb-4">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Profile Generated Successfully!</h3>
        
        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
          <h4 className="font-medium text-gray-900 mb-2">{generatedCompany.name}</h4>
          <div className="space-y-1 text-sm text-gray-600">
            <p><span className="font-medium">Registration:</span> {generatedCompany.registrationNumber}</p>
            <p><span className="font-medium">Industry:</span> {generatedCompany.industry}</p>
            <p><span className="font-medium">Employees:</span> {generatedCompany.employees}</p>
            <p><span className="font-medium">Expansion Score:</span> {generatedCompany.globalExpansionReadiness?.score}/10</p>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={handleStartOver}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Try Another Company
          </button>
          <button
            onClick={handleUseCompany}
            className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Use This Company
          </button>
        </div>
      </div>
    );
  }

  if (step === 'error') {
    return (
      <div className="text-center py-8">
        <div className="flex justify-center mb-4">
          <AlertCircle className="w-12 h-12 text-red-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Generation Failed</h3>
        <p className="text-gray-600 mb-6">
          We couldn't generate a profile for this company. Please check the details and try again.
        </p>
        <button
          onClick={handleStartOver}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="flex items-center text-sm font-medium text-gray-900 mb-2">
          <Building2 className="w-4 h-4 mr-2 text-gray-600" />
          Company Registration Number *
        </label>
        <input
          type="text"
          value={formData.registrationNumber}
          onChange={(e) => setFormData(prev => ({ ...prev, registrationNumber: e.target.value }))}
          placeholder="e.g., 09850158"
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
            errors.registrationNumber ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.registrationNumber && (
          <p className="mt-1 text-sm text-red-600">{errors.registrationNumber}</p>
        )}
      </div>

      <div>
        <label className="flex items-center text-sm font-medium text-gray-900 mb-2">
          <Globe className="w-4 h-4 mr-2 text-gray-600" />
          Company Website URL *
        </label>
        <input
          type="url"
          value={formData.website}
          onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
          placeholder="https://www.company.com"
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
            errors.website ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.website && (
          <p className="mt-1 text-sm text-red-600">{errors.website}</p>
        )}
      </div>

      <div>
        <label className="flex items-center text-sm font-medium text-gray-900 mb-2">
          <Linkedin className="w-4 h-4 mr-2 text-gray-600" />
          LinkedIn Profile URL (Optional)
        </label>
        <input
          type="url"
          value={formData.linkedinUrl}
          onChange={(e) => setFormData(prev => ({ ...prev, linkedinUrl: e.target.value }))}
          placeholder="https://www.linkedin.com/company/..."
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
            errors.linkedinUrl ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.linkedinUrl && (
          <p className="mt-1 text-sm text-red-600">{errors.linkedinUrl}</p>
        )}
        <p className="mt-1 text-xs text-gray-500">
          Adding LinkedIn helps generate more accurate business insights
        </p>
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 flex items-center justify-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
        >
          <Search className="w-4 h-4 mr-2" />
          Generate Profile
        </button>
      </div>
    </form>
  );
};