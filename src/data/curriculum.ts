import { LearningModule } from '../types';

export const CURRICULUM_MODULES: LearningModule[] = [
  {
    id: 'mod-1-discovery',
    number: 1,
    title: 'Customer Discovery & Stakeholder Alignment',
    domain: 'Customer Discovery',
    duration: '20 min',
    xp: 150,
    description:
      'Learn how Salesforce BAs uncover true business pain, separate wants from needs, and align executive sponsors with end users before touching Setup.',
    objectives: [
      'Conduct structured Current-State vs. Future-State discovery interviews',
      'Map stakeholders using Influence/Interest and RACI matrices',
      'Apply the 5 Whys to move from feature requests to business outcomes',
    ],
    sections: [
      {
        id: 'sec-1-1',
        title: 'From Feature Requests to Business Outcomes',
        summary:
          'Stakeholders often start with a solution ("We need a custom button on Opportunity"). A Salesforce BA pauses to uncover the underlying friction, metric, and compliance constraint.',
        keyPoints: [
          'Ask "What happens if we do nothing?" to quantify business impact.',
          'Document Current State (As-Is) pain points before designing Future State (To-Be).',
          'Distinguish between Business Requirements (why), User Requirements (who & what), and Functional Requirements (system behavior).',
        ],
        baPitfall:
          'Jumping straight into Salesforce Setup during a discovery call. Building a field before validating whether the process itself is broken creates technical debt.',
        sfTip:
          'Before proposing custom objects, review the org’s existing AppExchange packages, Reports, and Lightning Pages to see how teams actually work today.',
        check: {
          question:
            'A Sales VP says: "Build me a custom object to track competitor quotes." What should the Salesforce BA do first?',
          options: [
            'Create the Competitor_Quote__c custom object in a sandbox',
            'Ask discovery questions to understand what decisions they want to make with competitor data',
            'Suggest purchasing an AppExchange CPQ tool immediately',
            'Add a multi-select picklist on the Opportunity object',
          ],
          correctIndex: 1,
          explanation:
            'Always uncover the business outcome first. Standard Competitors or Opportunity fields/Reports might already solve the need without a custom object.',
        },
      },
      {
        id: 'sec-1-2',
        title: 'Stakeholder Mapping & RACI Governance',
        summary:
          'Salesforce implementations touch Sales, Service, Marketing, Finance, and IT. Identifying who has decision authority vs. day-to-day operational context prevents late-stage scope surprises.',
        keyPoints: [
          'Executive Sponsor: owns budget, vision, and escalation resolution.',
          'Subject Matter Experts (SMEs): daily Salesforce users who validate edge cases.',
          'Salesforce Admin / Architect: evaluates platform limits, security, and declarative vs. programmatic trade-offs.',
        ],
        baPitfall:
          'Only interviewing managers and skipping front-line reps or service agents—leading to low user adoption after go-live.',
        sfTip:
          'Use a RACI matrix (Responsible, Accountable, Consulted, Informed) for key milestones like Requirement Sign-off, UAT Approval, and Go-Live.',
        check: {
          question:
            'During a Service Cloud rollout, who should be marked "Accountable" for approving the final case routing rules?',
          options: [
            'The Salesforce Developer writing the Flow',
            'The Customer Support Director / Business Owner',
            'The external QA tester',
            'A junior support agent',
          ],
          correctIndex: 1,
          explanation:
            'The Business Owner / Support Director is Accountable for business rules and outcomes; BAs and Admins are Responsible for eliciting and configuring them.',
        },
      },
    ],
  },
  {
    id: 'mod-2-data-model',
    number: 2,
    title: 'Salesforce Platform & Data Model for BAs',
    domain: 'Salesforce Platform & Data Model',
    duration: '25 min',
    xp: 200,
    description:
      'Master standard Sales & Service Cloud objects, Lookup vs. Master-Detail relationships, and security concepts so you can translate business entities into clean Salesforce architecture.',
    objectives: [
      'Trace the standard Lead-to-Cash and Case-to-Resolution data flows',
      'Choose between Standard Objects, Custom Objects, Lookup, and Master-Detail',
      'Understand Profiles, Permission Sets, and Organization-Wide Defaults (OWD)',
    ],
    sections: [
      {
        id: 'sec-2-1',
        title: 'Standard Objects & Lead-to-Cash Flow',
        summary:
          'Salesforce comes with battle-tested standard objects. A strong BA leverages standard objects first because they unlock native features like Lead Conversion, Forecasting, and Case Assignment Rules.',
        keyPoints: [
          'Lead → converts into Account (company), Contact (person), and optionally Opportunity (deal).',
          'Opportunity → links to Products (OpportunityLineItem) and Quotes.',
          'Case → links to Account & Contact for customer support tracking, SLAs, and Entitlements.',
        ],
        baPitfall:
          'Rebuilding Leads or Cases as Custom Objects because "our terminology is different." You can rename standard object tabs and labels without losing native automation.',
        sfTip:
          'Use Schema Builder in Discovery workshops to visually walk stakeholders through how Accounts, Contacts, and Opportunities connect.',
        check: {
          question:
            'When a qualified B2B Lead is converted in Salesforce, which three records are typically created or linked?',
          options: [
            'Case, Asset, and Contract',
            'Account, Contact, and optionally Opportunity',
            'Campaign, Quote, and Order',
            'User, Profile, and Permission Set',
          ],
          correctIndex: 1,
          explanation:
            'Standard Lead Conversion creates/matches an Account and Contact, and optionally creates an Opportunity if there is an active sales deal.',
        },
      },
      {
        id: 'sec-2-2',
        title: 'Lookup vs. Master-Detail & Security Basics',
        summary:
          'Relationship type dictates sharing, deletion behavior, and Roll-Up Summary capability. BAs must ask the right ownership and lifecycle questions.',
        keyPoints: [
          'Master-Detail: Child inherits security from Parent, deleting Parent deletes Children, supports Roll-Up Summary fields.',
          'Lookup: Loose coupling, independent security/ownership, optional relationship.',
          'Permission Sets extend access cleanly; Profiles should remain minimal.',
        ],
        baPitfall:
          'Specifying a Master-Detail relationship when child records sometimes exist without a parent or need different sharing rules.',
        sfTip:
          'Ask: "If we delete the parent record, should all child records be deleted too? Do child records need their own owner?"',
        check: {
          question:
            'Finance needs a field on Account that automatically sums the total amount of all related custom Invoice__c records, and Invoices should never exist without an Account. Which relationship fits?',
          options: [
            'Lookup relationship',
            'Master-Detail relationship',
            'Hierarchical relationship',
            'External Lookup',
          ],
          correctIndex: 1,
          explanation:
            'Master-Detail enables native Roll-Up Summary fields on the parent (Account) and enforces that every child Invoice__c has a parent Account.',
        },
      },
    ],
  },
  {
    id: 'mod-3-process-mapping',
    number: 3,
    title: 'Business Process Mapping (UPN)',
    domain: 'Business Process Mapping',
    duration: '20 min',
    xp: 150,
    description:
      'Use Universal Process Notation (UPN) — Salesforce’s preferred mapping standard — to create crystal-clear As-Is and To-Be diagrams stakeholders actually read.',
    objectives: [
      'Apply UPN rules: 5–6 boxes per diagram, active verbs, "Who does What"',
      'Capture inputs, outputs, and drill-downs without overwhelming executives',
      'Spot handoff bottlenecks and manual spreadsheet workarounds',
    ],
    sections: [
      {
        id: 'sec-3-1',
        title: 'Universal Process Notation (UPN) Rules',
        summary:
          'Unlike complex BPMN swimlanes that confuse business stakeholders, UPN keeps every level simple, hierarchical, and outcome-oriented.',
        keyPoints: [
          'Every activity box starts with a verb + noun (e.g., "Qualify Inbound Lead").',
          'Show Inputs (left), Outputs (right), and Resources/Roles (bottom of box).',
          'Limit each diagram level to 5–8 boxes; use drill-downs for detailed sub-steps.',
        ],
        baPitfall:
          'Putting 35 boxes and 12 decision diamonds on one giant diagram. Stakeholders tune out and miss critical edge cases.',
        sfTip:
          'Tag each UPN box with the Salesforce touchpoint (e.g., "Screen Flow", "Email Alert", "Manual") to bridge process and tech.',
        check: {
          question:
            'Which activity label follows Universal Process Notation (UPN) best practices?',
          options: [
            'Lead Qualification Stage',
            'Sales Rep',
            'Qualify Inbound Lead',
            'If Budget > $10k then True',
          ],
          correctIndex: 2,
          explanation:
            'UPN boxes always describe an action using a verb + noun ("Qualify Inbound Lead"), with the role ("Sales Rep") shown as the resource.',
        },
      },
    ],
  },
  {
    id: 'mod-4-user-stories',
    number: 4,
    title: 'Requirements & User Stories',
    domain: 'Requirements & User Stories',
    duration: '25 min',
    xp: 200,
    description:
      'Write crisp, testable Salesforce User Stories with Given-When-Then Acceptance Criteria, INVEST validation, and OOTB-first gap analysis.',
    objectives: [
      'Write User Stories that focus on user value, not technical implementation',
      'Craft unambiguous Given-When-Then Acceptance Criteria',
      'Perform Fit-Gap analysis: Standard OOTB vs. Declarative Config vs. Custom Code',
    ],
    sections: [
      {
        id: 'sec-4-1',
        title: 'The INVEST Framework & Avoiding Solution Bias',
        summary:
          'A great User Story describes WHO needs WHAT and WHY ("As a [role], I want [capability], so that [business value]"). It leaves the HOW to collaborative refinement with Admins/Devs.',
        keyPoints: [
          'INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.',
          'Avoid prescribing "Write an Apex trigger" in the story title; describe the business rule instead.',
          'Include Acceptance Criteria (Given / When / Then) so QA and UAT know exact pass/fail conditions.',
        ],
        baPitfall:
          'Writing vague Acceptance Criteria like "System should work smoothly" or "User can easily see discounts."',
        sfTip:
          'Reference exact Salesforce Personas (e.g., "Regional Sales Manager", "Tier 1 Support Agent") rather than generic "User."',
        check: {
          question:
            'Which User Story is best written for a Salesforce BA backlog?',
          options: [
            'As a Developer, I want to write a Before-Save Flow on Opportunity so that Stage updates.',
            'As an Account Executive, I want to be prevented from closing a deal as Won without a Primary Contact so that billing has an invoice recipient.',
            'Add validation rule on Opportunity.',
            'As a user, I want the system to be faster and validate contacts.',
          ],
          correctIndex: 1,
          explanation:
            'Option 2 clearly identifies the persona (Account Executive), the desired outcome, and the measurable business value without dictating implementation.',
        },
      },
    ],
  },
  {
    id: 'mod-5-automation',
    number: 5,
    title: 'Automation & Solution Design (Clicks vs. Code)',
    domain: 'Salesforce Platform & Data Model',
    duration: '20 min',
    xp: 175,
    description:
      'Partner effectively with Admins and Architects by knowing when to recommend Validation Rules, Formula Fields, Flow, Approval Processes, or Apex.',
    objectives: [
      'Distinguish Validation Rules, Formula Fields, Record-Triggered Flows, and Screen Flows',
      'Recognize when complex volume or external callouts justify Apex',
      'Understand legacy retirement (Workflow Rules & Process Builder → Flow)',
    ],
    sections: [
      {
        id: 'sec-5-1',
        title: 'Choosing the Right Salesforce Tool',
        summary:
          'Salesforce follows a "Declarative First" (Clicks not Code) philosophy. BAs who understand platform capabilities help teams avoid expensive custom code.',
        keyPoints: [
          'Formula Field: Read-only calculated value evaluated in real time.',
          'Validation Rule: Blocks record save with an error message when data is invalid.',
          'Screen Flow: Guided step-by-step UI wizard for users.',
          'Record-Triggered Flow: Automates cross-object updates, notifications, or record creation on save.',
          'Apex: Reserved for complex algorithms, high-volume batching, or custom API integrations.',
        ],
        baPitfall:
          'Requesting Process Builder or Workflow Rules—both are retired/deprecated in favor of Salesforce Flow.',
        sfTip:
          'Always ask about data volume and frequency: 50 records/day is very different from 500,000 records/hour.',
        check: {
          question:
            'Support agents need a guided 3-step wizard on the Case page to collect refund details, verify eligibility, and create a Credit Request record. What should the BA recommend?',
          options: [
            'A Validation Rule',
            'A Formula Field',
            'A Screen Flow',
            'A Report Type',
          ],
          correctIndex: 2,
          explanation:
            'Screen Flows provide interactive, guided UI steps embedded on Lightning pages and can create/update records behind the scenes.',
        },
      },
    ],
  },
  {
    id: 'mod-6-uat',
    number: 6,
    title: 'User Acceptance Testing (UAT) & Go-Live',
    domain: 'UAT & Release',
    duration: '20 min',
    xp: 150,
    description:
      'Lead successful UAT cycles in Salesforce sandboxes, manage defect triage, and drive post-launch adoption.',
    objectives: [
      'Write UAT test scripts directly from User Story Acceptance Criteria',
      'Differentiate Developer Sandbox, Partial Copy, and Full Sandbox',
      'Run Go/No-Go readiness and measure adoption post-launch',
    ],
    sections: [
      {
        id: 'sec-6-1',
        title: 'Running Effective UAT in Sandboxes',
        summary:
          'UAT validates that the built Salesforce solution solves the real business problem—not just that the code doesn’t crash. Business users, not developers, execute UAT.',
        keyPoints: [
          'Use a Partial Copy or Full Sandbox for UAT so realistic data and edge cases are tested.',
          'Test with actual user Profiles/Permission Sets—never test UAT solely as System Administrator!',
          'Track Defects vs. New Enhancement Requests separately so scope creep doesn’t delay Go-Live.',
        ],
        baPitfall:
          'Signing off UAT after testing only as a System Administrator. Permission errors will immediately block real users on Monday morning.',
        sfTip:
          'Use "Login As" in Sandbox during UAT sessions so SMEs experience the exact Lightning Page and field-level security they will have in Production.',
        check: {
          question:
            'During UAT, a Sales Manager says "The discount approval works, and now I also want a brand new commission dashboard." How should the BA handle this?',
          options: [
            'Log it as a critical P1 bug to block Go-Live',
            'Log it as a new backlog item / enhancement for a future sprint and keep UAT focused on agreed scope',
            'Ask the developer to build it overnight without documentation',
            'Cancel UAT and restart Discovery',
          ],
          correctIndex: 1,
          explanation:
            'New requests discovered during UAT should be captured in the product backlog for prioritization, rather than derailing the current release scope.',
        },
      },
    ],
  },
];
