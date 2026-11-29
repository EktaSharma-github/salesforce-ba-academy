import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Cloud,
  Database,
  FileEdit,
  LayoutDashboard,
} from 'lucide-react';
import { CurriculumView } from './components/CurriculumView';
import { DashboardView } from './components/DashboardView';
import { DataModelView } from './components/DataModelView';
import { ExamPrepView } from './components/ExamPrepView';
import { StoryLabView } from './components/StoryLabView';
import { CURRICULUM_MODULES } from './data/curriculum';
import { NavTab } from './types';

const STORAGE_KEY = 'trailba_progress_v1';

interface SavedProgress {
  completedModules: string[];
  examBestScore: number | null;
  storiesChecked: number;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ReactNode }[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    id: 'curriculum',
    label: 'Curriculum',
    icon: <BookOpen className="h-4 w-4" />,
  },
  {
    id: 'story-lab',
    label: 'User Story Lab',
    icon: <FileEdit className="h-4 w-4" />,
  },
  {
    id: 'data-model',
    label: 'Data Model & Flow',
    icon: <Database className="h-4 w-4" />,
  },
  {
    id: 'exam-prep',
    label: 'Exam Prep',
    icon: <ClipboardCheck className="h-4 w-4" />,
  },
];

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    CURRICULUM_MODULES[0].id
  );

  const [progress, setProgress] = useState<SavedProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as SavedProgress;
    } catch {
      // Ignore storage errors
    }
    return {
      completedModules: [],
      examBestScore: null,
      storiesChecked: 0,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const handleNavigate = (tab: NavTab, moduleId?: string) => {
    if (moduleId) setSelectedModuleId(moduleId);
    setActiveTab(tab);
  };

  const handleToggleModuleComplete = (id: string) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(id);
      return {
        ...prev,
        completedModules: exists
          ? prev.completedModules.filter((m) => m !== id)
          : [...prev.completedModules, id],
      };
    });
  };

  const handleStoryChecked = () => {
    setProgress((prev) => ({
      ...prev,
      storiesChecked: prev.storiesChecked + 1,
    }));
  };

  const handleFinishExam = (scorePct: number) => {
    setProgress((prev) => ({
      ...prev,
      examBestScore:
        prev.examBestScore === null
          ? scorePct
          : Math.max(prev.examBestScore, scorePct),
    }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Lightning-style Navigation Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0176D3] text-white shadow-xs">
              <Cloud className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight text-[#032D60]">
                TrailBA Academy
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Salesforce Business Analyst Learning Hub
              </div>
            </div>
          </button>

          <nav
            aria-label="Primary Navigation"
            className="flex flex-wrap items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#0176D3] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            completedModules={progress.completedModules}
            examBestScore={progress.examBestScore}
            storiesChecked={progress.storiesChecked}
            onNavigate={handleNavigate}
          />
        )}
        {activeTab === 'curriculum' && (
          <CurriculumView
            selectedModuleId={selectedModuleId}
            completedModules={progress.completedModules}
            onSelectModule={setSelectedModuleId}
            onToggleComplete={handleToggleModuleComplete}
          />
        )}
        {activeTab === 'story-lab' && (
          <StoryLabView onStoryChecked={handleStoryChecked} />
        )}
        {activeTab === 'data-model' && <DataModelView />}
        {activeTab === 'exam-prep' && (
          <ExamPrepView onFinishExam={handleFinishExam} />
        )}
      </main>
    </div>
  );
}

export default App;
