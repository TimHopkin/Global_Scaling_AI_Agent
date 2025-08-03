import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout/Layout';
import { CompanyProfile } from './components/CompanyProfile/CompanyProfile';
import { GlobalMap } from './components/GlobalMap/GlobalMap';
import { CountryDetails } from './components/CountryDetails/CountryDetails';
import { AIWorkflow } from './components/AIWorkflow/AIWorkflow';
import { CompanyPickerModal } from './components/CompanyPicker/CompanyPickerModal';
import { BrandGuidelines } from './components/BrandGuidelines/BrandGuidelines';
import { AgentsExplained } from './components/AgentsExplained/AgentsExplained';
import { Company, Country } from './types';
import digitalLandSolutionsData from './data/digitalLandSolutions.json';
import countriesData from './data/countries.json';

function App() {
  const [company, setCompany] = useState<Company>(digitalLandSolutionsData as Company);
  const [countries] = useState<Country[]>(countriesData as Country[]);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [showCountryDetails, setShowCountryDetails] = useState(false);
  const [showWorkflow, setShowWorkflow] = useState(false);
  const [showCompanyPicker, setShowCompanyPicker] = useState(false);
  const [showBrandGuidelines, setShowBrandGuidelines] = useState(false);
  const [showAgentsExplained, setShowAgentsExplained] = useState(false);

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setShowCountryDetails(true);
  };

  const handleStartExpansion = (country: Country) => {
    setSelectedCountry(country);
    setShowCountryDetails(false);
    setShowWorkflow(true);
  };

  const handleCloseCountryDetails = () => {
    setShowCountryDetails(false);
    setSelectedCountry(null);
  };

  const handleCloseWorkflow = () => {
    setShowWorkflow(false);
    setSelectedCountry(null);
  };

  const handleOpenCompanyPicker = () => {
    setShowCompanyPicker(true);
  };

  const handleCloseCompanyPicker = () => {
    setShowCompanyPicker(false);
  };

  const handleCompanyGenerated = (newCompany: Company) => {
    setCompany(newCompany);
    setShowCompanyPicker(false);
  };

  const handleOpenBrandGuidelines = () => {
    setShowBrandGuidelines(true);
  };

  const handleCloseBrandGuidelines = () => {
    setShowBrandGuidelines(false);
  };

  const handleOpenAgentsExplained = () => {
    setShowAgentsExplained(true);
  };

  const handleCloseAgentsExplained = () => {
    setShowAgentsExplained(false);
  };

  return (
    <Layout
      onBrandGuidelinesClick={handleOpenBrandGuidelines}
      onAgentsExplainedClick={handleOpenAgentsExplained}
    >
      <div className="space-y-8">
        {/* Company Profile Section */}
        <CompanyProfile 
          company={company} 
          onChangeCompany={handleOpenCompanyPicker}
        />
        
        {/* Global Map Section */}
        <GlobalMap 
          countries={countries}
          onCountrySelect={handleCountrySelect}
          selectedCountry={selectedCountry}
        />
        
        {/* Country Details Modal */}
        {showCountryDetails && selectedCountry && (
          <CountryDetails
            country={selectedCountry}
            onClose={handleCloseCountryDetails}
            onStartExpansion={handleStartExpansion}
          />
        )}
        
        {/* AI Workflow Modal */}
        {showWorkflow && selectedCountry && (
          <AIWorkflow
            country={selectedCountry}
            onClose={handleCloseWorkflow}
          />
        )}
        
        {/* Company Picker Modal */}
        <CompanyPickerModal
          isOpen={showCompanyPicker}
          onClose={handleCloseCompanyPicker}
          onCompanyGenerated={handleCompanyGenerated}
        />
        
        {/* Brand Guidelines Modal */}
        {showBrandGuidelines && (
          <BrandGuidelines onClose={handleCloseBrandGuidelines} />
        )}
        
        {/* Agents Explained Modal */}
        {showAgentsExplained && (
          <AgentsExplained onClose={handleCloseAgentsExplained} />
        )}
      </div>
    </Layout>
  );
}

export default App;