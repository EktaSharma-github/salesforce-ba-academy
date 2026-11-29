import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { EXAM_QUESTIONS } from '../data/labs';
import { ExamDomain } from '../types';

interface ExamPrepViewProps {
  onFinishExam: (scorePct: number) => void;
}

const DOMAINS: ('All' | ExamDomain)[] = [
  'All',
  'Customer Discovery',
  'Collaboration with Stakeholders',
  'Business Process Mapping',
  'Requirements & User Stories',
  'Salesforce Platform & Data Model',
  'UAT & Release',
];

export const ExamPrepView: React.FC<ExamPrepViewProps> = ({ onFinishExam }) => {
  const [domainFilter, setDomainFilter] = useState<'All' | ExamDomain>('All');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const filteredQuestions = useMemo(
    () =>
      domainFilter === 'All'
        ? EXAM_QUESTIONS
        : EXAM_QUESTIONS.filter((q) => q.domain === domainFilter),
    [domainFilter]
  );

  const answeredCount = filteredQuestions.filter(
    (q) => answers[q.id] !== undefined
  ).length;

  const correctCount = filteredQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const scorePct =
    filteredQuestions.length > 0
      ? Math.round((correctCount / filteredQuestions.length) * 100)
      : 0;

  const handleSubmit = () => {
    setSubmitted(true);
    onFinishExam(scorePct);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      <div className="sf-card p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900">
              <ClipboardCheck className="h-5 w-5 text-[#0176D3]" />
              Salesforce BA Exam &amp; Interview Simulator
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Scenario-based questions aligned to the Salesforce Certified
              Business Analyst exam outline.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {submitted ? (
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retake Quiz
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={answeredCount === 0}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0176D3] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#015ba3] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Submit Answers ({answeredCount}/{filteredQuestions.length})
              </button>
            )}
          </div>
        </div>

        {/* Domain Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {DOMAINS.map((dom) => (
            <button
              key={dom}
              onClick={() => {
                setDomainFilter(dom);
                setSubmitted(false);
              }}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                domainFilter === dom
                  ? 'bg-[#0176D3] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>
      </div>

      {submitted && (
        <div
          className={`sf-card p-5 border-l-4 ${
            scorePct >= 75
              ? 'border-l-emerald-500 bg-emerald-50/40'
              : 'border-l-amber-500 bg-amber-50/40'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Score: {scorePct}% ({correctCount}/{filteredQuestions.length}{' '}
                correct)
              </h2>
              <p className="text-sm text-slate-700">
                {scorePct >= 75
                  ? 'Strong BA instincts! You are thinking outcome-first and declarative-first.'
                  : 'Review the explanations below—focus on discovery before configuration and UPN/INVEST fundamentals.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((q, qIdx) => {
          const chosen = answers[q.id];
          const isCorrect = chosen === q.correctIndex;

          return (
            <div key={q.id} className="sf-card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold uppercase tracking-wider text-[#0176D3]">
                  Question {qIdx + 1} • {q.domain}
                </span>
                <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                  {q.difficulty}
                </span>
              </div>

              <p className="text-sm font-semibold text-slate-900">
                {q.question}
              </p>

              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const selected = chosen === optIdx;
                  const showCorrect = submitted && optIdx === q.correctIndex;
                  const showWrong = submitted && selected && !isCorrect;

                  return (
                    <button
                      key={optIdx}
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                        showCorrect
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : showWrong
                            ? 'border-rose-400 bg-rose-50 text-rose-900'
                            : selected
                              ? 'border-[#0176D3] bg-sky-50 text-slate-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span>{opt}</span>
                      {showCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {showWrong && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-700 border border-slate-200">
                  <strong>Explanation: </strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
