# MVP Specification: Global Scaling AI Agent (GLAI) for Company Expansion

## 1. Overview

### 1.1 Purpose

This MVP (Minimum Viable Product) specification defines the core functionality for "Global Scaling AI Agent" (GLAI), an AI-powered tool designed to enable companies like Digital Land Solutions (DLS) to scale globally from the UK with speed, cost-effectiveness, and minimal manual effort. Based on your description, GLAI will:

- Generate a comprehensive company profile automatically from public sources (e.g., Companies House, website, online records).
- Display a global interactive map ranking countries by ease of access/doing business from a UK perspective.
- Allow users to select a country, view detailed entry requirements, and generate a customized expansion plan.
- Use AI agents to orchestrate a tick-box workflow, automating steps toward an "Active" state (e.g., entity setup ready for recruitment).
- Be generalizable to any company, with DLS as the initial use case.

Yes, your vision makes sense—it's a logical extension of the previous PRD, blending geospatial visualization, automated profiling, and agentic workflows to create a "one-click" expansion engine. This reduces CEO involvement to oversight, automating 70–80% of administrative tasks while flagging human-needed steps (e.g., legal sign-offs). It aligns with low-cost scaling by leveraging open data and AI to avoid expensive consultants.

The MVP focuses on essential features for a UK-based launch, targeting a 3–4 month build timeline with a budget of £50K–100K (using low-code tools and open-source AI). It prioritizes usability for non-technical users like CEOs, with scalability for future enhancements (e.g., integrations with EOR providers like GoGlobal).

### 1.2 Assumptions and Scope

