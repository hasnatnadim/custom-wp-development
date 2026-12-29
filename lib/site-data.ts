export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };
export type Step = { title: string; description: string };
export type Offering = {
  slug: string; label: string; eyebrow: string; title: string; summary: string;
  intro: string; image: string; imageAlt: string; benefits: string[];
  deliverables: string[]; steps: Step[];
};
export type PageContent = {
  title: string; eyebrow: string; description: string; intro: string;
  image: string; imageAlt: string; bullets: string[]; steps?: Step[];
  disclaimer?: string; legalSections?: {heading:string;paragraphs:string[];points?:string[]}[]; kind?: "standard" | "news" | "faq" | "contact" | "legal";
};

export const site = {
  name: "Sunny Fintech",
  shortName: "SF",
  tagline: "Technology for the business behind every trade.",
  website: "https://sunny-fintech.vercel.app",
};

export const services: Offering[] = [
  {
    slug: "trading-platform-setup", label: "Trading Platform Setup", eyebrow: "PLATFORM TECHNOLOGY",
    title: "A trading environment built around your operating model.",
    summary: "Platform selection, configuration and technical coordination for new and established brokerages.",
    intro: "A brokerage platform is more than a login screen. It connects trading access, client accounts, pricing, administration and the teams responsible for keeping the service running. We help map requirements, assess platform routes and coordinate a considered implementation.",
    image:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=82",imageAlt:"Real financial analytics workstation showing trading and performance data",
    benefits: ["Compare platform routes against your products, operating model and client experience.", "Plan server, access, security and environment requirements before implementation.", "Coordinate configuration, integrations, testing and a controlled handover."],
    deliverables: ["Platform requirements and vendor-fit checklist", "Environment architecture and implementation scope", "Configuration and integration coordination", "Pre-launch test plan and operational handover"],
    steps: [{title:"Assess",description:"Document instruments, users, regions, workflows and non-negotiable platform requirements."},{title:"Design",description:"Map the platform, infrastructure, access and integration dependencies."},{title:"Implement",description:"Coordinate setup, configuration and test scenarios with relevant providers."},{title:"Handover",description:"Review access, documentation, support ownership and the launch checklist."}]
  },
  {
    slug: "white-label-grey-label", label: "White Label & Grey Label", eyebrow: "BROKERAGE LAUNCH",
    title: "Launch under your brand with a clearly scoped technology route.",
    summary: "Compare white-label and grey-label options without losing sight of ownership, permissions or vendor dependencies.",
    intro: "White-label and grey-label arrangements can reduce the amount of infrastructure a new brokerage needs to build itself. The commercial model, platform permissions, branding scope, client ownership and exit terms vary by provider. We help compare the moving parts before you choose a route.",
    image:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=82",imageAlt:"Business professionals discussing a technology partnership around a conference table",
    benefits: ["Understand what is hosted, licensed, branded and operated by each party.", "Map the client-facing experience, administration access and integration boundaries.", "Review contractual responsibilities and transition considerations before launch."],
    deliverables: ["White-label versus grey-label comparison brief", "Provider and dependency checklist", "Branding and workflow requirements", "Launch-readiness and transition checklist"],
    steps: [{title:"Define the model",description:"Clarify the target market, business structure, brand and required level of control."},{title:"Compare providers",description:"Review platform scope, fees, restrictions, support and third-party dependencies."},{title:"Plan the stack",description:"Coordinate platform, CRM, liquidity, payments, website and onboarding workstreams."},{title:"Validate",description:"Test the client and operations journeys against the agreed scope."}]
  },
  {
    slug: "forex-crm-client-portal", label: "Forex CRM & Client Portal", eyebrow: "CLIENT OPERATIONS",
    title: "Bring client journeys and broker operations into one connected workflow.",
    summary: "CRM, trader room and back-office integration planning for a smoother client lifecycle.",
    intro: "A broker CRM sits between acquisition, onboarding, account servicing and operations. We help define the workflows that matter, assess CRM options and coordinate integrations so teams are not forced to reconcile disconnected tools by hand.",
    image:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=82",imageAlt:"Professional team reviewing client and operations workflows together",
    benefits: ["Plan lead, client, partner and account records around your operating process.", "Connect onboarding, verification, payments and trading-account workflows.", "Define roles, reporting, audit trails and support handoffs."],
    deliverables: ["CRM requirements and workflow map", "Trader-room and back-office feature checklist", "Integration and data-flow map", "User-role and reporting requirements"],
    steps: [{title:"Map the journey",description:"Trace a lead from first contact through verification, funding and ongoing support."},{title:"Select the workflow",description:"Prioritise CRM modules, user roles and operational controls."},{title:"Connect systems",description:"Coordinate integrations with platform, KYC and payment providers."},{title:"Test the lifecycle",description:"Validate records, permissions, exceptions and reporting before handover."}]
  },
  {
    slug: "liquidity-bridge-integration", label: "Liquidity & Bridge Integration", eyebrow: "EXECUTION CONNECTIVITY",
    title: "Make liquidity connectivity an engineered decision, not a guess.",
    summary: "Provider evaluation, bridge architecture and integration coordination for FX and CFD brokerages.",
    intro: "Liquidity arrangements affect pricing, execution, risk visibility and the day-to-day responsibilities of a dealing team. We help document asset coverage, routing needs, bridge compatibility and operational requirements, then coordinate technical discussions with relevant providers.",
    image:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=82",imageAlt:"Enterprise server racks and network infrastructure in a data centre",
    benefits: ["Clarify instruments, market sessions, execution expectations and provider coverage.", "Map bridge connectivity, symbol mapping, markups and routing requirements.", "Plan monitoring, escalation and operational ownership across counterparties."],
    deliverables: ["Liquidity-provider evaluation matrix", "Bridge and platform connectivity map", "Integration and test scenarios", "Operations and escalation checklist"],
    steps: [{title:"Define requirements",description:"Document instruments, expected flow, platform and execution priorities."},{title:"Evaluate routes",description:"Compare provider coverage, commercial terms, connectivity and responsibilities."},{title:"Integrate",description:"Coordinate bridge setup, mappings, routing rules and test environments."},{title:"Monitor",description:"Agree monitoring, incident ownership and periodic review processes."}]
  },
  {
    slug: "broker-websites-mobile-apps", label: "Broker Websites & Mobile Apps", eyebrow: "DIGITAL EXPERIENCE",
    title: "A confident digital front door for your brokerage.",
    summary: "Brand-led websites, conversion journeys and mobile experience planning connected to broker operations.",
    intro: "A brokerage website should explain the business clearly, make disclosures easy to find and guide visitors toward the right next step. We plan responsive digital experiences that connect brand, content, onboarding and the systems behind the client journey.",
    image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=82",imageAlt:"Digital product workspace with laptop and software development tools",
    benefits: ["Build a clear information architecture for products, audiences and disclosures.", "Design responsive journeys from discovery to enquiry and client onboarding.", "Plan CRM, analytics, support and platform integrations with clear ownership."],
    deliverables: ["Website sitemap and user-journey plan", "Responsive design and content direction", "Integration and analytics requirements", "Launch quality-assurance checklist"],
    steps: [{title:"Discover",description:"Understand audiences, markets, brand, products and required disclosures."},{title:"Structure",description:"Create the sitemap, navigation and conversion paths."},{title:"Design and connect",description:"Coordinate visual design, development and system integrations."},{title:"Review",description:"Check accessibility, responsive behaviour, content and launch readiness."}]
  }
];

