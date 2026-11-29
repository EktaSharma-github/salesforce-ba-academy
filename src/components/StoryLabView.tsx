import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  FileEdit,
  Plus,
  Trash2,
} from 'lucide-react';
import { STORY_TEMPLATES } from '../data/labs';

interface StoryLabViewProps {
  onStoryChecked: () => void;
}

interface CriterionRow {
  given: string;
  when: string;
  then: string;
}

const SOLUTION_BIAS_TERMS = [
  'apex',
  'trigger',
  'lwc',
  'lightning web component',
  'soql',
  'custom object',
  'process builder',
  'workflow rule',
];

export const StoryLabView: React.FC<StoryLabViewProps> = ({
  onStoryChecked,
}) => {
  const [title, setTitle] = useState(STORY_TEMPLATES[0].title);
  const [persona, setPersona] = useState(STORY_TEMPLATES[0].persona);
  const [action, setAction] = useState(STORY_TEMPLATES[0].action);
  const [value, setValue] = useState(STORY_TEMPLATES[0].value);
  const [capability, setCapability] = useState(STORY_TEMPLATES[0].capability);
  const [criteria, setCriteria] = useState<CriterionRow[]>(
    STORY_TEMPLATES[0].criteria
  );
  const [copied, setCopied] = useState(false);

  const loadTemplate = (id: string) => {
    const tpl = STORY_TEMPLATES.find((t) => t.id === id);
    if (!tpl) return;
    setTitle(tpl.title);
    setPersona(tpl.persona);
    setAction(tpl.action);
    setValue(tpl.value);
    setCapability(tpl.capability);
    setCriteria(tpl.criteria);
    onStoryChecked();
  };

  const lintResult = useMemo(() => {
    const checks: { label: string; pass: boolean; tip: string }[] = [];

    const hasSpecificPersona =
      persona.trim().length > 3 &&
      !['user', 'a user', 'someone'].includes(persona.trim().toLowerCase());
    checks.push({
      label: 'Specific Salesforce Persona',
      pass: hasSpecificPersona,
      tip: hasSpecificPersona
        ? 'Clear persona helps Admins map Profiles & Permission Sets.'
        : 'Replace generic "User" with a role like "Account Executive" or "Tier 1 Support Agent".',
    });

    const hasOutcomeAction = action.trim().length >= 15;
    checks.push({
      label: 'Clear Capability ("I want...")',
      pass: hasOutcomeAction,
      tip: hasOutcomeAction
        ? 'Action clearly states what the persona needs to accomplish.'
        : 'Expand the action to describe the concrete capability.',
    });

    const hasValue = value.trim().length >= 12;
    checks.push({
      label: 'Measurable Business Value ("So that...")',
      pass: hasValue,
      tip: hasValue
        ? 'Value statement explains the business "Why" for prioritization.'
        : 'Explain why this matters (e.g., reduce SLA breaches, improve forecast accuracy).',
    });

    const combinedText = `${title} ${action} ${value}`.toLowerCase();
    const foundBias = SOLUTION_BIAS_TERMS.find((term) =>
      combinedText.includes(term)
    );
    checks.push({
      label: 'Solution-Agnostic Story (No premature code prescription)',
      pass: !foundBias,
      tip: foundBias
        ? `Avoid prescribing "${foundBias}" inside the User Story itself—note technical options separately so the team can pick the simplest declarative tool.`
        : 'Great! The story describes business intent rather than dictating code.',
    });

    const validCriteria = criteria.filter(
      (c) =>
        c.given.trim().length > 4 &&
        c.when.trim().length > 4 &&
        c.then.trim().length > 4
    );
    checks.push({
      label: 'Testable Acceptance Criteria (Given-When-Then)',
      pass: validCriteria.length >= 1,
      tip:
        validCriteria.length >= 1
          ? `${validCriteria.length} complete Given-When-Then scenario(s) ready for UAT.`
          : 'Add at least one complete Given / When / Then row.',
    });

    const passedCount = checks.filter((c) => c.pass).length;
    const score = Math.round((passedCount / checks.length) * 100);
    return { checks, score };
  }, [title, persona, action, value, criteria]);

  const markdownOutput = useMemo(() => {
    const gwt = criteria
      .map(
        (c, i) =>
          `${i + 1}. **Given** ${c.given}\n   **When** ${c.when}\n   **Then** ${c.then}`
      )
      .join('\n');

    return `### ${title}\n**Suggested Capability:** ${capability || 'TBD'}\n\n**User Story**\nAs a **${persona}**, I want to **${action}**, so that **${value}**.\n\n**Acceptance Criteria**\n${gwt}`;
  }, [title, capability, persona, action, value, criteria]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(markdownOutput);
    setCopied(true);
    onStoryChecked();
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="sf-card p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900">
              <FileEdit className="h-5 w-5 text-[#0176D3]" />
              User Story &amp; Acceptance Criteria Workshop
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Practice writing INVEST-compliant Salesforce User Stories and
              Given-When-Then UAT criteria.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {STORY_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                onClick={() => loadTemplate(tpl.id)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#0176D3] hover:bg-sky-50"
              >
                Load: {tpl.cloud}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Story Editor */}
        <div className="lg:col-span-7 sf-card p-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="sf-label">Story Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="sf-input"
                placeholder="e.g., VIP SLA Case Escalation"
              />
            </div>
            <div>
              <label className="sf-label">Target Salesforce Capability</label>
              <input
                value={capability}
                onChange={(e) => setCapability(e.target.value)}
                className="sf-input"
                placeholder="e.g., Validation Rule, Screen Flow"
              />
            </div>
          </div>

          <div>
            <label className="sf-label">As a... (Salesforce Persona)</label>
            <input
              value={persona}
              onChange={(e) => setPersona(e.target.value)}
              className="sf-input"
              placeholder="e.g., Account Executive, Tier 1 Support Agent"
            />
          </div>

          <div>
            <label className="sf-label">I want to... (Capability)</label>
            <textarea
              rows={2}
              value={action}
              onChange={(e) => setAction(e.target.value)}
              className="sf-input"
            />
          </div>

          <div>
            <label className="sf-label">So that... (Business Value)</label>
            <textarea
              rows={2}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="sf-input"
            />
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="sf-label mb-0">
                Acceptance Criteria (Given / When / Then)
              </span>
              <button
                onClick={() =>
                  setCriteria((prev) => [
                    ...prev,
                    { given: '', when: '', then: '' },
                  ])
                }
                className="inline-flex items-center gap-1 rounded-md bg-sky-50 px-2.5 py-1 text-xs font-semibold text-[#0176D3] hover:bg-sky-100"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Scenario
              </button>
            </div>

            {criteria.map((row, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600">
                    Scenario #{idx + 1}
                  </span>
                  {criteria.length > 1 && (
                    <button
                      onClick={() =>
                        setCriteria((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-slate-400 hover:text-rose-600"
                      aria-label="Remove scenario"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <input
                  value={row.given}
                  onChange={(e) =>
                    setCriteria((prev) =>
                      prev.map((r, i) =>
                        i === idx ? { ...r, given: e.target.value } : r
                      )
                    )
                  }
                  className="sf-input text-xs"
                  placeholder="Given (precondition)..."
                />
                <input
                  value={row.when}
                  onChange={(e) =>
                    setCriteria((prev) =>
                      prev.map((r, i) =>
                        i === idx ? { ...r, when: e.target.value } : r
                      )
                    )
                  }
                  className="sf-input text-xs"
                  placeholder="When (user action or trigger)..."
                />
                <input
                  value={row.then}
                  onChange={(e) =>
                    setCriteria((prev) =>
                      prev.map((r, i) =>
                        i === idx ? { ...r, then: e.target.value } : r
                      )
                    )
                  }
                  className="sf-input text-xs"
                  placeholder="Then (verifiable system outcome)..."
                />
              </div>
            ))}
          </div>
        </div>

        {/* INVEST Quality Linter & Export */}
        <div className="lg:col-span-5 space-y-5">
          <div className="sf-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                INVEST Quality Score
              </h2>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  lintResult.score === 100
                    ? 'bg-emerald-100 text-emerald-800'
                    : lintResult.score >= 60
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-rose-100 text-rose-800'
                }`}
              >
                {lintResult.score}% Ready
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {lintResult.checks.map((chk, i) => (
                <div
                  key={i}
                  className={`rounded-lg border p-3 text-xs ${
                    chk.pass
                      ? 'border-emerald-200 bg-emerald-50/50'
                      : 'border-amber-200 bg-amber-50/60'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold text-slate-900">
                    {chk.pass ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                    )}
                    {chk.label}
                  </div>
                  <p className="mt-1 pl-6 text-slate-600">{chk.tip}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="sf-card p-5">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Jira / Azure DevOps Export
              </h2>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0176D3] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#015ba3]"
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? 'Copied!' : 'Copy Markdown'}
              </button>
            </div>
            <pre className="max-h-60 overflow-auto rounded-lg bg-slate-900 p-3 text-xs leading-relaxed text-slate-100 whitespace-pre-wrap">
              {markdownOutput}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
