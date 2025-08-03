import React from 'react';
import { Country } from '../../types';
import { 
  X, 
  MapPin, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  FileText, 
  CheckCircle,
  Building2,
  Globe,
  Target
} from 'lucide-react';

interface CountryDetailsProps {
  country: Country;
  onClose: () => void;
  onStartExpansion: (country: Country) => void;
}

export const CountryDetails: React.FC<CountryDetailsProps> = ({ 
  country, 
  onClose, 
  onStartExpansion 
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[1000]">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-xl">
                <Globe className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{country.name}</h2>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm text-gray-500">{country.region}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
                    Rank #{country.easeOfBusinessRank}
                  </span>
                </div>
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

        <div className="p-6 space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-primary-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-medium text-gray-900">Business Score</span>
              </div>
              <p className="text-2xl font-bold text-primary-600">
                {country.easeOfBusinessScore}/100
              </p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-900">Population</span>
              </div>
              <p className="text-2xl font-bold text-blue-600">
                {(country.population / 1000000).toFixed(1)}M
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-900">GDP</span>
              </div>
              <p className="text-2xl font-bold text-green-600">
                ${(country.gdp / 1000000000000).toFixed(1)}T
              </p>
            </div>

            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-gray-900">Setup Time</span>
              </div>
              <p className="text-2xl font-bold text-orange-600">
                {country.expansionRequirements.timeToSetup}
              </p>
            </div>
          </div>

          {/* Market Fit Analysis */}
          {country.marketFit && (
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Target className="w-5 h-5 mr-2 text-primary-600" />
                  Market Fit for Digital Land Solutions
                </h3>
                <div className="text-right">
                  <span className="text-3xl font-bold text-primary-600">
                    {country.marketFit.score}/10
                  </span>
                  <p className="text-sm text-gray-600">Excellent Fit</p>
                </div>
              </div>
              <div className="w-full bg-white rounded-full h-3 mb-4">
                <div 
                  className="bg-gradient-to-r from-primary-500 to-blue-500 h-3 rounded-full" 
                  style={{ width: `${country.marketFit.score * 10}%` }}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {country.marketFit.reasons.map((reason, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Expansion Requirements */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-gray-600" />
              Expansion Requirements
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Entity Setup</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Corporate Tax Rate:</span>
                    <span className="text-sm font-medium">{country.expansionRequirements.corporateTaxRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Visa Required:</span>
                    <span className="text-sm font-medium">
                      {country.expansionRequirements.visaRequired ? 'Yes' : 'No'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Setup Timeline:</span>
                    <span className="text-sm font-medium">{country.expansionRequirements.timeToSetup}</span>
                  </div>
                  {country.expansionRequirements.minimumCapital && (
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Minimum Capital:</span>
                      <span className="text-sm font-medium">{country.expansionRequirements.minimumCapital}</span>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Entity Types Available</h4>
                <div className="space-y-2">
                  {country.expansionRequirements.entityTypes.map((type, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Building2 className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Basic Country Info */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-gray-600" />
              Country Overview
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-500">Capital</p>
                <p className="font-medium text-gray-900">{country.capital}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Currency</p>
                <p className="font-medium text-gray-900">{country.currency}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Primary Language</p>
                <p className="font-medium text-gray-900">{country.language}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-xl">
          <div className="flex space-x-4">
            <button 
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button 
              onClick={() => onStartExpansion(country)}
              className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Start Expansion Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};