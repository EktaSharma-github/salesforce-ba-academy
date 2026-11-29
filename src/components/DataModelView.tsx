import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  HelpCircle,
  Layers,
  XCircle,
} from 'lucide-react';
import { SF_OBJECTS, SOLUTION_SCENARIOS } from '../data/labs';

export const DataModelView: React.FC = () => {
  const [selectedObjectId, setSelectedObjectId] = useState(SF_OBJECTS[0].id);
  const [selectedSolutions, setSelectedSolutions] = useState<
    Record<string, number>
  >({});

  const activeObj =
    SF_OBJECTS.find((o) => o.id === selectedObjectId) ?? SF_OBJECTS[0];

  return (
    <div className="space-y-8">
      {/* Section 1: Interactive Salesforce Object Explorer */}
      <section className="space-y-4">
        <div className="sf-card p-5">
          <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <Database className="h-5 w-5 text-[#0176D3]" />
            Salesforce Core Data Model Explorer
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Click any standard object below to inspect its API name, key fields,
            relationships, and the discovery questions a BA should ask.
          </p>

          {/* Visual Flow Bar */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {SF_OBJECTS.map((obj, idx) => {
              const active = obj.id === activeObj.id;
              return (
                <React.Fragment key={obj.id}>
                  <button
                    onClick={() => setSelectedObjectId(obj.id)}
                    className={`rounded-lg border px-4 py-2.5 text-left transition ${
                      active
                        ? 'border-[#0176D3] bg-[#0176D3] text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#0176D3]'
                    }`}
                  >
                    <div className="text-xs font-bold">{obj.name}</div>
                    <div
                      className={`text-[11px] ${
                        active ? 'text-sky-100' : 'text-slate-500'
                      }`}
                    >
                      {obj.cloud} Cloud
                    </div>
                  </button>
                  {idx < SF_OBJECTS.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Selected Object Detail Card */}
        <div className="sf-card p-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-sky-100 px-2.5 py-1 text-xs font-bold text-[#0176D3]">
                API: {activeObj.apiName}
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                {activeObj.cloud}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {activeObj.name} Object
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">
              {activeObj.description}
            </p>

            <div>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                Key Standard Fields
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeObj.keyFields.map((f) => (
                  <code
                    key={f}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-800"
                  >
                    {f}
                  </code>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                Relationships
              </h3>
              <div className="space-y-2">
                {activeObj.relationships.map((rel, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-slate-900">
                      <span>→ {rel.target}</span>
                      <span className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0176D3] border border-sky-200">
                        {rel.type}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600">{rel.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-sky-200 bg-sky-50/50 p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0176D3]">
              <HelpCircle className="h-4 w-4" />
              BA Discovery Questions for {activeObj.name}
            </div>
            <ul className="space-y-3 text-sm text-slate-800">
              {activeObj.baQuestions.map((q, i) => (
                <li
                  key={i}
                  className="rounded-lg bg-white p-3 shadow-xs border border-sky-100"
                >
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Clicks vs Code Solution Advisor */}
      <section className="space-y-4">
        <div className="sf-card p-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Layers className="h-5 w-5 text-emerald-600" />
            Clicks-vs-Code Solution Advisor
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Practice recommending the simplest native Salesforce capability for
            each business requirement.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {SOLUTION_SCENARIOS.map((sc) => {
            const chosenIdx = selectedSolutions[sc.id];
            const hasChosen = chosenIdx !== undefined;
            const chosenOpt = hasChosen ? sc.options[chosenIdx] : null;

            return (
              <div key={sc.id} className="sf-card p-5 space-y-3">
                <h3 className="font-bold text-slate-900">{sc.title}</h3>
                <p className="text-sm text-slate-700">{sc.requirement}</p>
                <div className="space-y-2 pt-1">
                  {sc.options.map((opt, idx) => {
                    const selected = chosenIdx === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() =>
                          setSelectedSolutions((prev) => ({
                            ...prev,
                            [sc.id]: idx,
                          }))
                        }
                        className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                          selected
                            ? opt.isBest
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                              : 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="text-[11px] font-normal text-slate-500">
                          {opt.tool}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {chosenOpt && (
                  <div
                    className={`flex items-start gap-2 rounded-lg p-3 text-xs ${
                      chosenOpt.isBest
                        ? 'bg-emerald-100/70 text-emerald-900'
                        : 'bg-rose-100/70 text-rose-900'
                    }`}
                  >
                    {chosenOpt.isBest ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                    )}
                    <span>{chosenOpt.feedback}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
