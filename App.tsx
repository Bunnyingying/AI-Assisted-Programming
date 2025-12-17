import React, { useState, useRef, useEffect } from 'react';
import { UserRole, Task, TaskType } from './types';
import { SmartTaskBoard } from './components/Student/SmartTaskBoard';
import { ControlledWorkspace } from './components/Student/ControlledWorkspace';
import { KnowledgeLearning } from './components/Student/KnowledgeLearning';
import { StudentAchievements } from './components/Student/StudentAchievements';
import { TeacherDashboard } from './components/Teacher/Dashboard';
import { ReflectionModal } from './components/Student/ReflectionModal';
import { GraduationCap, LayoutDashboard, Settings, UserCircle, Trophy, ChevronDown, LogOut } from 'lucide-react';

// Define the top-level views available in the app
type AppView = 'STUDENT_TASKS' | 'STUDENT_ACHIEVEMENTS' | 'TEACHER_DASHBOARD';

// Define the record structure for completed tasks
export interface CompletionRecord {
  id: string;
  completedAt: Date;
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('STUDENT_TASKS');
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  
  // Store full records including timestamps
  const [completedRecords, setCompletedRecords] = useState<CompletionRecord[]>([]);
  
  // Derived state for components that only need IDs
  const completedTaskIds = completedRecords.map(r => r.id);

  const [isReflectionOpen, setIsReflectionOpen] = useState(false);
  
  // Profile Menu State
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close profile menu
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleTaskFinish = () => {
    if (!activeTask) return;

    // Mark task as completed with current timestamp
    if (!completedTaskIds.includes(activeTask.id)) {
      setCompletedRecords(prev => [...prev, { 
        id: activeTask.id, 
        completedAt: new Date() // Use actual current device time
      }]);
    }

    // Only open reflection for CODE tasks. Knowledge tasks finish immediately.
    if (activeTask.type === TaskType.CODE) {
      setIsReflectionOpen(true);
    } else {
      setActiveTask(null); // Return to board
    }
  };

  const handleReflectionSubmit = () => {
    setIsReflectionOpen(false);
    setActiveTask(null);
    alert("任务已提交！请查看“我的成就”页面了解最新进度。");
  };

  const renderContent = () => {
    // If Teacher View
    if (currentView === 'TEACHER_DASHBOARD') {
      return <TeacherDashboard />;
    }

    // If Student Achievements View
    if (currentView === 'STUDENT_ACHIEVEMENTS') {
      return <StudentAchievements completedRecords={completedRecords} />;
    }

    // Default: Student Task View
    if (activeTask) {
      return activeTask.type === TaskType.KNOWLEDGE ? (
        <KnowledgeLearning 
          task={activeTask} 
          onFinish={handleTaskFinish} 
          onBack={() => setActiveTask(null)}
        />
      ) : (
        <ControlledWorkspace 
          task={activeTask} 
          onFinish={handleTaskFinish} 
          onBack={() => setActiveTask(null)}
        />
      );
    }

    return <SmartTaskBoard onSelectTask={setActiveTask} completedTaskIds={completedTaskIds} />;
  };

