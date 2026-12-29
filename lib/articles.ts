export type ArticleSection = {
  heading:string;
  paragraphs:string[];
  points?:string[];
};

export type EditorialArticle = {
  slug:string;
  category:string;
  read:string;
  title:string;
  summary:string;
  intro:string;
  keyQuestions:string[];
  sections:ArticleSection[];
};

export const articles:EditorialArticle[] = [
  {
    slug:"choosing-a-trading-platform",
    category:"BROKERAGE STRATEGY",
    read:"6 MIN READ",
    title:"Choosing a trading platform: questions to settle before the demo",
    summary:"A platform decision is easier to evaluate when product scope, operations, access and integration needs are written down first.",
    intro:"A trading platform can shape the day-to-day experience of clients, administrators and the teams supporting them. A persuasive demonstration is useful, but it cannot replace a clear view of the business requirements. Start with the workflows the platform must support, then compare providers against those needs.",
    keyQuestions:["Which instruments, account types and client journeys must be supported?","What sits around the platform: CRM, liquidity, payments, KYC and reporting?","Who owns hosting, access, support, data and incident escalation?"],
    sections:[
      {heading:"Start with the business model",paragraphs:["Document the products you intend to offer, the markets you expect to serve, the type of clients you plan to onboard and the teams who will operate the service.","This brief helps separate essential platform requirements from features that may look impressive but do not solve a real operating need."]},
      {heading:"Map the surrounding systems",paragraphs:["A platform rarely operates alone. Consider how client records, identity checks, funding journeys, liquidity connectivity, reporting and customer support will exchange information.","For each connection, identify the data owner, the system that is authoritative and the party responsible for maintaining the integration."],points:["CRM and client portal","Liquidity and bridge connectivity","Payments, reconciliation and onboarding","Administration, reporting and support workflows"]},
      {heading:"Compare control and responsibility",paragraphs:["Ask what the provider hosts, configures, maintains and supports. Clarify administrator access, user permissions, backups, recovery arrangements, service hours and escalation routes in the provider's written documentation.","Separate vendor commitments from tasks your own team or another supplier must perform."]},
      {heading:"Test the complete journey",paragraphs:["Use realistic scenarios to review registration, account creation, platform access, funding status, support handovers and exception handling. Record expected outcomes and who signs off each test.","The goal is not simply a successful login. It is a documented view of how the service is expected to operate."]}
    ]
  },
  {
    slug:"brokerage-technology-stack",
    category:"SYSTEM ARCHITECTURE",
    read:"7 MIN READ",
    title:"The brokerage technology stack: make the connections visible",
    summary:"A practical way to map platforms, client journeys, connectivity and operations before separate systems become separate problems.",
    intro:"The phrase 'technology stack' can make a brokerage sound like a list of software products. In practice, the harder work often sits between those products: records move from one system to another, teams depend on provider responses and exceptions need clear ownership.",
    keyQuestions:["Which system owns each important record?","Where do people manually re-enter information or reconcile statuses?","What happens when a provider is unavailable or a workflow is incomplete?"],
    sections:[
      {heading:"Draw the system boundaries",paragraphs:["List the main systems and the business capability each one supports. Include the trading platform, CRM, client area, identity provider, payment providers, liquidity connectivity, reporting and support tools where relevant.","Avoid assuming that two products integrate just because both advertise an API. Confirm the actual connector, supported data and responsibilities."]},
      {heading:"Follow the client and operations journeys",paragraphs:["Map a client from enquiry through application, verification, account setup, funding, platform access and ongoing support. Add the internal tasks that occur at each stage.","For each step, record the system that creates the information, the next party that receives it and the status that confirms the handoff."]},
      {heading:"Design for exceptions",paragraphs:["The happy path is only part of the operating model. Plan what happens when a verification is pending, a payment is delayed, a record does not match or a provider response is unavailable.","Assign an owner, an escalation route and a record of the action taken. This keeps exceptions from disappearing into informal messages."]},
      {heading:"Keep the map current",paragraphs:["Treat the architecture map as a working project document. Update it when a vendor, integration, data field, workflow or responsibility changes.","A useful map makes dependencies visible to business owners, technical teams and external providers without implying that every system is controlled by one supplier."]}
    ]
  },
  {
    slug:"white-label-grey-label-comparison",
    category:"PLATFORM MODELS",
    read:"5 MIN READ",
    title:"White label or grey label: compare control before convenience",
    summary:"Look beyond the launch timeline and examine access, data, brand ownership, provider dependencies and exit arrangements.",
    intro:"White-label and grey-label arrangements can offer different ways to bring a branded brokerage proposition to market. The labels are not a substitute for reviewing the actual contract and service description: providers use different commercial models and define responsibilities differently.",
    keyQuestions:["Who contracts with the end client and controls the client relationship?","Which systems, data, domains and brand assets can the business access?","What happens if the provider relationship changes or ends?"],
    sections:[
      {heading:"Understand what is included",paragraphs:["Create a written inventory of the platform, hosting, CRM, client area, liquidity connections, payment integrations, support and administration included in the proposal.","Mark every item as included, optional, separately contracted or outside the provider's scope."]},
      {heading:"Review access and ownership",paragraphs:["Clarify the administrator roles available to your team, access to client and operational records, ownership of domains and brand assets, and any restrictions on exporting data.","Ask how access is maintained, audited and transferred, and which permissions remain with the provider."]},
      {heading:"Compare the full commercial model",paragraphs:["Review setup costs, recurring charges, transaction-based fees, minimums, add-ons, support charges and any third-party contracts. Confirm how pricing can change and which party invoices the business.","A lower initial cost is not necessarily a lower total cost over the intended operating period."]},
      {heading:"Plan the exit before signing",paragraphs:["Ask for the documented offboarding process, data export format, notice periods, migration assistance and any restrictions that apply after termination.","Have qualified legal and commercial advisers review the contract and applicable obligations before making a commitment."]}
    ]
  },
  {
    slug:"crm-kyc-payment-integration-checklist",
    category:"CLIENT OPERATIONS",
    read:"6 MIN READ",
    title:"CRM, KYC and payments: a practical integration checklist",
    summary:"Define client statuses, provider responsibilities, data handling and reconciliation before connecting onboarding services.",
    intro:"Onboarding is a chain of decisions and handoffs. A form may collect information, a verification provider may return a status, an operations team may review an exception and a payment provider may report a funding event. The CRM needs to make those events understandable to the people responsible for the next step.",
    keyQuestions:["Which statuses and decisions must be visible to the team?","How will exceptions be reviewed and escalated?","How will the business reconcile provider events with its own records?"],
    sections:[
      {heading:"Define the stages and statuses",paragraphs:["Map application started, information received, verification pending, additional information requested, review completed and account activation as distinct business states where they apply.","Agree which system may change each status and what evidence or approval is required before a transition."]},
      {heading:"Set data and access boundaries",paragraphs:["Identify the minimum information each system needs, who may view it and how access is removed when a role changes. Confirm provider security documentation and contractual terms with the appropriate specialists.","Do not send passwords, payment credentials or unnecessary sensitive records through general enquiry channels."]},
      {heading:"Plan payment reconciliation",paragraphs:["Document the provider reference, account reference, transaction status, currency, amount and timestamps needed by the finance and operations teams.","Agree how pending, failed, reversed or unmatched events are reviewed and how adjustments are recorded."]},
      {heading:"Test routine and exception scenarios",paragraphs:["Test complete, incomplete, rejected, delayed and duplicate events. Confirm that staff can identify what happened, what should happen next and who is responsible.","Keep evidence of the tests and obtain sign-off from the business owners and relevant providers before using the workflow with clients."]}
    ]
  },
  {
    slug:"liquidity-bridge-integration-planning",
    category:"EXECUTION CONNECTIVITY",
    read:"7 MIN READ",
    title:"Liquidity and bridge integration: what belongs in the project brief?",
    summary:"Capture coverage, connectivity, symbol mapping, routing expectations and operational ownership before provider comparison.",
    intro:"Liquidity connectivity affects more than a technical connection. It involves commercial arrangements, instrument coverage, platform compatibility, routing configuration, monitoring and the teams responsible for handling incidents. A structured brief helps each provider respond to the same requirements.",
    keyQuestions:["Which instruments and trading conditions must be considered?","How will platform symbols, prices and routing settings be maintained?","Who monitors connectivity and handles exceptions?"],
    sections:[
      {heading:"Document the intended coverage",paragraphs:["List asset classes, instruments, expected operating hours, account groups and any known product constraints. Separate current requirements from possible future scope.","Ask providers to confirm supported coverage and any conditions in writing rather than relying on a broad marketing statement."]},
      {heading:"Map the connection",paragraphs:["Identify the trading platform, bridge or aggregation layer, liquidity counterparties and any monitoring or reporting tools. Record the owner of each connection and configuration item.","Clarify symbol mapping, permissions, routing rules, price presentation and change-control responsibilities."]},
      {heading:"Agree operational oversight",paragraphs:["Set out how the business will monitor connection health, review incidents, escalate provider issues and record configuration changes.","Define who may change settings, who approves changes and how the impact is tested before deployment."]},
      {heading:"Use scenario-based testing",paragraphs:["Prepare test cases for expected market sessions, instrument mapping, account permissions, connection interruptions and recovery. The exact test scope should be agreed with the providers and authorised dealing personnel.","Commercial execution terms, risk settings and regulatory obligations require review by the relevant business and professional owners."]}
    ]
  }
];