- **In Scope**: Company profiling, global map, country details/plans, agent-driven workflows for 5–10 key countries initially (e.g., top ease-of-business ranked).
- **Out of Scope**: Full legal automation (GLAI provides plans/templates but requires user/expert validation); real-time entity registration (agents simulate/submit docs but don't execute filings); recruitment beyond plan generation.
- **Assumptions**: Users input basic company name; public data is accessible; AI agents handle non-sensitive tasks (e.g., no payment processing in MVP).
- **Success Criteria**: Validate with DLS pilot—achieve "Active" state simulation for one country in <1 week; 80% task automation rate.

### 1.3 Key Insights from Research

To ground the MVP in real data:

- **DLS Profile (Auto-Generated Example)**: Based on public records, DLS (likely "Land Digital Solutions Limited," Company No. 09724384) is a UK private limited company incorporated on August 10, 2015, with registered address at The Dome, Mackie's Corner, Sunderland, SR1 1TX. It develops "The Land App," a mapping/GIS tool for land management, serving sectors like agriculture and environment. No current global operations noted, making it ideal for UK-to-international expansion.

- **Ease of Doing Business**: Rankings draw from 2025 indices (e.g., top: Singapore 88.10/100, Seychelles 86.20, India 85.90; UK baseline for comparison). Factors include starting a business, dealing with permits, getting credit, and trading across borders—tailored for UK companies (e.g., visa ease, tax alignment).

## 2. User Personas and Journeys

### 2.1 Primary Persona

- **CEO/Expansion Lead (e.g., You at DLS)**: Busy executive needing quick, actionable insights. Goals: Assess markets visually, generate plans, delegate automation. Pain Points: Time-consuming research; compliance overload.

### 2.2 User Journey

1. **Input Company**: Enter "Digital Land Solutions" → AI auto-profiles (5–10s).
2. **View Map**: Interactive global map highlights countries by ease score (green/easy to red/challenging).
3. **Select Country**: Click (e.g., Canada) → View details/profile; generate plan.
4. **Build & Execute Plan**: Tick-box workflow appears; instruct agents to process steps → Monitor progress to "Active" (entity ready, recruitment enabled).
5. **Output**: Exportable report; notifications for completions/escalations.

## 3. MVP Features and Requirements

GLAI is a web app (with mobile responsiveness) using a conversational interface for inputs and an interactive dashboard for outputs. Core: AI agents (e.g., via LangChain) for multi-step automation.

### 3.1 Feature 1: Company Profile Generator

- **Description**: AI fetches and synthesizes profile from public sources.
- **Inputs**: Company name (e.g., "Digital Land Solutions").
- **Process**: 
  - Query Companies House for registration, address, directors, financials.
  - Scrape website for services, team, mission (e.g., land mapping tools).
  - Aggregate from search results (e.g., LinkedIn, news) for industry, size, revenue estimates.
- **Outputs**: JSON profile (e.g., {name: "Land Digital Solutions Ltd", regNo: "09724384", address: "...", industry: "Geospatial Tech", globalFit: "High for agrotech markets"}).
- **AI Agent Role**: Research agent chains queries (e.g., web search + summarization).
- **MVP Limits**: UK companies only; handle 1–2 ambiguities (e.g., suggest matches like "Land Digital" vs. "Digital Land").

### 3.2 Feature 2: Global Interactive Map

- **Description**: Visual dashboard showing countries color-coded by ease of access from UK.
- **Data Sources**: Pre-loaded 2025 rankings (e.g., Ease of Doing Business Index). Customize scores: +points for English-speaking, EU/FTA ties; - for high tariffs/visas.
- **UI**: Leaflet.js or Google Maps integration; hover for score breakdown (e.g., Singapore: 88/100, "Easy entity setup: 5 days").
- **Personalization**: Filter by company profile (e.g., for DLS: Prioritize countries with strong ag/land sectors like Australia).
- **MVP Limits**: 200+ countries; static data refresh quarterly.

### 3.3 Feature 3: Country Details and Profile Viewer

- **Description**: On click, display country-specific entry guide tailored to company.
- **Outputs**:
  - **Country Profile**: GDP, regulations, ease score, DLS-fit (e.g., "Canada: Strong land management demand; UK-Canada FTA eases trade").
  - **Requirements List**: Bullet points (e.g., "Entity Type: Subsidiary/Branch", "Visas: Needed for execs?", "Taxes: 25% corp rate", "Timeline: 4–6 weeks").
- **AI Agent Role**: Analysis agent pulls from databases (e.g., World Bank APIs) and customizes based on profile.

### 3.4 Feature 4: Expansion Plan Builder with Tick-Box Workflow

- **Description**: Generates a phased plan; agents automate toward "Active" state.
- **Plan Structure** (Tick-Box Format):

| Phase | Tasks | Status | Agent Actions |
|-------|--------|--------|---------------|
| Research | Assess market fit; Compliance scan | Pending/Complete | Research agent: Fetch data, mark complete. |
| Entity Setup | Choose EOR/Subsidiary; File docs | In Progress | Automation agent: Generate templates, simulate submissions (e.g., via API mocks). |
| HR/Recruitment | Payroll setup; Job postings | Locked (until prior complete) | Hiring agent: Recommend platforms, draft contracts. |
| Activation | Verify entity; Start ops | Active/Inactive | Coordinator agent: Chain all, notify on completion. |

- **Process**: User selects country → AI builds plan (5–10 mins) → "Start Agents" button triggers workflow.
- **Agentic Workflow**: Multi-agent system:
  - **Coordinator**: Oversees sequence, updates ticks.
  - **Sub-Agents**: Handle specifics (e.g., document generator uses templates; escalation for humans).
- **States**: Pending → In Progress → Complete → Active (unlocks recruitment sims).
- **MVP Limits**: 5 phases; mock automations (e.g., no real filings); email notifications.

### 3.5 Non-Functional Requirements

- **Tech Stack**: Frontend: React + Mapbox; Backend: Node.js/Python; AI: OpenAI/Groq for agents (fine-tune on expansion datasets); Database: Firebase for profiles/plans.
- **Performance**: <10s for profiling; real-time map interactions.
- **Security**: User auth (OAuth); anonymize sensitive data; GDPR compliance.
- **Cost-Effectiveness**: Open-source base; cloud hosting (£50/month initial).
- **Usability**: Intuitive dashboard; tooltips for guidance; export PDFs.

## 4. Technical Architecture

### 4.1 System Architecture

```mermaid
graph TB
    A[User Interface - React] --> B[API Gateway]
    B --> C[Company Profiler Service]
    B --> D[Map Service]
    B --> E[Agent Orchestrator]
    B --> F[Country Data Service]
    
    C --> G[Companies House API]
    C --> H[Web Scraping Service]
    D --> I[Mapbox/Google Maps]
    E --> J[LangChain Agents]
    F --> K[World Bank APIs]
    
    L[Firebase Database] --> B
    M[Authentication Service] --> B
```

### 4.2 Data Flow

1. **Company Input** → Profile Generator → Companies House/Web APIs → Structured Profile
2. **Map Interaction** → Country Selection → Data Service → Customized Profile
3. **Plan Generation** → Agent Orchestrator → Multi-Agent Workflow → Status Updates
4. **Task Execution** → Individual Agents → External APIs/Mocks → Progress Tracking

### 4.3 Agent Architecture

```mermaid
graph LR
    A[Coordinator Agent] --> B[Research Agent]
    A --> C[Automation Agent]
    A --> D[Hiring Agent]
    A --> E[Compliance Agent]
    
    B --> F[Market Analysis]
    C --> G[Document Generation]
    D --> H[Recruitment Planning]
    E --> I[Legal Templates]
```

## 5. Implementation Plan

### 5.1 Development Phases

#### Phase 1: Foundation (Weeks 1-4)
- [ ] Set up development environment
- [ ] Implement user authentication
- [ ] Create basic UI framework
- [ ] Integrate Companies House API
- [ ] Build company profile generator

#### Phase 2: Visualization (Weeks 5-8)
- [ ] Implement interactive map
- [ ] Load country ranking data
- [ ] Create country profile viewer
- [ ] Add hover interactions and tooltips
- [ ] Implement filtering and search

#### Phase 3: AI Agents (Weeks 9-12)
- [ ] Set up LangChain framework
- [ ] Implement coordinator agent
- [ ] Build research and analysis agents
- [ ] Create workflow automation
- [ ] Add task status tracking

#### Phase 4: Integration & Testing (Weeks 13-16)
- [ ] End-to-end workflow testing
- [ ] DLS pilot testing
- [ ] Performance optimization
- [ ] Security audit
- [ ] Documentation and deployment

### 5.2 Technical Requirements

#### Frontend Dependencies
```json
{
  "react": "^18.0.0",
  "mapbox-gl": "^2.15.0",
  "axios": "^1.4.0",
  "react-router-dom": "^6.0.0",
  "material-ui": "^5.0.0"
}
```

#### Backend Dependencies
```json
{
  "express": "^4.18.0",
  "langchain": "^0.0.200",
  "openai": "^4.0.0",
  "firebase-admin": "^11.0.0",
  "puppeteer": "^21.0.0"
}
```

### 5.3 Data Sources

#### Primary APIs
- **Companies House API**: Company registration data
- **World Bank APIs**: Economic indicators and business environment
- **Google Maps/Mapbox**: Geospatial visualization
- **OpenAI API**: Language model for agents

#### Secondary Sources
- **Government websites**: Regulatory information
- **Trade databases**: Import/export data
- **News APIs**: Market intelligence
- **LinkedIn API**: Company insights

## 6. Testing Strategy

### 6.1 Unit Testing
- Individual agent functionality
- API integration points
- Data processing functions
- UI component behavior

### 6.2 Integration Testing
- End-to-end user workflows
- Agent coordination scenarios
- External API interactions
- Database operations

### 6.3 User Acceptance Testing
- DLS pilot program
- CEO/executive usability testing
- Performance benchmarking
- Security penetration testing

## 7. Risk Management

### 7.1 Technical Risks
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| API rate limiting | High | Medium | Implement caching and queuing |
| AI model costs | Medium | High | Set usage limits and monitoring |
| Data accuracy | High | Medium | Multi-source validation |
| Performance issues | Medium | Medium | Optimize queries and caching |

### 7.2 Business Risks
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Regulatory compliance | High | Low | Legal review process |
| User adoption | High | Medium | Extensive user testing |
| Competition | Medium | High | Rapid MVP development |
| Funding constraints | High | Low | Phased development approach |

## 8. Success Metrics

### 8.1 MVP Success Criteria
- [ ] Generate accurate DLS company profile in <10 seconds
- [ ] Display functional global map with 200+ countries
- [ ] Complete expansion workflow simulation for 1 country
- [ ] Achieve 80% automation rate for defined tasks
- [ ] User completion rate >90% for core workflow

### 8.2 Performance Benchmarks
- **Response Time**: <3 seconds for all user interactions
- **Accuracy**: >95% for company profile data
- **Availability**: 99.5% uptime during business hours
- **Scalability**: Support 100 concurrent users

### 8.3 User Experience Metrics
- **Task Completion Rate**: >90%
- **User Satisfaction**: >4.5/5
- **Time to Value**: <30 minutes for complete workflow
- **Error Rate**: <5% for automated tasks

## 9. Roadmap and Next Steps

### 9.1 Immediate Next Steps (Week 1-2)
1. **Technical Setup**
   - Initialize project repository
   - Set up development environment
   - Configure CI/CD pipeline
   - Establish testing framework

2. **Design and Prototyping**
   - Create wireframes for key screens
   - Design user interface mockups
   - Validate user flow with stakeholders
   - Finalize technical architecture

### 9.2 Post-MVP Enhancements
- **Real-time integrations**: Live entity registration
- **Advanced analytics**: Market intelligence dashboard
- **Multi-company support**: Portfolio management
- **Mobile app**: Native iOS/Android applications

### 9.3 Scaling Considerations
- **Geographic expansion**: Support for non-UK companies
- **Industry verticals**: Specialized workflows by sector
- **Enterprise features**: Team collaboration and approvals
- **API marketplace**: Third-party integrations

## 10. Conclusion

This MVP specification provides a comprehensive roadmap for building GLAI, focusing on core functionality that delivers immediate value to UK companies seeking international expansion. The combination of automated profiling, visual insights, and AI-driven workflows creates a unique solution that addresses real market needs while remaining technically feasible within the proposed timeline and budget.

The specification is detailed enough to begin immediate development while maintaining flexibility for iteration based on user feedback and technical discoveries during implementation.

---

**Document Version**: 1.0  
**Last Updated**: August 2025  
**Next Review**: September 2025  
**Stakeholder Approval**: Pending