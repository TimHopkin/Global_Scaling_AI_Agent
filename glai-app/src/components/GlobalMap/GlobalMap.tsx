import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Country } from '../../types';
import { MapPin, TrendingUp, DollarSign, Clock } from 'lucide-react';

interface GlobalMapProps {
  countries: Country[];
  onCountrySelect: (country: Country) => void;
  selectedCountry?: Country | null;
}

const MapUpdater: React.FC<{ countries: Country[] }> = ({ countries }) => {
  const map = useMap();
  
  useEffect(() => {
    if (countries.length > 0) {
      const bounds = countries.map(country => country.coordinates as [number, number]);
      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [20, 20] });
      }
    }
  }, [countries, map]);

  return null;
};

const getColorByScore = (score: number): string => {
  if (score >= 85) return '#10b981'; // green-500
  if (score >= 80) return '#84cc16'; // lime-500
  if (score >= 75) return '#eab308'; // yellow-500
  if (score >= 70) return '#f97316'; // orange-500
  return '#ef4444'; // red-500
};

const getRadiusByScore = (score: number): number => {
  return Math.max(8, Math.min(16, score / 5));
};

export const GlobalMap: React.FC<GlobalMapProps> = ({ countries, onCountrySelect, selectedCountry }) => {
  const [mapCenter] = useState<[number, number]>([20, 0]);
  const [mapZoom] = useState<number>(2);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Global Expansion Opportunities</h2>
        <p className="text-sm text-gray-600 mt-1">
          Countries are color-coded by ease of business score. Click to explore expansion details.
        </p>
        <div className="flex items-center space-x-4 mt-3 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-gray-600">Excellent (85+)</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-lime-500"></div>
            <span className="text-gray-600">Very Good (80-84)</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-gray-600">Good (75-79)</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span className="text-gray-600">Fair (70-74)</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-gray-600">Challenging (&lt;70)</span>
          </div>
        </div>
      </div>
      
      <div className="h-96 relative">
        <MapContainer
          center={mapCenter}
          zoom={mapZoom}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
          zoomControl={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <MapUpdater countries={countries} />
          
          {countries.map((country) => (
            <CircleMarker
              key={country.id}
              center={country.coordinates}
              radius={getRadiusByScore(country.easeOfBusinessScore)}
              pathOptions={{
                color: selectedCountry?.id === country.id ? '#1d4ed8' : getColorByScore(country.easeOfBusinessScore),
                fillColor: selectedCountry?.id === country.id ? '#1d4ed8' : getColorByScore(country.easeOfBusinessScore),
                fillOpacity: selectedCountry?.id === country.id ? 0.9 : 0.7,
                weight: selectedCountry?.id === country.id ? 3 : 2,
              }}
              eventHandlers={{
                click: () => onCountrySelect(country),
              }}
            >
              <Popup>
                <div className="min-w-64 p-2">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{country.name}</h3>
                    <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                      Rank #{country.easeOfBusinessRank}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <div>
                        <p className="text-xs text-gray-500">Business Score</p>
                        <p className="text-sm font-medium">{country.easeOfBusinessScore}/100</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-blue-500" />
                      <div>
                        <p className="text-xs text-gray-500">Corp Tax</p>
                        <p className="text-sm font-medium">{country.expansionRequirements.corporateTaxRate}%</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-3">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <div>
                      <p className="text-xs text-gray-500">Setup Time</p>
                      <p className="text-sm font-medium">{country.expansionRequirements.timeToSetup}</p>
                    </div>
                  </div>

                  {country.marketFit && (
                    <div className="border-t pt-2">
                      <p className="text-xs text-gray-500 mb-1">Market Fit Score</p>
                      <div className="flex items-center justify-between">
                        <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-primary-600 h-2 rounded-full" 
                            style={{ width: `${country.marketFit.score * 10}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-primary-600">
                          {country.marketFit.score}/10
                        </span>
                      </div>
                    </div>
                  )}
                  
                  <button 
                    onClick={() => onCountrySelect(country)}
                    className="w-full mt-3 bg-primary-600 text-white text-sm py-2 px-3 rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Explore Expansion Plan
                  </button>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};