  // Helper to handle menu navigation
  const handleMenuNavigate = (view: AppView) => {
    setCurrentView(view);
    setActiveTask(null);
    setIsProfileMenuOpen(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 font-sans text-gray-900">
      {/* Top Header Bar */}
      <header className="bg-slate-900 text-white shadow-md z-30 flex-shrink-0">
        <div className="w-full px-6 h-16 flex items-center justify-between">
           {/* Left: Branding */}
           <div className="flex items-center gap-3 select-none" onClick={() => handleMenuNavigate('STUDENT_TASKS')} style={{cursor: 'pointer'}}>
              <div className="bg-primary/20 p-2 rounded-lg">
                <GraduationCap className="text-primary" size={24} />
              </div>
              <div className="flex flex-col">
                <h1 className="text-lg font-bold tracking-tight leading-none text-white">AIcoding</h1>
                <p className="text-[10px] text-slate-400 mt-1 font-medium tracking-wide uppercase">AI辅助编程学习平台</p>
              </div>
           </div>

           {/* Right: Profile Menu */}
           <div className="relative" ref={profileMenuRef}>
              <button 
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className={`flex items-center gap-3 py-1.5 px-3 rounded-lg transition-all border border-transparent
                  ${isProfileMenuOpen ? 'bg-slate-800 border-slate-700' : 'hover:bg-slate-800 hover:border-slate-700'}`}
                aria-label="User Menu"
                aria-expanded={isProfileMenuOpen}
              >
                <div className="flex flex-col items-end mr-1">
                  <span className="text-sm font-bold text-gray-200">Alex Johnson</span>
                  <span className="text-[10px] text-primary font-bold">个人中心</span>
                </div>
                
                <div className={`relative w-10 h-10 rounded-full overflow-hidden border-2 border-slate-600 shadow-sm transition-transform duration-200 ${isProfileMenuOpen ? 'scale-105 ring-2 ring-primary ring-offset-2 ring-offset-slate-900' : ''}`}
                  // User avatar placeholder
                >
                  <div className="w-full h-full bg-indigo-500 flex items-center justify-center text-white font-bold">
                     AJ
                  </div>
                </div>
                
                <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 ${isProfileMenuOpen ? 'rotate-180 text-white' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {isProfileMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-lg shadow-2xl border border-gray-100 transform origin-top-right animate-in fade-in zoom-in-95 duration-200 overflow-hidden z-50">
                  <div className="bg-slate-50 px-5 py-4 border-b border-gray-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-primary font-bold text-lg">
                      A
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Alex Johnson</p>
                      <p className="text-xs text-gray-500">alex.code@school.edu</p>
                    </div>
                  </div>
                  
                  <div className="p-2 flex flex-col gap-1">
                    <button 
                      onClick={() => handleMenuNavigate('STUDENT_TASKS')}
                      className={`w-full text-left px-4 py-3 text-sm flex items-center gap-3 rounded-lg transition-colors
                        ${currentView === 'STUDENT_TASKS' ? 'bg-indigo-50 text-primary font-bold' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      <div className={`p-2 rounded-md ${currentView === 'STUDENT_TASKS' ? 'bg-white shadow-sm' : 'bg-gray-100'}`}>
                         <UserCircle size={18} className={currentView === 'STUDENT_TASKS' ? 'text-primary' : 'text-gray-500'} />
                      </div>
                      <div>
                        <span className="block font-semibold">学习中心</span>
                        <span className="text-xs opacity-70 font-normal">课程任务与挑战</span>
                      </div>
                    </button>

                    <button 
                      onClick={() => handleMenuNavigate('STUDENT_ACHIEVEMENTS')}
                      className={`w-full text-left px-4 py-3 text-sm flex items-center gap-3 rounded-lg transition-colors
                        ${currentView === 'STUDENT_ACHIEVEMENTS' ? 'bg-amber-50 text-amber-700 font-bold' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      <div className={`p-2 rounded-md ${currentView === 'STUDENT_ACHIEVEMENTS' ? 'bg-white shadow-sm' : 'bg-gray-100'}`}>
                        <Trophy size={18} className={currentView === 'STUDENT_ACHIEVEMENTS' ? 'text-amber-500' : 'text-gray-500'} />
                      </div>
                      <div>
                        <span className="block font-semibold">我的成就</span>
                        <span className="text-xs opacity-70 font-normal">查看学习进度与徽章</span>
                      </div>
                    </button>

                    <div className="my-1 border-t border-gray-100 mx-2"></div>

                    <button 
                      onClick={() => handleMenuNavigate('TEACHER_DASHBOARD')}
                      className={`w-full text-left px-4 py-3 text-sm flex items-center gap-3 rounded-lg transition-colors
                        ${currentView === 'TEACHER_DASHBOARD' ? 'bg-sky-50 text-sky-700 font-bold' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      <div className={`p-2 rounded-md ${currentView === 'TEACHER_DASHBOARD' ? 'bg-white shadow-sm' : 'bg-gray-100'}`}>
                        <LayoutDashboard size={18} className={currentView === 'TEACHER_DASHBOARD' ? 'text-sky-500' : 'text-gray-500'} />
                      </div>
                      <div>
                        <span className="block font-semibold">教师仪表盘</span>
                        <span className="text-xs opacity-70 font-normal">仅供演示使用</span>
                      </div>
                    </button>
                  </div>

                  <div className="p-2 bg-gray-50 border-t border-gray-100">
                    <button className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg flex items-center gap-2 transition-colors font-medium">
                      <LogOut size={14} />
                      安全退出
                    </button>
                  </div>
                </div>
              )}
           </div>
        </div>
      </header>

      {/* Main Content Area - Full Width */}
      <main className="flex-1 overflow-hidden relative flex flex-col">
        {renderContent()}
      </main>

      {/* Overlays */}
      <ReflectionModal 
        isOpen={isReflectionOpen} 
        onClose={() => setIsReflectionOpen(false)} 
        onSubmit={handleReflectionSubmit}
        task={activeTask}
      />
    </div>
  );
};

export default App;