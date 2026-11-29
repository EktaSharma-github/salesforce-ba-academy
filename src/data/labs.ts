import {
  ExamQuestion,
  SfObjectNode,
  SolutionScenario,
  StoryTemplate,
} from '../types';

export const STORY_TEMPLATES: StoryTemplate[] = [
  {
    id: 'tpl-lead-routing',
    title: 'Enterprise Lead Auto-Assignment',
    cloud: 'Sales Cloud',
    persona: 'Inbound Sales Development Rep (SDR)',
    action:
      'have inbound leads with annual revenue over $50M automatically routed to the Enterprise Sales Queue',
    value:
      'high-value prospects are contacted within 15 minutes instead of waiting in a general queue',
    capability: 'Lead Assignment Rules / Record-Triggered Flow',
    criteria: [
      {
        given: 'an inbound Lead is created with Annual Revenue >= $50,000,000',
        when: 'the Lead record is saved',
        then: 'Owner is set to Enterprise Sales Queue and an email alert is sent to the queue members',
      },
      {
        given: 'an inbound Lead has Annual Revenue < $50,000,000',
        when: 'the Lead record is saved',
        then: 'it follows the standard regional round-robin assignment rule',
      },
    ],
  },
  {
    id: 'tpl-opp-contact',
    title: 'Require Primary Contact Before Closed Won',
    cloud: 'Sales Cloud',
    persona: 'Account Executive',
    action:
      'be prompted to add at least one Primary Contact Role before moving an Opportunity to Closed Won',
    value:
      'Finance always has a verified billing contact when generating the customer invoice',
    capability: 'Validation Rule + Roll-Up / Flow Flag',
    criteria: [
      {
        given: 'an Opportunity has 0 Primary Contact Roles',
        when: 'an Account Executive attempts to change Stage to Closed Won',
        then: 'the save is blocked with message: "Please add a Primary Contact Role before closing this deal."',
      },
      {
        given: 'an Opportunity has at least 1 Primary Contact Role',
        when: 'the Stage is updated to Closed Won',
        then: 'the record saves successfully',
      },
    ],
  },
  {
    id: 'tpl-case-escalation',
    title: 'VIP SLA Case Escalation',
    cloud: 'Service Cloud',
    persona: 'Tier 1 Support Agent',
    action:
      'see high-priority cases from VIP Accounts automatically escalate if untouched for 2 hours',
    value:
      'we meet our contractual 4-hour SLA and prevent customer churn',
    capability: 'Escalation Rules / Entitlements',
    criteria: [
      {
        given: 'a Case is created for an Account with Tier = VIP and Priority = High',
        when: 'Status remains "New" for 2 business hours',
        then: 'Case Owner changes to Tier 2 Escalation Queue and Support Manager is notified',
      },
    ],
  },
];