export const solutions: Offering[] = [
  {
    slug:"turnkey-brokerage-launch",label:"Turnkey Brokerage Launch",eyebrow:"END-TO-END DELIVERY",
    title:"One coordinated roadmap from business concept to a tested launch stack.",
    summary:"Plan platform, CRM, liquidity, payments, web presence and operational handover as connected workstreams.",
    intro:"A turnkey project brings together multiple vendors and decisions. The value is not simply bundling tools; it is making sure the pieces fit the business model, responsibilities are clear and critical journeys are tested before launch.",
    image:"https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=82",imageAlt:"Modern professional office prepared for a coordinated business launch",
    benefits:["One requirements process across technology, operations and digital experience.","Clear sequencing for vendor selection, integration and readiness checks.","A documented scope that separates included work from third-party contracts."],
    deliverables:["Brokerage technology blueprint","Vendor and dependency register","Milestone-based implementation roadmap","Launch checklist and handover pack"],
    steps:[{title:"Discovery",description:"Understand the business model, audience, markets and launch priorities."},{title:"Architecture",description:"Map platforms, CRM, liquidity, payments, websites and operational dependencies."},{title:"Delivery",description:"Coordinate implementation, integration and user acceptance testing."},{title:"Go-live review",description:"Check readiness, support ownership, access and outstanding dependencies."}]
  },
  {
    slug:"brokerage-back-office",label:"Back Office & Operations",eyebrow:"OPERATIONAL CONTROL",
    title:"Give your teams a clearer view of the work behind every client account.",
    summary:"Connect records, workflows, permissions, reporting and service processes across the brokerage.",
    intro:"The back office is where client records, account administration, financial operations and internal controls meet. We help define system boundaries and workflow requirements so teams can work with a consistent view of the business.",
    image:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=82",imageAlt:"Colleagues coordinating operational processes in a professional office",
    benefits:["Define handoffs between sales, onboarding, finance and support teams.","Make permissions, exception handling and operational records explicit.","Reduce manual reconciliation between disconnected systems."],
    deliverables:["Operations workflow map","Back-office module requirements","Roles and permissions matrix","Reporting and exception register"],
    steps:[{title:"Map teams",description:"Identify operational roles, responsibilities and handover points."},{title:"Map data",description:"Document where client, account and transaction information is created and updated."},{title:"Configure",description:"Coordinate workflows, roles, notifications and reporting."},{title:"Validate",description:"Test routine and exception cases with the teams who will use the system."}]
  },
  {
    slug:"payments-kyc-onboarding",label:"Payments, KYC & Onboarding",eyebrow:"CLIENT LIFECYCLE",
    title:"Design onboarding and funding flows that are easier to understand and operate.",
    summary:"Integration planning for identity verification, payment providers and account activation.",
    intro:"Onboarding combines data capture, identity checks, internal review and account activation. Payment flows introduce provider, jurisdiction and reconciliation dependencies. We help map these processes and coordinate integrations with selected vendors.",
    image:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=82",imageAlt:"Secure digital payment and customer transaction workspace",
    benefits:["Map each stage from application to verification and account activation.","Define provider responsibilities, statuses, exceptions and escalation routes.","Plan payment reconciliation and the operational records required by your teams."],
    deliverables:["Onboarding journey and status map","KYC provider integration checklist","Payment and reconciliation workflow","Exception-handling and notification plan"],
    steps:[{title:"Map requirements",description:"Identify target markets, customer types and required review stages."},{title:"Select providers",description:"Assess provider fit, coverage, commercial terms and contractual responsibilities."},{title:"Integrate",description:"Coordinate data exchange, status mapping and secure handoffs."},{title:"Test",description:"Review successful, rejected, pending and exceptional journeys."}]
  },
  {
    slug:"risk-dealing-technology",label:"Risk & Dealing Technology",eyebrow:"RISK VISIBILITY",
    title:"Connect platform data with the workflows your dealing team relies on.",
    summary:"Technology planning for exposure monitoring, alerting, reporting and dealing-desk workflows.",
    intro:"Risk decisions belong to the brokerage and its authorised personnel. Technology can make the underlying information more visible and workflows more consistent. We help define system requirements and integration points for monitoring and reporting tools.",
    image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=82",imageAlt:"Financial dashboard with business analytics and risk indicators",
    benefits:["Define exposure, account and instrument views your team needs.","Plan alerts, permissions, escalation and auditability.","Connect platform and reporting data without obscuring ownership of risk decisions."],
    deliverables:["Risk-data requirements","Monitoring and alert workflow","Integration and reporting map","Access and audit requirements"],
    steps:[{title:"Understand exposure",description:"Document the risk views, instruments and operational context required."},{title:"Define controls",description:"Specify alert thresholds, roles, escalation and record-keeping requirements."},{title:"Connect data",description:"Coordinate platform and reporting integrations with approved vendors."},{title:"Review operations",description:"Test alerts, permissions and incident workflows with authorised staff."}]
  },
  {
    slug:"ib-affiliate-copy-trading",label:"IB, Affiliate & Copy Trading",eyebrow:"PARTNER ECOSYSTEM",
    title:"Build partner and client journeys that remain manageable as you grow.",
    summary:"Requirements and integrations for introducing broker networks, affiliate programmes and copy-trading tools.",
    intro:"Partner programmes involve referral attribution, hierarchy, commission rules, reporting and client communications. Copy-trading functionality adds account permissions and risk considerations. We help define workflows and coordinate technology components with your providers.",
    image:"https://images.unsplash.com/photo-1758518730151-cf64fddb4f0a?auto=format&fit=crop&w=1200&q=82",imageAlt:"Professional team collaborating on partner and business development work",
    benefits:["Map partner levels, referral attribution and reporting requirements.","Document commission calculation and approval workflows for business review.","Plan client consent, permissions and monitoring for copy-trading features."],
    deliverables:["Partner programme workflow map","IB and affiliate reporting requirements","Copy-trading integration checklist","Permissions and client-journey review"],
    steps:[{title:"Design the programme",description:"Set out partner types, attribution rules and commercial approval requirements."},{title:"Select the tools",description:"Compare CRM, affiliate and copy-trading capabilities against the model."},{title:"Integrate",description:"Coordinate account, reporting and platform connections."},{title:"Validate",description:"Test attribution, access, reporting and customer-facing disclosures."}]
  }
];

