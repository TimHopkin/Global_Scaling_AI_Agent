import React from 'react';
import { Building2, MapPin, Users, TrendingUp, Globe, CheckCircle, RefreshCw } from 'lucide-react';
import { Company } from '../../types';

interface CompanyProfileProps {
  company: Company;
  onChangeCompany?: () => void;
}

export const CompanyProfile: React.FC<CompanyProfileProps> = ({ company, onChangeCompany }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-xl">
            <Building2 className="w-8 h-8 text-primary-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{company.name}</h2>
            <p className="text-gray-600">{company.industry}</p>
            <div className="flex items-center mt-2 text-sm text-gray-500">
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                Active Company
              </span>
              <span className="mx-2">•</span>
              <span>Reg. {company.registrationNumber}</span>
            </div>
          </div>
        </div>
        {onChangeCompany && (
          <button
            onClick={onChangeCompany}
            className="flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Change Company</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="flex items-center space-x-3">
          <MapPin className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-sm font-medium text-gray-900">Headquarters</p>
            <p className="text-sm text-gray-600">{company.address.country}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Users className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-sm font-medium text-gray-900">Team Size</p>
            <p className="text-sm text-gray-600">{company.employees || 'Not specified'}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <TrendingUp className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-sm font-medium text-gray-900">Revenue</p>
            <p className="text-sm text-gray-600">{company.revenue || 'Not disclosed'}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Business Overview</h3>
        <p className="text-gray-600 mb-4">{company.description}</p>
        
        {(company as any).strengths && (
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-2">Key Strengths</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {(company as any).strengths.map((strength: string, index: number) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-600">{strength}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {(company as any).globalExpansionReadiness && (
        <div className="mt-6 p-4 bg-primary-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-gray-900 flex items-center">
              <Globe className="w-4 h-4 mr-2 text-primary-600" />
              Global Expansion Readiness
            </h4>
            <span className="text-2xl font-bold text-primary-600">
              {(company as any).globalExpansionReadiness.score}/10
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
            <div 
              className="bg-primary-600 h-2 rounded-full" 
              style={{ width: `${(company as any).globalExpansionReadiness.score * 10}%` }}
            />
          </div>
          <ul className="text-sm text-gray-600 space-y-1">
            {(company as any).globalExpansionReadiness.factors.map((factor: string, index: number) => (
              <li key={index} className="flex items-center">
                <CheckCircle className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                {factor}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};