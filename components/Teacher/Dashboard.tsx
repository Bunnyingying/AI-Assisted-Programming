import React, { useRef, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { Users, AlertOctagon, TrendingUp, Activity, ArrowUp } from 'lucide-react';
import { ClassMetric } from '../../types';

const MOCK_STUCK_DATA: ClassMetric[] = [
  { concept: '循环边界', errorRate: 85, stuckCount: 24 },
  { concept: '变量初始化', errorRate: 45, stuckCount: 12 },
  { concept: '数组索引', errorRate: 30, stuckCount: 8 },
  { concept: '类型转换', errorRate: 15, stuckCount: 4 },
];

const MOCK_GRADING_DATA = [
  { name: '过程评价 (40%)', value: 40, fill: '#4f46e5' },
  { name: '能力评价 (40%)', value: 40, fill: '#0ea5e9' },
  { name: '成果评价 (20%)', value: 20, fill: '#f59e0b' },
];

export const TeacherDashboard: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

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
      <div className="mb-8 flex justify-between items-end">
        <div>
           <h2 className="text-3xl font-bold text-gray-900 mb-2">学生学习情况可视化</h2>
           <p className="text-gray-500">实时学情分析 - "Python 入门 - A班"</p>
        </div>
        <div className="flex gap-4">
             <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full text-green-600"><Users size={20}/></div>
                <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">在线学生</p>
                    <p className="text-xl font-bold text-gray-800">28/30</p>
                </div>
             </div>
             <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 flex items-center gap-3">
                <div className="bg-red-100 p-2 rounded-full text-red-600"><AlertOctagon size={20}/></div>
                <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">需介入辅导</p>
                    <p className="text-xl font-bold text-gray-800">5</p>
                </div>
             </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-16">
        {/* Main Chart: Common Stuck Points */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Activity className="text-primary"/>
                班级共性概念障碍
            </h3>
            <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MOCK_STUCK_DATA} layout="vertical" margin={{ left: 40 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" hide />
                        <YAxis dataKey="concept" type="category" width={120} tick={{fontSize: 12, fill: '#4b5563'}} />
                        <Tooltip cursor={{fill: 'transparent'}} />
                        <Bar dataKey="errorRate" radius={[0, 4, 4, 0]} barSize={30}>
                             {MOCK_STUCK_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.errorRate > 80 ? '#ef4444' : entry.errorRate > 50 ? '#f59e0b' : '#3b82f6'} />
                             ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 p-4 bg-red-50 rounded-lg border border-red-100">
                <p className="text-sm text-red-800">
                    <strong>洞察:</strong> 85% 的学生在任务 1 的 <em>循环边界</em> 概念上遇到困难。 
                    建议行动：暂停个人练习，进行 5 分钟关于“差一错误 (Off-by-one errors)”的微讲座。
                </p>
            </div>
        </div>

        {/* Grading Structure Visualization */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
             <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <TrendingUp className="text-secondary"/>
                评价体系逻辑
            </h3>
            <div className="flex-1 min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie 
                          data={MOCK_GRADING_DATA} 
                          innerRadius={60} 
                          outerRadius={80} 
                          paddingAngle={5} 
                          dataKey="value"
                        >
                            {MOCK_GRADING_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="text-sm text-gray-600 mt-4 space-y-2">
                <p><span className="font-bold text-indigo-600">过程评价 (40%):</span> 基于编辑历史与逻辑追踪。</p>
                <p><span className="font-bold text-sky-500">能力评价 (40%):</span> 识别预设缺陷的能力。</p>
                <p><span className="font-bold text-amber-500">成果评价 (20%):</span> 最终运行成功的代码。</p>
            </div>
        </div>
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
  );
};