export const companyFormation: Offering[] = [
  {
    slug:"jurisdiction-structure-planning",label:"Jurisdiction & Structure Planning",eyebrow:"CORPORATE FOUNDATIONS",
    title:"Start with the right questions about where and how the business will operate.",
    summary:"A structured consultation to map markets, ownership, activities and the professional advice your project needs.",
    intro:"Jurisdiction decisions should follow intended activities, target markets, ownership, substance requirements and regulatory perimeter. We help organise the questions and coordinate discussions with qualified legal, tax and regulatory professionals where required.",
    image:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=82",imageAlt:"Business advisers reviewing an international project plan",
    benefits:["Clarify proposed activities, ownership and intended customer markets.","Identify questions for qualified legal, tax and regulatory advisers.","Compare operational implications before committing to a corporate route."],
    deliverables:["Business-activity and ownership brief","Jurisdiction comparison questions","Professional-adviser coordination checklist","Formation workstream roadmap"],
    steps:[{title:"Define the activity",description:"Describe the business model, products, customer locations and operating roles."},{title:"Map constraints",description:"Identify market access, substance, banking and regulatory questions."},{title:"Consult specialists",description:"Coordinate independent professional advice for relevant jurisdictions."},{title:"Document the route",description:"Record decisions, responsibilities and next steps before incorporation."}]
  },
  {
    slug:"company-incorporation",label:"Company Incorporation",eyebrow:"ENTITY SETUP",
    title:"Coordinate the company formation process with a clear record of each requirement.",
    summary:"Formation planning and provider coordination for the entity behind your brokerage or fintech business.",
    intro:"Incorporation is one workstream in a wider business setup. Required documents, directors, shareholders, registered office and ongoing obligations depend on the jurisdiction and entity type. We help organise the process with appointed formation professionals.",
    image:"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=82",imageAlt:"Business paperwork and corporate documentation arranged for review",
    benefits:["Prepare a clear information checklist for formation providers.","Track document requirements, approvals and ownership responsibilities.","Keep formation tasks aligned with banking, platform and operational dependencies."],
    deliverables:["Incorporation information checklist","Document and approval tracker","Provider coordination plan","Post-incorporation next-step register"],
    steps:[{title:"Prepare",description:"Gather business, ownership and director information requested by the provider."},{title:"Coordinate",description:"Work through the formation provider's process and outstanding requirements."},{title:"Review",description:"Check returned corporate documents with appropriate professional advisers."},{title:"Continue",description:"Coordinate banking, licensing and technology workstreams as separate steps."}]
  },
  {
    slug:"licensing-regulatory-support",label:"Licensing & Regulatory Support",eyebrow:"REGULATORY WORKSTREAM",
    title:"Understand the permissions question before designing the operating stack.",
    summary:"Regulatory pathway research coordination and document-readiness support alongside qualified advisers.",
    intro:"Permissions depend on the activities a business performs and markets it serves. Company registration or a technology agreement does not itself authorise regulated services. We help document the business model and coordinate information needed for independent regulatory advice and appointed licensing professionals.",
    image:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=82",imageAlt:"Professionals reviewing business documentation and governance requirements",
    benefits:["Describe intended products, counterparties, customer locations and service roles.","Identify regulatory questions for qualified jurisdiction-specific advice.","Coordinate document collection and project milestones without promising approval."],
    deliverables:["Business activity summary","Regulatory adviser question set","Document readiness checklist","Licensing workstream tracker"],
    steps:[{title:"Describe the model",description:"Document what the entity will do, where clients are located and who performs each activity."},{title:"Identify the perimeter",description:"Refer legal and regulatory questions to appropriately qualified professionals."},{title:"Prepare documents",description:"Coordinate information and records requested by appointed specialists."},{title:"Track the process",description:"Maintain a milestone and dependency record for the application route."}]
  },
  {
    slug:"banking-psp-readiness",label:"Banking & PSP Readiness",eyebrow:"FINANCIAL OPERATIONS",
    title:"Prepare the business information banks and payment providers may ask to review.",
    summary:"Documentation and operational readiness coordination for banking and payment-provider applications.",
    intro:"Bank and PSP onboarding is provider-specific and subject to each institution's risk appetite, jurisdictional rules and due diligence. We help organise corporate, ownership, business-model and operational information so the application process is more structured.",
    image:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=82",imageAlt:"Digital payments and banking workflow in a professional environment",
    benefits:["Organise corporate, ownership and business activity information.","Map payment flows, counterparties and expected transaction patterns.","Track provider requests and outstanding due-diligence items."],
    deliverables:["Banking and PSP information checklist","Payment-flow and counterparty overview","Due-diligence document tracker","Provider question and response log"],
    steps:[{title:"Map flows",description:"Describe who pays whom, for what purpose and through which providers."},{title:"Prepare the pack",description:"Organise company, ownership, source-of-funds and operational information."},{title:"Coordinate review",description:"Track requests from banks and PSPs through the application process."},{title:"Document status",description:"Record approvals, restrictions, open items and ongoing provider obligations."}]
  },
  {
    slug:"corporate-compliance-documents",label:"Corporate & Compliance Documents",eyebrow:"GOVERNANCE RECORDS",
    title:"Keep the documents, responsibilities and operating procedures organised.",
    summary:"Document coordination for corporate records, policies and recurring governance requirements.",
    intro:"Corporate and compliance documentation changes with the entity, jurisdiction and regulated activity. We help create an organised document register and coordinate preparation with appropriate legal, compliance and company-secretarial professionals.",
    image:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=82",imageAlt:"Corporate compliance documents under professional review",
    benefits:["Build an inventory of corporate and operational documents.","Track owners, review dates, approvals and outstanding information.","Coordinate specialist review rather than treating templates as legal advice."],
    deliverables:["Corporate document register","Policy and procedure inventory","Responsibility and review matrix","Renewal and filing calendar"],
    steps:[{title:"Inventory",description:"List corporate, operational and compliance documents relevant to the entity."},{title:"Assign owners",description:"Identify who prepares, reviews, approves and maintains each item."},{title:"Coordinate review",description:"Route legal, regulatory and tax materials to qualified professionals."},{title:"Maintain",description:"Track versions, review dates and recurring filing obligations."}]
  }
];