export const SF_OBJECTS: SfObjectNode[] = [
  {
    id: 'lead',
    name: 'Lead',
    apiName: 'Lead',
    cloud: 'Sales',
    description:
      'Represents an unqualified prospect who has shown interest (web form, event, cold outreach) before being vetted into a real sales opportunity.',
    keyFields: ['Company', 'Status', 'LeadSource', 'Rating', 'AnnualRevenue'],
    relationships: [
      {
        target: 'Account / Contact / Opportunity',
        type: 'Conversion',
        note: 'Standard Lead Conversion transforms 1 Lead into Account + Contact (+ optional Opportunity).',
      },
    ],
    baQuestions: [
      'What criteria define a Sales Qualified Lead (SQL)?',
      'Which fields must map from Lead to Account/Contact/Opportunity upon conversion?',
      'Do we need Assignment Rules by territory, industry, or deal size?',
    ],
  },
  {
    id: 'account',
    name: 'Account',
    apiName: 'Account',
    cloud: 'Core',
    description:
      'The central B2B organization (or B2C Person Account) record representing customers, partners, or competitors.',
    keyFields: ['Name', 'Type', 'Industry', 'ParentId', 'OwnerId'],
    relationships: [
      {
        target: 'Contact',
        type: 'Lookup',
        note: 'One Account has many Contacts (cascade-delete behavior in standard UI).',
      },
      {
        target: 'Opportunity',
        type: 'Lookup',
        note: 'Tracks all active, won, and lost revenue deals for this customer.',
      },
      {
        target: 'Case',
        type: 'Lookup',
        note: 'Links all support tickets to the customer organization.',
      },
    ],
    baQuestions: [
      'Do we have parent-child corporate hierarchies (HQ vs. regional subsidiaries)?',
      'Who owns the Account when both Sales and Customer Success work on it?',
      'Which external ERP ID is the system of record for billing?',
    ],
  },
  {
    id: 'contact',
    name: 'Contact',
    apiName: 'Contact',
    cloud: 'Core',
    description:
      'An individual person associated with an Account—decision makers, billing contacts, or support requesters.',
    keyFields: ['FirstName', 'LastName', 'Email', 'Title', 'AccountId'],
    relationships: [
      {
        target: 'Account',
        type: 'Lookup',
        note: 'Every B2B Contact should belong to an Account; Private Contacts without an Account are hidden from other users.',
      },
    ],
    baQuestions: [
      'Can one Contact work with multiple Accounts (Contacts to Multiple Accounts)?',
      'How do we prevent duplicate Contacts by Email?',
    ],
  },
  {
    id: 'opportunity',
    name: 'Opportunity',
    apiName: 'Opportunity',
    cloud: 'Sales',
    description:
      'Tracks a qualified revenue deal through your sales pipeline stages from Discovery to Closed Won / Closed Lost.',
    keyFields: ['StageName', 'Amount', 'CloseDate', 'Probability', 'ForecastCategory'],
    relationships: [
      {
        target: 'Account',
        type: 'Lookup',
        note: 'Required link to the buying organization.',
      },
      {
        target: 'OpportunityLineItem',
        type: 'Master-Detail',
        note: 'Line items roll up into Opportunity Amount automatically when Products are used.',
      },
    ],
    baQuestions: [
      'What are the exact exit criteria for each Sales Stage?',
      'Do reps enter a flat Amount, or do they add Products from a Price Book?',
      'Are there multiple Sales Processes (e.g., New Business vs. Renewal)?',
    ],
  },
  {
    id: 'case',
    name: 'Case',
    apiName: 'Case',
    cloud: 'Service',
    description:
      'Represents a customer question, issue, or service request across Email, Phone, Web, or Chat channels.',
    keyFields: ['CaseNumber', 'Status', 'Priority', 'Origin', 'Reason'],
    relationships: [
      {
        target: 'Account & Contact',
        type: 'Lookup',
        note: 'Ties the support issue to the customer and person who reported it.',
      },
    ],
    baQuestions: [
      'What channels create Cases (Email-to-Case, Web-to-Case, Portal)?',
      'What are the SLA response and resolution targets by customer tier?',
      'When should a Case escalate to Tier 2 or Engineering?',
    ],
  },
];

