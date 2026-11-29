import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileEdit,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { NavTab } from '../types';

interface DashboardViewProps {
  completedModules: string[];
  examBestScore: number | null;
  storiesChecked: number;
  onNavigate: (tab: NavTab, moduleId?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  completedModules,
  examBestScore,
  storiesChecked,
  onNavigate,
}) => {
  const totalModules = CURRICULUM_MODULES.length;
  const completedCount = completedModules.length;
  const progressPct = Math.round((completedCount / totalModules) * 100);
  const earnedXp = CURRICULUM_MODULES.filter((m) =>
    completedModules.includes(m.id)
  ).reduce((acc, m) => acc + m.xp, 0);
  const totalXp = CURRICULUM_MODULES.reduce((acc, m) => acc + m.xp, 0);

  const nextModule =
    CURRICULUM_MODULES.find((m) => !completedModules.includes(m.id)) ??
    CURRICULUM_MODULES[0];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="sf-hero-card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-white">
              <Sparkles className="h-3.5 w-3.5" />
              SALESFORCE BUSINESS ANALYST LEARNING PATH
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Master Salesforce Discovery, Process Mapping &amp; User Stories
            </h1>
            <p className="text-sm text-sky-100 sm:text-base">
              Bridge business stakeholders and Salesforce Admins/Architects with
              hands-on labs, UPN process thinking, INVEST story linting, and
              certification-style scenarios.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('curriculum', nextModule.id)}
              className="sf-btn-white"
            >
              <BookOpen className="h-4 w-4" />
              {completedCount === 0
                ? 'Start Module 1'
                : completedCount === totalModules
                  ? 'Review Curriculum'
                  : `Continue Module ${nextModule.number}`}
            </button>
            <button
              onClick={() => onNavigate('story-lab')}
              className="sf-btn-outline-white"
            >
              <FileEdit className="h-4 w-4" />
              Open Story Lab
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sf-card p-5">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Path Progress
            </span>
            <TrendingUp className="h-4 w-4 text-[#0176D3]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {progressPct}%
            </span>
            <span className="text-xs text-slate-500">
              ({completedCount}/{totalModules} modules)
            </span>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#0176D3] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="sf-card p-5">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">
              TrailBA XP
            </span>
            <Award className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{earnedXp}</span>
            <span className="text-xs text-slate-500">/ {totalXp} XP</span>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Complete module checks to earn XP
          </p>
        </div>

        <div className="sf-card p-5">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Stories Linted
            </span>
            <FileEdit className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {storiesChecked}
            </span>
            <span className="text-xs text-slate-500">practiced</span>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Tested against INVEST &amp; GWT criteria
          </p>
        </div>

        <div className="sf-card p-5">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Best Exam Score
            </span>
            <ClipboardCheck className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {examBestScore !== null ? `${examBestScore}%` : '—'}
            </span>
            <span className="text-xs text-slate-500">
              {examBestScore !== null && examBestScore >= 75
                ? 'Cert Ready'
                : 'Target: 75%+'}
            </span>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Scenario-based BA practice exam
          </p>
        </div>
      </div>

      {/* Interactive Labs Quick Launch */}
      <div>
        <h2 className="mb-3 text-base font-bold text-slate-900">
          Hands-On Salesforce BA Labs
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <button
            onClick={() => onNavigate('story-lab')}
            className="sf-card-interactive p-5 text-left"
          >
            <div className="mb-3 inline-flex rounded-lg bg-sky-50 p-2.5 text-[#0176D3]">
              <FileEdit className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900">
              User Story &amp; INVEST Workshop
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Draft Salesforce User Stories with Given-When-Then criteria and get
              real-time INVEST &amp; solution-bias feedback.
            </p>
          </button>

          <button
            onClick={() => onNavigate('data-model')}
            className="sf-card-interactive p-5 text-left"
          >
            <div className="mb-3 inline-flex rounded-lg bg-emerald-50 p-2.5 text-emerald-700">
              <Database className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900">
              Object Explorer &amp; Clicks-vs-Code
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Inspect Lead-to-Cash &amp; Service Cloud relationships and practice
              choosing Formula, Validation Rule, Flow, or Approval.
            </p>
          </button>

          <button
            onClick={() => onNavigate('exam-prep')}
            className="sf-card-interactive p-5 text-left"
          >
            <div className="mb-3 inline-flex rounded-lg bg-indigo-50 p-2.5 text-indigo-700">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-900">
              BA Certification &amp; Interview Quiz
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Test your instincts on realistic stakeholder, UPN, data model, and
              UAT scenarios with detailed explanations.
            </p>
          </button>
        </div>
      </div>

      {/* Curriculum Roadmap */}
      <div className="sf-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            Curriculum Roadmap
          </h2>
          <span className="text-xs font-medium text-slate-500">
            Aligned to Salesforce Certified Business Analyst Domains
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {CURRICULUM_MODULES.map((mod) => {
            const done = completedModules.includes(mod.id);
            return (
              <button
                key={mod.id}
                onClick={() => onNavigate('curriculum', mod.id)}
                className="flex items-start gap-3 rounded-lg border border-slate-200 p-3.5 text-left transition hover:border-[#0176D3] hover:bg-sky-50/40"
              >
                <div
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    done
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {done ? <CheckCircle2 className="h-4 w-4" /> : mod.number}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-semibold text-slate-900">
                      {mod.title}
                    </span>
                    <span className="shrink-0 text-xs font-medium text-slate-500">
                      {mod.duration}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">{mod.domain}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
