import React, { useState } from 'react';
import { Task } from '../../types';
import { BookOpen, CheckCircle, HelpCircle, ArrowRight, XCircle, ArrowLeft, AlertTriangle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Props {
  task: Task;
  onFinish: () => void;
  onBack: () => void;
}

export const KnowledgeLearning: React.FC<Props> = ({ task, onFinish, onBack }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  // Exit Confirmation State
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const handleSubmit = () => {
    if (selectedOption === null || !task.quiz) return;
    
    const correct = selectedOption === task.quiz.correctAnswerIndex;
    setIsSubmitted(true);
    setIsCorrect(correct);
  };

  const handleBackClick = () => {
    // If user hasn't finished the quiz correctly, warn them.
    if (!isCorrect) {
      setShowExitConfirm(true);
    } else {
      onBack();
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-hidden relative">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={handleBackClick}
            className="p-2 -ml-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            title="返回任务列表"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
               <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-bold rounded uppercase">
                  知识闯关
               </span>
               <span className="text-gray-500 text-xs">核心概念: {task.concept}</span>
            </div>
            <h2 className="text-xl font-bold text-gray-800">{task.title}</h2>
          </div>
        </div>
        <button 
          onClick={onFinish}
          disabled={!isCorrect}
          className={`px-6 py-2 rounded-full font-bold transition-all flex items-center gap-2
            ${isCorrect 
              ? 'bg-green-600 text-white hover:bg-green-700 shadow-lg cursor-pointer' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
        >
          {isCorrect ? '闯关成功！下一关' : '请先完成问答'}
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Knowledge Content Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
              <div className="bg-indigo-100 p-2 rounded-lg text-primary">
                <BookOpen size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">知识点讲解</h3>
            </div>
            
            <div className="text-gray-700 leading-relaxed">
              <ReactMarkdown
                components={{
                  // Custom styling for markdown elements to ensure they look good without typography plugin
                  // Note: we use 'any' type for props here to avoid complex TS issues with react-markdown's specific types
                  h1: ({node, ...props}: any) => <h1 className="text-2xl font-bold text-gray-900 mb-4 mt-6" {...props} />,
                  h2: ({node, ...props}: any) => <h2 className="text-xl font-bold text-gray-900 mb-3 mt-5" {...props} />,
                  h3: ({node, ...props}: any) => <h3 className="text-lg font-bold text-gray-800 mb-2 mt-4" {...props} />,
                  p: ({node, ...props}: any) => <p className="mb-4" {...props} />,
                  ul: ({node, ...props}: any) => <ul className="list-disc list-inside space-y-2 mb-4 ml-2" {...props} />,
                  ol: ({node, ...props}: any) => <ol className="list-decimal list-inside space-y-2 mb-4 ml-2" {...props} />,
                  li: ({node, ...props}: any) => <li className="ml-1" {...props} />,
                  strong: ({node, ...props}: any) => <strong className="font-bold text-indigo-900" {...props} />,
                  code: ({node, ...props}: any) => <code className="bg-gray-100 text-pink-600 px-1.5 py-0.5 rounded text-sm font-mono border border-gray-200" {...props} />,
                  pre: ({node, ...props}: any) => <pre className="bg-slate-800 text-gray-100 p-4 rounded-lg overflow-x-auto mb-4 text-sm font-mono leading-relaxed" {...props} />,
                  blockquote: ({node, ...props}: any) => <blockquote className="border-l-4 border-indigo-200 pl-4 italic text-gray-600 my-4" {...props} />,
                }}
              >
                {task.content || ''}
              </ReactMarkdown>
            </div>
          </div>

          {/* Quiz Card */}
          {task.quiz && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-2 h-full ${isSubmitted ? (isCorrect ? 'bg-green-500' : 'bg-red-500') : 'bg-amber-500'}`}></div>
              
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
                  <HelpCircle size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">闯关问答</h3>
              </div>

              <p className="text-lg font-medium text-gray-800 mb-6 pl-2">
                {task.quiz.question}
              </p>

              <div className="space-y-3">
                {task.quiz.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => {
                        if (!isSubmitted) setSelectedOption(index);
                    }}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between
                      ${isSubmitted 
                        ? (index === task.quiz?.correctAnswerIndex 
                            ? 'border-green-500 bg-green-50 text-green-800' 
                            : index === selectedOption 
                                ? 'border-red-300 bg-red-50 text-red-800' 
                                : 'border-gray-100 bg-gray-50 text-gray-400')
                        : (selectedOption === index 
                            ? 'border-primary bg-indigo-50 text-primary' 
                            : 'border-gray-200 hover:border-indigo-200 hover:bg-gray-50')
                      }
                    `}
                  >
                    <span className="font-medium">{option}</span>
                    {isSubmitted && index === task.quiz?.correctAnswerIndex && <CheckCircle className="text-green-600" />}
                    {isSubmitted && index === selectedOption && !isCorrect && <XCircle className="text-red-500" />}
                  </button>
                ))}
              </div>

              {!isSubmitted && (
                <div className="mt-6 flex justify-end">
                  <button 
                    onClick={handleSubmit}
                    disabled={selectedOption === null}
                    className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    提交答案
                  </button>
                </div>
              )}

              {isSubmitted && (
                <div className={`mt-6 p-4 rounded-lg flex items-start gap-3 ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                   {isCorrect ? <CheckCircle className="mt-1 flex-shrink-0" /> : <XCircle className="mt-1 flex-shrink-0" />}
                   <div>
                     <p className="font-bold">{isCorrect ? '回答正确！' : '回答错误，请重试或复习上方知识点。'}</p>
                     <p className="text-sm mt-1 opacity-90">{task.quiz.explanation}</p>
                     {!isCorrect && (
                       <button 
                         onClick={() => { setIsSubmitted(false); setSelectedOption(null); }}
                         className="mt-2 text-sm font-bold underline"
                       >
                         重试
                       </button>
                     )}
                   </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-[360px] border border-gray-200 transform scale-100 animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center">
               <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                 <AlertTriangle className="text-amber-600" size={24} />
               </div>
               <h3 className="text-lg font-bold text-gray-900 mb-2">确认要离开吗？</h3>
               <p className="text-sm text-gray-500 mb-6 px-2">
                 当前的闯关进度<strong>尚未提交保存</strong>。如果现在返回，你需要重新开始本关卡。
               </p>
               <div className="flex gap-3 w-full">
                 <button 
                   onClick={() => setShowExitConfirm(false)}
                   className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                 >
                   取消
                 </button>
                 <button 
                   onClick={() => { setShowExitConfirm(false); onBack(); }}
                   className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-bold shadow-md transition-all"
                 >
                   确定返回
                 </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};