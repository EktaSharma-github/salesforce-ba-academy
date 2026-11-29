import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Clock,
  Lightbulb,
  Target,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculum';

interface CurriculumViewProps {
  selectedModuleId: string;
  completedModules: string[];
  onSelectModule: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  selectedModuleId,
  completedModules,
  onSelectModule,
  onToggleComplete,
}) => {
  const activeModule =
    CURRICULUM_MODULES.find((m) => m.id === selectedModuleId) ??
    CURRICULUM_MODULES[0];

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const isCompleted = completedModules.includes(activeModule.id);

  const handleAnswer = (sectionId: string, optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [sectionId]: optionIdx }));
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Module List Sidebar */}
      <aside className="lg:col-span-4 space-y-2.5">
        <div className="sf-card p-4">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            6 Core BA Modules
          </h2>
          <div className="space-y-2">
            {CURRICULUM_MODULES.map((mod) => {
              const active = mod.id === activeModule.id;
              const done = completedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  onClick={() => onSelectModule(mod.id)}
                  className={`w-full rounded-lg border p-3 text-left transition ${
                    active
                      ? 'border-[#0176D3] bg-sky-50/70 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          done
                            ? 'bg-emerald-100 text-emerald-700'
                            : active
                              ? 'bg-[#0176D3] text-white'
                              : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : mod.number}
                      </span>
                      <span className="text-sm font-semibold text-slate-900">
                        {mod.title}
                      </span>
                    </div>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between pl-8 text-xs text-slate-500">
                    <span>{mod.domain}</span>
                    <span>{mod.xp} XP</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Active Module Content */}
      <div className="lg:col-span-8 space-y-5">
        <div className="sf-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0176D3]">
                <BookOpen className="h-3.5 w-3.5" />
                Module {activeModule.number} • {activeModule.domain}
              </div>
              <h1 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                {activeModule.title}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                <Clock className="h-3.5 w-3.5" />
                {activeModule.duration}
              </span>
              <button
                onClick={() => onToggleComplete(activeModule.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  isCompleted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-[#0176D3] text-white hover:bg-[#015ba3]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? 'Completed' : 'Mark Complete'}
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            {activeModule.description}
          </p>

          <div className="mt-4 rounded-lg bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
              <Target className="h-3.5 w-3.5 text-[#0176D3]" />
              Learning Objectives
            </div>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {activeModule.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0176D3]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sections */}
        {activeModule.sections.map((sec) => {
          const selectedOption = answers[sec.id];
          const answered = selectedOption !== undefined;
          const isCorrect = selectedOption === sec.check.correctIndex;

          return (
            <div key={sec.id} className="sf-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">{sec.title}</h2>
              <p className="text-sm leading-relaxed text-slate-700">
                {sec.summary}
              </p>

              <ul className="space-y-2 text-sm text-slate-700">
                {sec.keyPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0176D3]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Common BA Pitfall
                  </div>
                  <p className="text-xs leading-relaxed text-amber-900">
                    {sec.baPitfall}
                  </p>
                </div>

                <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3.5">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0176D3]">
                    <Lightbulb className="h-3.5 w-3.5" />
                    Salesforce BA Pro Tip
                  </div>
                  <p className="text-xs leading-relaxed text-slate-800">
                    {sec.sfTip}
                  </p>
                </div>
              </div>

              {/* Inline Knowledge Check */}
              <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Knowledge Check
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {sec.check.question}
                </p>
                <div className="mt-3 space-y-2">
                  {sec.check.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const showRight = answered && idx === sec.check.correctIndex;
                    const showWrong = answered && isSelected && !isCorrect;

                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(sec.id, idx)}
                        className={`w-full rounded-md border px-3 py-2 text-left text-xs font-medium transition ${
                          showRight
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                            : showWrong
                              ? 'border-rose-400 bg-rose-50 text-rose-900'
                              : isSelected
                                ? 'border-[#0176D3] bg-sky-50 text-slate-900'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div
                    className={`mt-3 rounded-md p-3 text-xs ${
                      isCorrect
                        ? 'bg-emerald-100/70 text-emerald-900'
                        : 'bg-rose-100/70 text-rose-900'
                    }`}
                  >
                    <strong>{isCorrect ? 'Correct: ' : 'Not quite: '}</strong>
                    {sec.check.explanation}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