export const navigation: NavItem[] = [
  {label:"Home",href:"/"},
  {label:"About",href:"/about",children:[{label:"About Us",href:"/about/about-us"},{label:"Why Choose Us",href:"/about/why-choose-us"}]},
  {label:"Services",href:"/services",children:services.map(x=>({label:x.label,href:"/services/"+x.slug}))},
  {label:"Solutions",href:"/solutions",children:solutions.map(x=>({label:x.label,href:"/solutions/"+x.slug}))},
  {label:"Company Formation",href:"/company-formation",children:companyFormation.map(x=>({label:x.label,href:"/company-formation/"+x.slug}))},
  {label:"News & Updates",href:"/news-updates"},{label:"FAQs",href:"/faqs"},{label:"Contact Us",href:"/contact-us"}
];

export const faqs = [
  {question:"Are you a forex broker or a liquidity provider?",answer:"This website presents technology and consultancy services for brokerage businesses. It is not an offer to open a trading account, execute trades or provide investment advice. Any separate regulated activity must be identified and authorised by the relevant entity and regulator."},
  {question:"Can you help us launch a new forex brokerage?",answer:"We can help map technology and project workstreams, compare implementation routes and coordinate selected providers. The exact scope depends on your business model, jurisdictions, vendor agreements and regulatory requirements."},
  {question:"Do we need to use every service?",answer:"No. A project can focus on one component, such as CRM requirements or platform integration, or combine several workstreams. We begin by understanding what you already have and what is missing."},
  {question:"What is the difference between a white label and a grey label?",answer:"The terms are used differently by vendors. In general, both involve using a provider's existing technology under a defined commercial arrangement. Branding rights, control, platform access, fees, client ownership, permissions and exit terms must be checked in the specific contract."},
  {question:"Can you integrate our existing CRM, payment or liquidity provider?",answer:"Integration may be possible where the relevant providers expose supported interfaces and authorise the connection. We first review documentation, access requirements, data flows, responsibilities and test environments."},
  {question:"Do you guarantee a banking account or a regulatory licence?",answer:"No. Banks, payment providers and regulators make independent decisions under their own requirements. We can help organise information and coordinate relevant workstreams, but cannot guarantee acceptance, approval or a particular outcome."},
  {question:"Do you provide legal, tax or investment advice?",answer:"No. Jurisdiction, licensing, tax, client-money and investment questions require advice from appropriately qualified professionals. We can coordinate the technology project and organise questions for those advisers."},
  {question:"How does a consultation begin?",answer:"Start with a short outline of your business, current setup, target markets and the decision you need to make. We can use that brief to identify the relevant workstreams and information needed for a scoped discussion."}
];

