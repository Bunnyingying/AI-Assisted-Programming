import React, { useState } from 'react';
import { ReflectionEntry, Task } from '../../types';
import { Brain, CheckCircle, Copy, Check } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ReflectionEntry) => void;
  task: Task | null; // Pass the task to show its solution
}

export const ReflectionModal: React.FC<Props> = ({ isOpen, onClose, onSubmit, task }) => {
  const [formData, setFormData] = useState<ReflectionEntry>({
    aiPurpose: '',
    learnedConcept: '',
    manualFixes: ''
  });
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopySolution = () => {
    if (task?.solution) {
      navigator.clipboard.writeText(task.solution);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-primary p-5 text-white flex-shrink-0">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Brain className="text-white/80" />
            提交与反思
          </h2>
          <p className="text-indigo-100 text-sm mt-1 opacity-90">请对比参考答案，回顾你的解题过程。</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Reference Solution Section */}
          {task?.solution && (
            <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-700 shadow-md">
               <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700">
                  <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">参考答案代码</span>
                  <button 
                    onClick={handleCopySolution}
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded transition-colors"
                  >
                    {isCopied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                    {isCopied ? '已复制' : '复制答案'}
                  </button>
               </div>
               <div className="p-4 overflow-x-auto">
                 <pre className="text-sm font-mono text-green-400 leading-relaxed whitespace-pre-wrap">{task.solution}</pre>
               </div>
            </div>
          )}

          {/* Reflection Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                1. 对比参考答案，你的代码有哪些不同或值得改进的地方？
              </label>
              <textarea
                className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-gray-50 focus:bg-white transition-colors"
                rows={2}
                placeholder="例如：我用了 while 循环，但参考答案用了 for 循环，后者更简洁..."
                value={formData.manualFixes}
                onChange={e => setFormData({...formData, manualFixes: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                2. 本次任务中，你觉得最核心的概念是什么？
              </label>
              <textarea
                className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-gray-50 focus:bg-white transition-colors"
                rows={2}
                placeholder="例如：使用了 range(len(list)) 来遍历列表索引"
                value={formData.learnedConcept}
                onChange={e => setFormData({...formData, learnedConcept: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                3. 你在完成任务过程中使用了 AI 辅助吗？
              </label>
              <select 
                className="w-full border border-gray-300 rounded-lg p-3 text-sm bg-gray-50 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                value={formData.aiPurpose}
                onChange={e => setFormData({...formData, aiPurpose: e.target.value})}
              >
                <option value="">请选择...</option>
                <option value="none">完全独立完成</option>
                <option value="hint">询问了思路/概念</option>
                <option value="heavy">询问了具体代码实现</option>
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 bg-gray-50 flex justify-end gap-3 border-t border-gray-200 flex-shrink-0">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-200 rounded-lg transition-colors"
          >
            返回修改
          </button>
          <button 
            onClick={() => onSubmit(formData)}
            className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-lg shadow-indigo-200"
          >
            <CheckCircle size={18} />
            确认提交
          </button>
        </div>
      </div>
    </div>
  );
};