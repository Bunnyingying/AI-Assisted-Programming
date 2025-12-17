import React, { useRef, useState } from 'react';
import { Trophy, Star, TrendingUp, AlertCircle, BookOpen, Target, Zap, Award, CheckCircle, Clock, Calendar, ArrowUpRight, Filter, ArrowUp, Code2 } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { CURRICULUM } from './SmartTaskBoard';
import { TaskType, Task } from '../../types';
import { CompletionRecord } from '../../App';

interface Props {
  completedRecords: CompletionRecord[];
}

// Mock data reflecting student skills
const SKILL_DATA = [
  { subject: '语法基础', A: 90, fullMark: 100 },
  { subject: '逻辑思维', A: 75, fullMark: 100 },
  { subject: '调试能力', A: 60, fullMark: 100 },
  { subject: '创造力', A: 85, fullMark: 100 },
  { subject: '算法效率', A: 50, fullMark: 100 },
  { subject: '工程规范', A: 70, fullMark: 100 },
];

const MOCK_COMMON_MISTAKES = [
  { concept: '缩进错误 (IndentationError)', count: 8, suggestion: '检查 if/for 后的冒号和缩进层级' },
  { concept: '循环边界 (Off-by-one)', count: 5, suggestion: '注意 range(n) 是从 0 到 n-1' },
  { concept: '变量命名 (NameError)', count: 3, suggestion: '确保变量在使用前已定义且拼写正确' },
];