export const insights = [
  {slug:"choosing-a-trading-platform",category:"BROKERAGE STRATEGY",title:"Choosing a trading platform: questions to settle before the demo",summary:"A platform decision is easier to evaluate when product scope, operations, access and integration needs are written down first.",href:"/news-updates/choosing-a-trading-platform",read:"6 MIN READ"},
  {slug:"brokerage-technology-stack",category:"SYSTEM ARCHITECTURE",title:"The brokerage technology stack: make the connections visible",summary:"A practical way to map platforms, client journeys, connectivity and operations before separate systems become separate problems.",href:"/news-updates/brokerage-technology-stack",read:"7 MIN READ"},
  {slug:"white-label-grey-label-comparison",category:"PLATFORM MODELS",title:"White label or grey label: compare control before convenience",summary:"Look beyond the launch timeline and examine access, data, brand ownership, provider dependencies and exit arrangements.",href:"/news-updates/white-label-grey-label-comparison",read:"5 MIN READ"},
  {slug:"crm-kyc-payment-integration-checklist",category:"CLIENT OPERATIONS",title:"CRM, KYC and payments: a practical integration checklist",summary:"Define client statuses, provider responsibilities, data handling and reconciliation before connecting onboarding services.",href:"/news-updates/crm-kyc-payment-integration-checklist",read:"6 MIN READ"},
  {slug:"liquidity-bridge-integration-planning",category:"EXECUTION CONNECTIVITY",title:"Liquidity and bridge integration: what belongs in the project brief?",summary:"Capture coverage, connectivity, symbol mapping, routing expectations and operational ownership before provider comparison.",href:"/news-updates/liquidity-bridge-integration-planning",read:"7 MIN READ"}
];

