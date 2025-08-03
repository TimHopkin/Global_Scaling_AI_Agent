import React from 'react';
import { X, Bot, Search, BarChart3, FileText, Users, Globe, Lightbulb } from 'lucide-react';

interface AgentsExplainedProps {
  onClose: () => void;
}

export const AgentsExplained: React.FC<AgentsExplainedProps> = ({ onClose }) => {
  const agents = [
    {
      name: "Market Research Agent",
      icon: Search,
      description: "Analyzes target markets and identifies opportunities",
      explanation: "This AI agent scours the internet for market data, competitor analysis, and industry trends. It compiles comprehensive reports on market size, growth potential, and key players in your target country.",
      capabilities: [
        "Market size analysis",
        "Competitor identification",
        "Industry trend analysis",
        "Customer behavior insights"
      ]
    },
    {
      name: "Legal Compliance Agent",
      icon: FileText,
      description: "Ensures legal requirements and regulations are met",
      explanation: "This agent researches local laws, regulations, and compliance requirements for your business type. It creates checklists and guides to help you navigate legal requirements in new markets.",
      capabilities: [
        "Business registration requirements",
        "Tax obligations research",
        "Employment law guidelines",
        "Industry-specific regulations"
      ]
    },
    {
      name: "Financial Analysis Agent",
      icon: BarChart3,
      description: "Calculates costs, projections, and financial planning",
      explanation: "This AI analyzes the financial aspects of expansion including setup costs, operational expenses, revenue projections, and ROI calculations. It helps you understand the financial commitment required.",
      capabilities: [
        "Setup cost estimation",
        "Revenue projections",
        "ROI calculations",
        "Currency exchange analysis"
      ]
    },
    {
      name: "Cultural Insights Agent",
      icon: Users,
      description: "Provides cultural and social insights for market entry",
      explanation: "This agent researches cultural norms, business practices, and social customs in your target market. It helps you understand how to adapt your business approach for local success.",
      capabilities: [
        "Business etiquette guidance",
        "Cultural norm analysis",
        "Communication preferences",
        "Local business practices"
      ]
    },
    {
      name: "Digital Marketing Agent",
      icon: Globe,
      description: "Develops market-specific marketing strategies",
      explanation: "This AI agent creates tailored marketing strategies for your target market, including digital channels, content strategies, and local marketing best practices.",
      capabilities: [
        "Channel strategy development",
        "Content localization",
        "Social media recommendations",
        "Local advertising insights"
      ]
    },
    {
      name: "Strategy Synthesis Agent",
      icon: Lightbulb,
      description: "Combines all insights into actionable expansion plans",
      explanation: "This master agent takes all the research from other agents and creates a comprehensive, step-by-step expansion strategy with clear priorities and timelines.",
      capabilities: [
        "Strategic planning",
        "Priority setting",
        "Timeline creation",
        "Risk assessment"
      ]
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[1000]">
      <div className="bg-white rounded-xl shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">AI Agents Explained</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Introduction */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Bot className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-semibold text-gray-900">How GLAI's AI Agents Work</h3>
            </div>
            <p className="text-gray-600">
              GLAI uses specialized AI agents that work together to analyze different aspects of global expansion. 
              Each agent is an expert in its field, gathering and analyzing information to provide you with 
              comprehensive insights for your international business growth.
            </p>
          </div>

          {/* Agents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {agents.map((agent, index) => {
              const IconComponent = agent.icon;
              return (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">{agent.name}</h4>
                      <p className="text-sm text-gray-600">{agent.description}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {agent.explanation}
                  </p>
                  
                  <div>
                    <h5 className="text-sm font-medium text-gray-900 mb-2">Key Capabilities:</h5>
                    <ul className="space-y-1">
                      {agent.capabilities.map((capability, capIndex) => (
                        <li key={capIndex} className="flex items-center text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2 flex-shrink-0"></div>
                          {capability}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* How They Work Together */}
          <div className="mt-8 bg-primary-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">How They Work Together</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">1</div>
                <p><strong>Parallel Research:</strong> All agents start working simultaneously, each focusing on their specialized area.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">2</div>
                <p><strong>Data Sharing:</strong> Agents share relevant findings with each other to provide context and avoid duplication.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">3</div>
                <p><strong>Synthesis:</strong> The Strategy Synthesis Agent combines all insights into a comprehensive expansion plan.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">4</div>
                <p><strong>Delivery:</strong> You receive a detailed, actionable plan with clear next steps and priorities.</p>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Why Use AI Agents?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Speed & Efficiency</h4>
                <p className="text-sm text-gray-600">Complete market research in hours, not weeks</p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <Search className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Comprehensive Analysis</h4>
                <p className="text-sm text-gray-600">Every aspect of expansion covered systematically</p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Expert Knowledge</h4>
                <p className="text-sm text-gray-600">Access to specialized expertise in every domain</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};