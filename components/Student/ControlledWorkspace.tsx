import React, { useState, useEffect, useRef } from 'react';
import { Task, CodeMode, ChatMessage } from '../../types';
import { getAIChatResponse } from '../../services/geminiService';
import { MonitorPlay, ShieldCheck, MessageSquare, RotateCcw, Save, Send, User, Bot, AlertTriangle, X, ArrowLeft } from 'lucide-react';

interface Props {
  task: Task;
  onFinish: () => void;
  onBack: () => void;
}

export const ControlledWorkspace: React.FC<Props> = ({ task, onFinish, onBack }) => {
  const [code, setCode] = useState<string>('# 正在初始化工作区...');
  const [mode, setMode] = useState<CodeMode>(CodeMode.TEXT);
  const [isLoading, setIsLoading] = useState(false);
  const [isEthicalMode, setIsEthicalMode] = useState(true);
  
  // Exit Confirmation State
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  
  // Console state
  const [consoleOutput, setConsoleOutput] = useState<string>('准备就绪。');
  const [editCount, setEditCount] = useState(0);

  // Error Interception State
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [currentError, setCurrentError] = useState('');

  // Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize blank workspace for student
  useEffect(() => {
    setIsLoading(true);
    
    // Set a blank template instead of AI generated flawed code
    const starterTemplate = `# 任务: ${task.title}\n# 目标: ${task.description}\n# 核心概念: ${task.concept}\n\n# 请在下方编写你的 Python 代码:\n\n`;
    
    setCode(starterTemplate);
    setIsLoading(false);
    
    setConsoleOutput(`系统: 工作区已重置。\n模式: 独立创作\n核心概念: ${task.concept}\n提示: 请根据任务描述编写代码。`);
    
    // Initial greeting from AI
    setChatMessages([
      { role: 'model', text: `你好！我是你的 AI 导师。这是实战编程挑战，请你根据任务要求独立编写代码。如果遇到思路卡顿或报错，可以随时向我提问！` }
    ]);
  }, [task]);

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleRun = async () => {
    setConsoleOutput('运行中...');
    
    // Artificial delay and error simulation
    setTimeout(async () => {
      // Simulate error only if code is very short (empty) or randomly for demo purposes
      
      const isCodeEmpty = code.trim().length < 100;
      
      if (isCodeEmpty) {
         setConsoleOutput("提示: 代码似乎还没写完？请尝试编写更多逻辑后运行。");
         return;
      }

      const errorMsg = `RuntimeError: 模块 [${task.concept}] 检测到逻辑异常。\n(这是一个模拟的运行错误，用于展示 AI 辅助调试功能)`;
      setConsoleOutput(errorMsg);
      
      // Trigger the Error Modal
      setCurrentError(errorMsg);
      setShowErrorModal(true);
    }, 1000);
  };

  const handleConfirmAskAI = async () => {
    setShowErrorModal(false);
    
    // Construct a comprehensive query including the error and the code
    const autoQuery = `我运行代码时报错了：\n${currentError}\n\n我的当前代码是：\n\`\`\`python\n${code}\n\`\`\`\n请帮我分析原因。`;
    
    // Add user message to UI immediately
    const newHistory: ChatMessage[] = [...chatMessages, { role: 'user', text: autoQuery }];
    setChatMessages(newHistory);
    setIsChatLoading(true);

    // Get AI response
    const aiResponseText = await getAIChatResponse(
      chatMessages, // Pass existing history
      autoQuery,
      { title: task.title, concept: task.concept }
    );

    setChatMessages(prev => [...prev, { role: 'model', text: aiResponseText }]);
    setIsChatLoading(false);
  };

  const handleCancelAskAI = () => {
    setShowErrorModal(false);
    // Optional: Log that the student chose to debug manually
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCode(e.target.value);
    setEditCount(prev => prev + 1);
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isChatLoading) return;

    const userMsg = inputMessage;
    setInputMessage('');
    
    // Add user message to UI
    const newHistory: ChatMessage[] = [...chatMessages, { role: 'user', text: userMsg }];
    setChatMessages(newHistory);
    setIsChatLoading(true);

    // Get AI response
    const aiResponseText = await getAIChatResponse(
      chatMessages,
      userMsg,
      { title: task.title, concept: task.concept }
    );

    setChatMessages(prev => [...prev, { role: 'model', text: aiResponseText }]);
    setIsChatLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleBackClick = () => {
    setShowExitConfirm(true);
  };

  return (
    <div className="flex h-full flex-col bg-gray-50 overflow-hidden relative">
      {/* Workspace Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={handleBackClick}
            className="p-2 -ml-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            title="返回任务列表"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-lg font-bold text-gray-800">{task.title}</h2>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-green-600"/> AI 边界保护已激活</span>
              <span className="flex items-center gap-1"><RotateCcw size={12}/> 编辑版本: {editCount}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setMode(mode === CodeMode.TEXT ? CodeMode.BLOCKS : CodeMode.TEXT)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50"
          >
            切换到 {mode === CodeMode.TEXT ? '积木' : 'Python'} 模式
          </button>
          <button 
            onClick={onFinish}
            className="px-4 py-1.5 text-sm bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-2"
          >
            <Save size={16} /> 提交与反思
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Editor Area */}
        <div className="flex-1 flex flex-col border-r border-gray-200 relative">
          {/* Ethical Labeling Bar */}
          {isEthicalMode && (
            <div className="absolute top-0 right-0 p-2 z-20 opacity-70 hover:opacity-100 transition-opacity">
               <div className="bg-white p-2 rounded shadow text-xs border border-gray-200">
                 <p className="font-bold mb-1 text-gray-700">学术诚信标注</p>
                 <div className="flex items-center gap-2 mb-1">
                   <div className="w-3 h-3 bg-indigo-50 border border-indigo-200"></div> <span>AI 辅助</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <div className="w-3 h-3 bg-green-50 border border-green-200"></div> <span>学生原创</span>
                 </div>
               </div>
            </div>
          )}

          <div className="flex-1 bg-code-bg p-4 overflow-auto">
             {isLoading ? (
               <div className="text-gray-400 font-mono animate-pulse">正在初始化工作区...</div>
             ) : (
                mode === CodeMode.TEXT ? (
                  <textarea 
                    value={code}
                    onChange={handleCodeChange}
                    className="w-full h-full bg-transparent text-gray-100 font-mono text-sm resize-none focus:outline-none p-2 leading-relaxed"
                    spellCheck={false}
                    style={{
                      // Simulating ethical highlighting: Slight tinting
                      backgroundImage: 'linear-gradient(to right, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.1) 5px, transparent 5px)'
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500 bg-slate-900">
                    <div className="text-center">
                      <div className="block p-4 bg-blue-500 rounded text-white mb-2 font-bold shadow-lg">开始</div>
                      <div className="block p-4 bg-yellow-500 rounded text-white mb-2 ml-4 font-bold shadow-lg">当 user_input != 'stop'</div>
                      <div className="block p-4 bg-gray-500 rounded text-white ml-8 font-bold shadow-lg border-2 border-dashed border-white opacity-50">【请拖入代码块】</div>
                      <p className="mt-4 text-sm">积木构建模式</p>
                    </div>
                  </div>
                )
             )}
          </div>
          
          {/* Console / Output */}
          <div className="h-40 bg-black text-green-400 font-mono text-sm p-4 overflow-auto border-t border-gray-700">
            <div className="flex justify-between items-center mb-2 border-b border-gray-800 pb-1">
              <span className="font-bold text-gray-500">终端控制台</span>
              <button 
                onClick={handleRun}
                className="text-xs bg-gray-800 hover:bg-gray-700 text-white px-2 py-1 rounded flex items-center gap-1"
              >
                <MonitorPlay size={12} /> 运行代码
              </button>
            </div>
            <pre className="whitespace-pre-wrap">{consoleOutput}</pre>
          </div>
        </div>

        {/* AI Q&A Sidebar */}
        <div className="w-80 bg-white flex flex-col border-l border-gray-200 shadow-lg z-20">
          <div className="p-4 border-b border-gray-200 bg-indigo-50">
            <h3 className="font-bold text-indigo-900 flex items-center gap-2">
              <MessageSquare size={18} className="text-primary" />
              AI 智能问答
            </h3>
            <p className="text-xs text-indigo-700 mt-1">
              遇到困难？随时向 AI 导师提问。
            </p>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 p-4 overflow-auto bg-gray-50 space-y-4">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-lg p-3 text-sm shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-br-none' 
                    : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                }`}>
                  <div className="flex items-center gap-1 mb-1 opacity-70 text-xs">
                    {msg.role === 'user' ? <User size={10} /> : <Bot size={10} />}
                    <span className="font-bold">{msg.role === 'user' ? '我' : 'AI 导师'}</span>
                  </div>
                  <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
                </div>
              </div>
            ))}
            {isChatLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-lg rounded-bl-none p-3 shadow-sm">
                   <div className="flex gap-1">
                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                   </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          {/* Chat Input Area */}
          <div className="p-3 bg-white border-t border-gray-200">
            <div className="relative">
              <textarea 
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="在此输入问题..."
                className="w-full border border-gray-300 rounded-lg pl-3 pr-10 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                rows={2}
              />
              <button 
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isChatLoading}
                className="absolute right-2 bottom-2 p-1.5 bg-primary text-white rounded-md hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={14} />
              </button>
            </div>
          </div>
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
                 当前任务内容<strong>尚未提交</strong>。如果现在返回，你编写的代码和进度将会丢失。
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

      {/* Error Interception Modal */}
      {showErrorModal && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-[400px] border border-gray-200 transform scale-100 animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="text-red-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">检测到运行错误</h3>
              <p className="text-sm text-gray-500 mb-6 px-4">
                程序执行中遇到了问题。你可以尝试自己修复，或者请求 AI 导师帮助分析报错信息。
              </p>
              
              <div className="flex gap-3 w-full">
                <button 
                  onClick={handleCancelAskAI}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                >
                  自己调试
                </button>
                <button 
                  onClick={handleConfirmAskAI}
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-indigo-700 font-bold shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                >
                  <Bot size={18} />
                  询问 AI
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};