export const StudentAchievements: React.FC<Props> = ({ completedRecords }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Calculate total progress
  let totalTasks = 0;
  let finishedTasks = completedRecords.length;

  CURRICULUM.forEach(part => {
    part.chapters.forEach(chapter => {
      totalTasks += chapter.tasks.length;
    });
  });
  
  const completionRate = totalTasks > 0 ? Math.round((finishedTasks / totalTasks) * 100) : 0;

  // Helper to find task details by ID
  const getTaskDetails = (id: string): (Task & { chapterTitle: string }) | null => {
    for (const part of CURRICULUM) {
      for (const chapter of part.chapters) {
        const found = chapter.tasks.find(t => t.id === id);
        if (found) {
          return { ...found, chapterTitle: chapter.title };
        }
      }
    }
    return null;
  };

  // Generate Learning Record List based on completedRecords with REAL timestamps
  const learningRecords = completedRecords.map((record) => {
    const task = getTaskDetails(record.id);
    if (!task) return null;

    return {
      ...task,
      completedAt: record.completedAt // Use the actual Date object
    };
  }).filter((item): item is NonNullable<typeof item> => item !== null).reverse(); // Show newest first

  // Group records by Date string for better UI
  const groupedRecords: { [date: string]: typeof learningRecords } = {};
  learningRecords.forEach(record => {
    const dateStr = record.completedAt.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit', year: 'numeric' });
    if (!groupedRecords[dateStr]) groupedRecords[dateStr] = [];
    groupedRecords[dateStr].push(record);
  });

  // Scroll handler
  const handleScroll = () => {
    if (containerRef.current) {
      setShowScrollTop(containerRef.current.scrollTop > 300);
    }
  };

  const scrollToTop = () => {
    containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div 
      ref={containerRef}
      onScroll={handleScroll}
      className="h-full overflow-y-auto bg-gray-50 p-8 relative scroll-smooth"
    >
      <header className="mb-8 border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Trophy className="text-yellow-500" size={32} />
          我的成就档案
        </h1>
        <p className="text-gray-500 mt-2">记录你的每一次进步与成长，分析薄弱环节，助你成为编程高手。</p>
      </header>
      
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-full text-blue-600">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-bold uppercase">已完成任务</p>
            <p className="text-2xl font-bold text-gray-900">{finishedTasks} <span className="text-sm text-gray-400">/ {totalTasks}</span></p>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-full text-green-600">
            <Zap size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-bold uppercase">学习进度</p>
            <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
            <Award size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-bold uppercase">获得徽章</p>
            <p className="text-2xl font-bold text-gray-900">3 枚</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-full text-purple-600">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-bold uppercase">知识点掌握</p>
            <p className="text-2xl font-bold text-gray-900">12 个</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Radar Chart: Skills */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
           <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
             <TrendingUp size={20} className="text-indigo-600" />
             能力六维图
           </h3>
           <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILL_DATA}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar name="我的能力" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.6} />
                  <Tooltip />
                </RadarChart>
             </ResponsiveContainer>
           </div>
        </div>
        
        {/* Mistake Analysis */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
           <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
             <AlertCircle size={20} className="text-red-500" />
             易错点与复习建议
           </h3>
           <div className="space-y-4">
             {MOCK_COMMON_MISTAKES.map((mistake, idx) => (
               <div key={idx} className="flex items-start gap-4 p-4 bg-red-50 rounded-lg border border-red-100">
                 <div className="bg-white p-2 rounded-full border border-red-100 text-red-500 font-bold w-10 h-10 flex items-center justify-center flex-shrink-0">
                   {mistake.count}
                 </div>
                 <div>
                   <h4 className="font-bold text-gray-800">{mistake.concept}</h4>
                   <p className="text-sm text-gray-600 mt-1">
                     <span className="font-bold text-red-400">AI 建议:</span> {mistake.suggestion}
                   </p>
                 </div>
                 <button className="ml-auto text-xs bg-white border border-red-200 text-red-600 px-3 py-1 rounded hover:bg-red-100 transition-colors">
                   专项练习
                 </button>
               </div>
             ))}
           </div>
        </div>
      </div>
      
      {/* Learning History Record Module */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
           <div>
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Clock className="text-primary" />
                  学习足迹
              </h2>
              <p className="text-xs text-gray-500 mt-1">记录你每一次的知识探索与技能提升</p>
           </div>
           <div className="flex items-center gap-2">
              <button className="flex items-center gap-1 text-xs font-bold text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50">
                 <Calendar size={14} />
                 按时间
              </button>
              <button className="flex items-center gap-1 text-xs font-bold text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50">
                 <Filter size={14} />
                 筛选
              </button>
           </div>
        </div>

        <div className="p-6 min-h-[400px]">
          {Object.keys(groupedRecords).length > 0 ? (
            Object.entries(groupedRecords).map(([date, records]) => (
              <div key={date} className="mb-8 last:mb-0">
                <div className="flex items-center gap-2 mb-4">
                   <span className="text-sm font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{date}</span>
                   <div className="h-px bg-gray-100 flex-1"></div>
                </div>
                
                <div className="space-y-3">
                  {records.map((record) => (
                    <div key={record.id} className="group relative flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:border-indigo-100 hover:shadow-md hover:bg-indigo-50/30 transition-all bg-white">
                       {/* Left Indicator Line */}
                       <div className={`absolute left-0 top-4 bottom-4 w-1 rounded-r-full 
                         ${record.type === TaskType.KNOWLEDGE ? 'bg-amber-400' : 'bg-indigo-500'}`}></div>
                       
                       {/* Icon */}
                       <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm
                         ${record.type === TaskType.KNOWLEDGE ? 'bg-amber-100 text-amber-600' : 'bg-indigo-100 text-indigo-600'}`}>
                          {record.type === TaskType.KNOWLEDGE ? <BookOpen size={20} /> : <Code2 size={20} />}
                       </div>

                       {/* Content */}
                       <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                             <div>
                                <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors">
                                  {record.title.split(']')[1] || record.title}
                                </h3>
                                <div className="flex items-center gap-2 mt-1">
                                   <span className="text-xs text-gray-500">{record.chapterTitle}</span>
                                   <span className="text-gray-300">•</span>
                                   <span className="text-xs font-medium text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">
                                     核心概念: {record.concept}
                                   </span>
                                </div>
                             </div>
                             
                             {/* Completion Time Node */}
                             <div className="text-right flex flex-col items-end gap-1">
                                <div className="flex items-center gap-2">
                                   <span className="text-[10px] text-gray-400 font-medium">完成时间</span>
                                   <div className="text-xs font-mono font-bold text-gray-600 flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md border border-gray-200">
                                      <Clock size={12} className="text-gray-500" />
                                      {record.completedAt.toLocaleTimeString('zh-CN', {hour: '2-digit', minute:'2-digit', second: '2-digit'})}
                                   </div>
                                </div>
                                {record.type === TaskType.CODE && (
                                  <div className="text-[10px] text-green-600 font-bold flex items-center gap-1 mt-0.5">
                                    <CheckCircle size={10} /> 已提交
                                  </div>
                                )}
                             </div>
                          </div>
                       </div>
                       
                       {/* Action Button (Visible on Hover) */}
                       <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center self-center px-2">
                          <button className="p-2 rounded-full bg-white border border-gray-200 text-gray-500 hover:text-primary hover:border-primary shadow-sm">
                             <ArrowUpRight size={18} />
                          </button>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
               <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Clock size={32} className="opacity-50" />
               </div>
               <p className="font-bold text-gray-500">暂无学习记录</p>
               <p className="text-sm mt-1">快去完成你的第一个挑战吧！</p>
            </div>
          )}
        </div>

        {/* Back To Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all animate-in fade-in zoom-in duration-300 z-40 group"
            title="返回顶部"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        )}
      </div>
    </div>
  );
};