export const SOLUTION_SCENARIOS: SolutionScenario[] = [
  {
    id: 'sol-1',
    title: 'Real-Time Margin Percentage Display',
    requirement:
      'Sales reps want to see a read-only "Gross Margin %" on every Opportunity calculated automatically from Amount and Cost__c.',
    options: [
      {
        label: 'Formula Field',
        tool: 'Formula (Percent)',
        isBest: true,
        feedback:
          'Spot on! Formula fields compute in real time with zero code or automation overhead, and stay read-only.',
      },
      {
        label: 'Record-Triggered Flow',
        tool: 'After-Save Flow',
        isBest: false,
        feedback:
          'Overkill—you would have to maintain a static field and trigger updates whenever Amount or Cost changes.',
      },
      {
        label: 'Apex Trigger',
        tool: 'Before Update Apex',
        isBest: false,
        feedback:
          'Avoid custom code for simple arithmetic that Salesforce handles natively with a Formula Field.',
      },
    ],
  },
  {
    id: 'sol-2',
    title: 'Multi-Step Discount Approval',
    requirement:
      'When an Opportunity discount exceeds 15%, it must be approved by the Sales Manager. Above 30%, it also requires VP of Finance sign-off.',
    options: [
      {
        label: 'Validation Rule',
        tool: 'Validation Rule',
        isBest: false,
        feedback:
          'Validation Rules only block saves—they cannot route records to managers or track approval history.',
      },
      {
        label: 'Approval Process / Flow Orchestration',
        tool: 'Approval Process',
        isBest: true,
        feedback:
          'Correct! Approval Processes natively handle multi-tier criteria, record locking, email approvals, and audit trails.',
      },
      {
        label: 'Permission Set',
        tool: 'Permission Set',
        isBest: false,
        feedback:
          'Permission Sets control object/field access, not record-level conditional approval routing.',
      },
    ],
  },
  {
    id: 'sol-3',
    title: 'Guided Onboarding Checklist for New Customers',
    requirement:
      'When Customer Success opens an Account, they want a 4-step interactive wizard that collects kickoff date, primary goal, and creates 3 onboarding Tasks.',
    options: [
      {
        label: 'Screen Flow',
        tool: 'Salesforce Screen Flow',
        isBest: true,
        feedback:
          'Exactly right! Screen Flows provide interactive, guided UI steps embedded on Lightning pages and can create related Tasks.',
      },
      {
        label: 'Process Builder',
        tool: 'Process Builder',
        isBest: false,
        feedback:
          'Process Builder is retired and has no interactive UI capability.',
      },
      {
        label: 'Email-to-Case',
        tool: 'Service Cloud Routing',
        isBest: false,
        feedback:
          'Email-to-Case converts incoming emails into support Cases, not an internal guided wizard.',
      },
    ],
  },
  {
    id: 'sol-4',
    title: 'Enforce Closed Lost Reason',
    requirement:
      'Reps are marking Opportunities as "Closed Lost" without selecting a Loss Reason, making executive win/loss reports useless.',
    options: [
      {
        label: 'Page Layout Required',
        tool: 'Page Layout',
        isBest: false,
        feedback:
          'Making a field required on the Page Layout makes it required at ALL stages, even Prospecting!',
      },
      {
        label: 'Validation Rule',
        tool: 'Validation Rule',
        isBest: true,
        feedback:
          'Best choice! A Validation Rule enforces Loss_Reason__c only when ISPICKVAL(StageName, "Closed Lost").',
      },
      {
        label: 'Formula Field',
        tool: 'Formula Field',
        isBest: false,
        feedback:
          'Formula fields display values; they cannot block a user from saving incomplete data.',
      },
    ],
  },
];

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'q1',
    domain: 'Customer Discovery',
    difficulty: 'Scenario',
    question:
      'CloudPeak Corp is migrating from spreadsheets to Sales Cloud. During discovery, three regional directors give conflicting definitions of when a Lead becomes an Opportunity. What should the BA do next?',
    options: [
      'Pick the definition used by the largest region and configure it immediately',
      'Facilitate a cross-regional alignment workshop to agree on standardized qualification criteria',
      'Create three separate Lead objects—one per region',
      'Defer the decision until User Acceptance Testing (UAT)',
    ],
    correctIndex: 1,
    explanation:
      'A core Salesforce BA responsibility is facilitating stakeholder alignment on shared definitions (like SQL exit criteria) before design begins.',
  },
  {
    id: 'q2',
    domain: 'Business Process Mapping',
    difficulty: 'Foundational',
    question:
      'When creating a Universal Process Notation (UPN) diagram for an executive steering committee, how many activity boxes should typically appear on a single diagram view?',
    options: [
      'As many as needed (25–40) so nothing is hidden',
      '5 to 8 boxes, using drill-down sub-diagrams for deeper detail',
      'Exactly 2 boxes: Start and End',
      'Only boxes that represent automated Apex code',
    ],
    correctIndex: 1,
    explanation:
      'UPN limits each diagram level to ~5–8 boxes so stakeholders can grasp the end-to-end flow at a glance and drill down where needed.',
  },
  {
    id: 'q3',
    domain: 'Requirements & User Stories',
    difficulty: 'Intermediate',
    question:
      'Which element is MOST critical in Acceptance Criteria to ensure a User Story passes the "Testable" part of INVEST?',
    options: [
      'The name of the Salesforce developer assigned',
      'Clear Given-When-Then preconditions, triggers, and expected outcomes',
      'A list of all Salesforce Governor Limits',
      'An estimate of how many story points it will take',
    ],
    correctIndex: 1,
    explanation:
      'Given-When-Then Acceptance Criteria provide objective, unambiguous conditions that QA and UAT testers can verify as pass or fail.',
  },
  {
    id: 'q4',
    domain: 'Salesforce Platform & Data Model',
    difficulty: 'Intermediate',
    question:
      'A BA is documenting a requirement where each Project__c record can optionally link to a Campaign, and Projects should remain even if a Campaign is deleted. Which relationship should be recommended?',
    options: [
      'Master-Detail relationship',
      'Lookup relationship',
      'Junction object with two Master-Details',
      'Schema Builder Hierarchy',
    ],
    correctIndex: 1,
    explanation:
      'Lookup relationships allow optional links and independent record deletion/ownership, unlike Master-Detail.',
  },
  {
    id: 'q5',
    domain: 'Collaboration with Stakeholders',
    difficulty: 'Scenario',
    question:
      'Mid-sprint, a Sales Operations Manager asks the Salesforce Admin directly in Slack to add 4 new fields to the Opportunity page layout. What is the BA’s best response?',
    options: [
      'Ignore it since the sprint already started',
      'Capture the request, assess business value and impact, and route it through backlog prioritization with the Product Owner',
      'Ask the Admin to add them in Production immediately',
      'Reject all future requests from Sales Operations',
    ],
    correctIndex: 1,
    explanation:
      'BAs protect sprint focus and data model hygiene by funneling ad-hoc requests through discovery, impact analysis, and backlog prioritization.',
  },
  {
    id: 'q6',
    domain: 'UAT & Release',
    difficulty: 'Scenario',
    question:
      'During UAT, all tests passed when executed by the Salesforce Admin, but on Go-Live day, Sales Reps get "Insufficient Privileges" when clicking a custom Flow button. What UAT best practice was missed?',
    options: [
      'Testing in a Production org instead of a Sandbox',
      'Executing UAT test scripts using the actual target end-user Profiles and Permission Sets',
      'Writing the Flow in Apex instead',
      'Skipping stakeholder sign-off',
    ],
    correctIndex: 1,
    explanation:
      'UAT must be executed as the actual business personas (using their Profiles & Permission Sets) to catch field-level security, object access, and Flow permissions.',
  },
  {
    id: 'q7',
    domain: 'Salesforce Platform & Data Model',
    difficulty: 'Foundational',
    question:
      'Why should a Salesforce BA recommend standard objects (like Account, Contact, Opportunity, Case) before proposing Custom Objects?',
    options: [
      'Custom objects cannot have Page Layouts',
      'Standard objects unlock native Salesforce features (Forecasting, Lead Conversion, Entitlements) and reduce build/maintenance cost',
      'Standard objects do not require any user training',
      'Custom objects cannot be used in Reports',
    ],
    correctIndex: 1,
    explanation:
      'Standard objects come with built-in platform capabilities, AppExchange compatibility, and standard reporting without reinventing the wheel.',
  },
  {
    id: 'q8',
    domain: 'Requirements & User Stories',
    difficulty: 'Scenario',
    question:
      'A stakeholder writes: "As a Sales Manager, I want a Trigger to update Account Tier." Why should the BA rewrite this story?',
    options: [
      'Sales Managers cannot use Triggers',
      'It prescribes a technical implementation ("Trigger") instead of describing the business capability and value ("so that...")',
      'Account Tier is not a standard field',
      'User stories should never mention Sales Managers',
    ],
    correctIndex: 1,
    explanation:
      'User stories should be solution-agnostic and value-driven. The team might solve it cleanly with a Record-Triggered Flow or Formula instead of an Apex Trigger.',
  },
];