const categoryPages: Record<string,PageContent> = {
  services:{title:"Technology services for the business behind every trade.",eyebrow:"OUR SERVICES",description:"Focused technology and implementation support for forex and CFD brokerage businesses.",intro:"Select the workstream that matches your current priority. We can help scope a single integration or coordinate a broader technology programme.",image:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=82",imageAlt:"Professional financial analytics workstation",bullets:services.map(x=>x.summary)},
  solutions:{title:"Connected solutions for each stage of your brokerage.",eyebrow:"OUR SOLUTIONS",description:"Bring the systems, providers and operational workflows together around your business model.",intro:"A solution should fit the way your brokerage plans to operate. Explore the workstreams below and start with the area that needs the most clarity.",image:"https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=82",imageAlt:"Modern professional office environment",bullets:solutions.map(x=>x.summary)},
  "company-formation":{title:"Build the corporate foundations with the right specialists around you.",eyebrow:"COMPANY FORMATION",description:"Formation and regulatory workstream coordination for brokerage and fintech projects.",intro:"Entity setup is connected to intended activities, target markets, ownership, banking and regulatory permissions. We help organise the project and coordinate specialist input rather than promising a shortcut or guaranteed approval.",image:"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=82",imageAlt:"Corporate paperwork prepared for professional review",bullets:companyFormation.map(x=>x.summary),disclaimer:"Company formation and licensing are jurisdiction-specific professional matters. Legal, tax and regulatory advice and application work must be provided or reviewed by appropriately qualified professionals. No incorporation, bank account or licence outcome is guaranteed."}
};

const staticPages: Record<string,PageContent> = {
  about:{title:"A technology partner for ambitious brokerage businesses.",eyebrow:"ABOUT SUNNY FINTECH",description:"Clear thinking, practical technology planning and coordinated delivery for the systems behind a brokerage.",intro:"Sunny Fintech is positioned around a simple idea: brokerage technology works best when the platform, client journey, connectivity and operating model are considered together. We help business owners and established teams turn complex technology decisions into a structured plan.",image:"https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=82",imageAlt:"Modern professional office environment",bullets:["Start with your business model and operating requirements, not a generic product bundle.","Make provider responsibilities, integrations and dependencies visible before implementation.","Keep project scope, delivery milestones and handover expectations clear."]},
  "about/about-us":{title:"Technology that supports the whole brokerage journey.",eyebrow:"ABOUT US",description:"We help brokerage founders and operators make better technology decisions with practical planning and coordinated delivery.",intro:"Launching or modernising a brokerage involves connected decisions: trading platform, infrastructure, CRM, liquidity, payments, digital experience and the people who operate them. Our approach is to make those decisions easier to understand, scope and coordinate.",image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=82",imageAlt:"Professional digital product and software workspace",bullets:["Technology-first perspective across platforms, integrations and operations.","Vendor-neutral requirements work before a provider or product is selected.","A project approach that makes responsibilities and dependencies explicit.","Documentation and handover designed to help your internal team take ownership."]},
  "about/why-choose-us":{title:"A more considered way to build brokerage technology.",eyebrow:"WHY CHOOSE US",description:"Make critical technology decisions with a clearer view of fit, dependencies and delivery.",intro:"The right technology partner should help you ask better questions, understand trade-offs and keep the implementation grounded in your actual business requirements.",image:"https://images.unsplash.com/photo-1758518730151-cf64fddb4f0a?auto=format&fit=crop&w=1200&q=82",imageAlt:"Professional team collaborating on a business project",bullets:["Requirements before recommendations: define what the business needs before choosing tools.","Connected thinking: consider platform, CRM, liquidity, payments and operations together.","Transparent scope: document what is included, what is external and who owns each dependency.","Practical delivery: coordinate testing, documentation and a usable handover.","Independent specialist input: bring in qualified legal, tax, compliance and vendor professionals when required."]},
  "news-updates":{title:"Ideas and updates for better brokerage decisions.",eyebrow:"NEWS & UPDATES",description:"Practical reading on brokerage technology, platform choices and connected operations.",intro:"Explore concise guides that help founders and operations teams frame the right questions before committing to a platform, provider or implementation route.",image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=82",imageAlt:"Financial and business analytics on a monitor",bullets:[],kind:"news"},
  "privacy-policy":{title:"Privacy notice",eyebrow:"YOUR INFORMATION",description:"How Sunny Fintech handles project enquiries submitted through this website.",intro:"This is a provisional privacy notice for the Sunny Fintech website. It describes the current contact-form design and must be reviewed, completed and approved by the business owner and qualified privacy counsel before production use.",image:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=82",imageAlt:"Business consultation in a modern office",bullets:[],kind:"legal",disclaimer:"DRAFT FOR OWNER AND LEGAL REVIEW — Replace all bracketed details and confirm the hosting, email provider, retention, access and privacy-rights processes before publishing.",legalSections:[
   {heading:"1. Who is responsible for your information?",paragraphs:["The website is presented under the name Sunny Fintech. The legal entity responsible for personal information must be confirmed before publication: [insert full legal entity name, registered address and country].","For privacy questions or requests, contact [insert monitored privacy email address]. Do not use this website form to submit identity documents, account credentials or confidential client information."]},
   {heading:"2. What information does the enquiry form collect?",paragraphs:["When you submit the Contact Us form, the website asks for your name, business email address, an optional company name, a project-focus category and the project message you choose to provide. The form also records that you agreed to the stated enquiry purpose.","The form includes a hidden anti-spam field. It is intended to identify automated submissions and is not a requested profile field. Please provide only the information needed for a project response."]},
   {heading:"3. Why is the information used?",paragraphs:["The form information is used to review, understand and respond to your project enquiry, and to follow up on the consultation you requested. The current form is not intended to collect payments, open trading accounts, perform identity verification or receive passwords.","The business must confirm and document the applicable lawful basis for processing and any additional purposes before launch."]},
   {heading:"4. How is an enquiry transmitted?",paragraphs:["The website sends the form submission to a server-side endpoint. When the email service is configured, the endpoint transmits the enquiry to the Sunny Fintech recipient mailbox identified by the site owner, using Resend as the email delivery provider. The visitor's email address is included as the reply-to address.","The current website code does not write form submissions to a project database or CRM. The recipient mailbox and the email and hosting providers may retain technical or message records under their own settings and policies. The business must confirm the provider agreements and any international data-transfer arrangements before launch."]},
   {heading:"5. Retention and deletion",paragraphs:["A retention period has not yet been set by the business. Before publication, define how long enquiry emails and related records are kept, who can access them, how deletion requests are handled and how backups are treated: [insert approved retention schedule and deletion process].","Do not assume that deleting a message from an inbox immediately removes copies from backups or service-provider systems."]},
   {heading:"6. Security and sensitive information",paragraphs:["Reasonable technical safeguards are used in the website form, including server-side validation and anti-spam checks. No website can guarantee that internet transmission or email is completely secure.","Do not submit passwords, authentication codes, payment details, identity documents, trading credentials or confidential client records. Use an approved secure channel only when the business has provided one."]},
   {heading:"7. Your privacy choices and rights",paragraphs:["Depending on the laws that apply to you and the responsible entity, you may have rights to request access, correction, deletion, restriction or objection, and to raise a complaint with a relevant authority.","Send a request to [insert privacy contact email]. The business must confirm its identity-check process, response timelines and any applicable jurisdiction-specific rights before this notice is published."]},
   {heading:"8. Cookies, analytics and external services",paragraphs:["The current application source does not intentionally add an analytics platform or advertising pixel. Hosting infrastructure, embedded external resources or later additions may use technical cookies or process connection data. This statement must be rechecked whenever analytics, consent tools or additional integrations are introduced.","The site uses externally hosted Unsplash images for selected visual panels. Opening external websites is subject to the privacy terms of those providers."]},
   {heading:"9. Changes to this notice",paragraphs:["This draft may be updated as the website, services, providers or applicable requirements change. Insert the date of the approved version and the process for notifying visitors: [insert effective date and update procedure]."]}
  ]},
  "terms-of-use":{title:"Website terms of use",eyebrow:"IMPORTANT INFORMATION",description:"The terms that govern access to the Sunny Fintech website and its general technology-planning content.",intro:"These provisional website terms explain the intended scope of this public information site. They are a drafting foundation, not a substitute for terms prepared for the actual legal entity and reviewed by qualified counsel.",image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=82",imageAlt:"Financial and business analytics on a monitor",bullets:[],kind:"legal",disclaimer:"DRAFT FOR OWNER AND LEGAL REVIEW — Confirm the contracting entity, governing law, dispute forum, intellectual-property ownership and liability wording before publication.",legalSections:[
   {heading:"1. About this website",paragraphs:["This website is presented as Sunny Fintech and describes forex and CFD brokerage technology planning, implementation coordination and related consultancy workstreams. Insert the operator's full registered name, address and contact details before launch: [insert legal entity details].","The website is an information and enquiry channel. It is not a client portal, trading platform, brokerage account, payment service or execution venue."]},
   {heading:"2. No investment or trading advice",paragraphs:["Website content is general information about technology and project planning. It is not financial, investment, trading, legal, tax, accounting, compliance or regulatory advice, and it is not a recommendation to buy, sell or hold any financial instrument.","Sunny Fintech does not offer investment products or execute trades through this website. Anyone considering leveraged foreign-exchange or CFD activity should understand that such products can involve substantial risk and should obtain advice from appropriately authorised professionals in the relevant jurisdiction."]},
   {heading:"3. No promise of third-party outcomes",paragraphs:["References to company formation, licensing, banking, payment services, liquidity providers, trading platforms or other third parties describe potential project workstreams only. They do not guarantee an incorporation, licence, account, approval, provider relationship, execution result or commercial outcome.","Third-party products and services are governed by their own contracts, availability, eligibility criteria and terms. A visitor should verify details directly with the relevant provider and qualified professional."]},
   {heading:"4. Accuracy and reliance",paragraphs:["Content is provided for general information and may be incomplete, illustrative or subject to change. Requirements, provider features, fees and regulatory conditions can vary by business model, provider and jurisdiction.","Before acting, confirm the facts, technical scope and legal requirements that apply to your own situation. Do not rely on a general web page as a substitute for written project scope, provider documentation or professional advice."]},
   {heading:"5. Enquiries and project engagements",paragraphs:["Submitting a contact form does not create a consultancy engagement, agency, partnership, fiduciary relationship or obligation to accept a project. Any work will require separately agreed scope, fees, responsibilities, timelines and contractual terms.","Do not send passwords, access tokens, payment-card data, identity documents or confidential client records through the public enquiry form."]},
   {heading:"6. Intellectual property and permitted use",paragraphs:["Unless a page states otherwise, website text, visual identity, layout and original materials are presented for the operator's use. You may view and share links to public pages for lawful informational purposes; you may not misrepresent ownership, republish substantial content as your own or interfere with the website.","Third-party names, marks, photographs and product references remain subject to their respective owners' rights and licence terms."]},
   {heading:"7. External websites and availability",paragraphs:["Links to external websites are provided for convenience and do not imply endorsement or control. Sunny Fintech is not responsible for the availability, content, security or privacy practices of an external website.","The website may be changed, suspended or withdrawn. No uninterrupted or error-free availability is promised."]},
   {heading:"8. Liability and governing terms",paragraphs:["Any limitation of liability, indemnity, governing-law or dispute-resolution clause must be drafted for the actual operator and applicable jurisdiction. Do not publish a generic limitation clause without legal review.","Insert the approved governing law, venue and dispute process here: [insert counsel-approved jurisdiction and terms]."]},
   {heading:"9. Contact and updates",paragraphs:["For questions about these terms, contact [insert official business email]. Insert the effective date after owner and legal approval: [insert effective date]."]}
  ]},
  faqs:{title:"Straight answers to common brokerage technology questions.",eyebrow:"FREQUENTLY ASKED QUESTIONS",description:"Understand the scope of technology support, common platform models and responsibilities that remain with your business.",intro:"Every brokerage is different. These answers offer a starting point; project-specific requirements should be confirmed during a consultation and in relevant provider agreements.",image:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=82",imageAlt:"Professional office team reviewing operational workflows",bullets:[],kind:"faq"},
  "contact-us":{title:"Let's map your next technology decision.",eyebrow:"CONTACT & CONSULTATION",description:"Tell us what you are building, what is already in place and where you need specialist technology support.",intro:"A useful first conversation starts with context. Share your business model, target markets, current providers and the main decision you need to make. The form sends your enquiry to the recipient address configured by the site owner.",image:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=82",imageAlt:"Business consultation in a modern office",bullets:["Launching a new brokerage or evaluating a white-label route","Reviewing an existing platform, CRM or liquidity setup","Planning company formation and related professional workstreams"],kind:"contact"}
};

export function getOfferingPage(path:string):Offering|undefined {
  const match=path.match(/^(services|solutions|company-formation)\/(.+)$/);
  if(!match)return undefined;
  const list=match[1]==="services"?services:match[1]==="solutions"?solutions:companyFormation;
  return list.find(x=>x.slug===match[2]);
}
export function getPageContent(path:string):PageContent|undefined {
  const item=getOfferingPage(path);
  if(item)return {title:item.title,eyebrow:item.eyebrow,description:item.summary,intro:item.intro,image:item.image,imageAlt:item.imageAlt,bullets:item.benefits,steps:item.steps,disclaimer:path.startsWith("company-formation/")?"Company formation and regulatory matters are jurisdiction-specific. We coordinate project information and specialist input; qualified professionals must provide legal, tax and regulatory advice. Outcomes are not guaranteed.":undefined};
  return categoryPages[path]??staticPages[path];
}
export function getAllPageSlugs():string[][] {
  const routes=["about","about/about-us","about/why-choose-us","services","solutions","company-formation","news-updates","faqs","contact-us","privacy-policy","terms-of-use",...services.map(x=>"services/"+x.slug),...solutions.map(x=>"solutions/"+x.slug),...companyFormation.map(x=>"company-formation/"+x.slug)];
  return routes.map(x=>x.split("/"));
}
