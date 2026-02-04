
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { ViewType, Message, HistoryItem } from './types';
import ProfileView from './views/ProfileView';
import TrainingView from './views/TrainingView';
import PracticeView from './views/PracticeView';
import AnalysisView from './views/AnalysisView';

// 使用用户提供的 Iris Logo
const IRIS_LOGO = "https://img.js.design/assets/static/9d630d663558c49e7b45821c97f805a9.png";

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.CHAT);
  const [selectedAnalysisRecord, setSelectedAnalysisRecord] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'iris',
      text: '您好！我是您的AI销售助手Iris，可以帮您解答销售相关问题，提供话术建议，分析客户需求等。请问有什么可以帮助您的？',
      timestamp: '10:00'
    }
  ]);
  
  const historyItems: HistoryItem[] = [
    { id: 'h1', title: '如何处理价格异议？', date: '今天' },
    { id: 'h2', title: '李女士家具咨询分析', date: '昨日' },
    { id: 'h3', title: 'SPIN提问法学习', date: '1月12日' },
    { id: 'h4', title: '实木沙发产品知识', date: '1月10日' },
  ];

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, currentView]);

  const handleSendMessage = useCallback((text: string, irisResponse?: string, action?: Message['action'], customContent?: React.ReactNode) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);

    if (irisResponse) {
      setTimeout(() => {
        const irisMsg: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'iris',
          text: irisResponse,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          action,
          customContent
        };
        setMessages(prev => [...prev, irisMsg]);
      }, 600);
    }
  }, []);

  const startNewChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        sender: 'iris',
        text: '新对话已开启。我是您的销售助手Iris，请告诉我您需要什么帮助？',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const renderRecordingListInChat = () => {
    const recordings = [
      { id: 'rec1', title: '李女士家具咨询', date: '2024-01-15', duration: '28:45', score: '92' },
      { id: 'rec2', title: '王先生沙发定制', date: '2024-01-14', duration: '15:20', score: '85' },
      { id: 'rec3', title: '陈小姐全屋软装', date: '2024-01-13', duration: '42:10', score: '96' },
    ];

    return (
      <div className="mt-4 space-y-3 w-full max-w-md">
        {recordings.map(rec => (
          <div key={rec.id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:border-primary/50 transition-all group">
            <div className="flex justify-between items-start mb-2">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-800">{rec.title}</span>
                <span className="text-[10px] text-gray-400 mt-0.5">{rec.date} · 时长 {rec.duration}</span>
              </div>
              <div className="text-right">
                <span className="text-lg font-black text-primary leading-none">{rec.score}</span>
                <p className="text-[9px] text-gray-400 font-bold uppercase">分值</p>
              </div>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setSelectedAnalysisRecord(rec);
                setCurrentView(ViewType.ANALYSIS);
              }}
              className="w-full mt-2 py-2 bg-blue-50 text-primary text-xs font-bold rounded-lg hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <i className="fa fa-line-chart"></i> 查看深度分析详情
            </button>
          </div>
        ))}
      </div>
    );
  };

  const renderView = () => {
    switch (currentView) {
      case ViewType.PROFILE:
        return <ProfileView onBack={() => setCurrentView(ViewType.CHAT)} />;
      case ViewType.TRAINING:
        return <TrainingView onBack={() => setCurrentView(ViewType.CHAT)} />;
      case ViewType.PRACTICE:
        return <PracticeView onBack={() => setCurrentView(ViewType.CHAT)} />;
      case ViewType.ANALYSIS:
        return <AnalysisView onBack={() => setCurrentView(ViewType.CHAT)} initialRecord={selectedAnalysisRecord} />;
      default:
        return (
          <div className="flex flex-col h-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-md border-b px-6 py-4 flex justify-between items-center z-10">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mr-3 shadow-inner border border-gray-50 overflow-hidden">
                  <img src={IRIS_LOGO} className="w-8 h-auto object-contain" alt="Iris" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 tracking-tight">Iris</h2>
                  <span className="text-[10px] text-green-500 font-bold flex items-center uppercase">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span> Online
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="text-gray-400 hover:text-primary transition-colors"><i className="fa fa-search"></i></button>
                <button className="text-gray-400 hover:text-primary transition-colors"><i className="fa fa-ellipsis-v"></i></button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-gray-50/50 to-white">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'iris' && (
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center mr-3 flex-shrink-0 border border-gray-100 overflow-hidden">
                      <img src={IRIS_LOGO} className="w-7 h-auto object-contain" alt="Iris" />
                    </div>
                  )}
                  <div className={`max-w-[80%] ${msg.sender === 'user' ? 'order-1' : 'order-2'}`}>
                    <div className={msg.sender === 'user' ? 'chat-bubble-user shadow-md bg-primary' : 'chat-bubble-iris shadow-sm border border-gray-100'}>
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                      {msg.customContent}
                      {msg.action && (
                        <button 
                          onClick={() => setCurrentView(msg.action!.target)}
                          className="mt-4 w-full bg-white text-primary py-2.5 px-4 rounded-xl border border-primary/20 hover:border-primary hover:bg-blue-50 transition-all font-bold flex items-center justify-center text-xs shadow-sm"
                        >
                          {msg.action.label} <i className="fa fa-chevron-right ml-2 text-[10px]"></i>
                        </button>
                      )}
                      <div className={`text-[9px] mt-2 font-medium ${msg.sender === 'user' ? 'text-blue-100/70 text-right' : 'text-gray-400'}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                  {msg.sender === 'user' && (
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center ml-3 flex-shrink-0 border border-gray-100">
                      <i className="fa fa-user-circle text-gray-300 text-xl"></i>
                    </div>
                  )}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Input & Quick Actions (REORDERED) */}
            <div className="p-6 border-t bg-white">
              <div className="relative mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <button className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:text-primary hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100">
                    <i className="fa fa-microphone"></i>
                  </button>
                  <div className="flex-1 relative">
                    <input 
                      type="text" 
                      placeholder="咨询销售技巧或分析客户..." 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-inner"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-primary transition-all">
                      <i className="fa fa-paperclip"></i>
                    </button>
                  </div>
                  <button className="bg-primary text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-all shadow-lg shadow-primary/20">
                    <i className="fa fa-paper-plane text-sm"></i>
                  </button>
                </div>

                {/* Quick Actions BELOW Input */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar pt-1">
                  <button 
                    onClick={() => handleSendMessage('录音分析', '好的，为您获取到最近的录音对话列表，包含智能评分，请选择一条进行深度分析：', undefined, renderRecordingListInChat())}
                    className="whitespace-nowrap bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-[11px] font-bold hover:border-primary hover:text-primary transition-all shadow-sm flex items-center gap-2 group"
                  >
                    <i className="fa fa-microphone-slash text-primary group-hover:scale-110 transition-transform"></i>录音分析
                  </button>
                  <button 
                    onClick={() => handleSendMessage('我要学习', '已为您推送专属学习计划，结合最新市场趋势和话术指南。', { label: '进入赋能培训', target: ViewType.TRAINING })}
                    className="whitespace-nowrap bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-[11px] font-bold hover:border-primary hover:text-primary transition-all shadow-sm flex items-center gap-2 group"
                  >
                    <i className="fa fa-graduation-cap text-primary group-hover:scale-110 transition-transform"></i>我要学习
                  </button>
                  <button 
                    onClick={() => handleSendMessage('我要练习', '已为您推送专属练习计划，推荐尝试“高难度异议处理”场景。', { label: '进入练习考试', target: ViewType.PRACTICE })}
                    className="whitespace-nowrap bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-[11px] font-bold hover:border-primary hover:text-primary transition-all shadow-sm flex items-center gap-2 group"
                  >
                    <i className="fa fa-trophy text-primary group-hover:scale-110 transition-transform"></i>我要练习
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-full w-full bg-[#f8fafc] text-gray-800 font-sans">
      {/* Sidebar */}
      <aside className="w-80 flex-shrink-0 flex flex-col border-r border-gray-200 bg-white shadow-[10px_0_30px_rgba(0,0,0,0.02)] z-20">
        {/* Profile Card */}
        <div 
          onClick={() => setCurrentView(ViewType.PROFILE)}
          className="p-8 cursor-pointer group border-b border-gray-50 bg-gradient-to-br from-white to-gray-50/30"
        >
          <div className="flex items-center">
            <div className="relative">
               <div className="p-1 rounded-2xl bg-gradient-to-tr from-primary to-blue-300">
                  <img className="h-14 w-14 rounded-xl border-2 border-white shadow-lg group-hover:scale-105 transition-transform" src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" />
               </div>
               <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></div>
            </div>
            <div className="ml-4 overflow-hidden">
              <h3 className="text-base font-black text-gray-900 truncate group-hover:text-primary transition-colors">张明</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Junior Sales Expert</p>
            </div>
          </div>
        </div>

        {/* New Chat Button */}
        <div className="p-6">
          <button 
            onClick={startNewChat}
            className="w-full bg-primary text-white py-3.5 rounded-2xl text-sm font-black flex items-center justify-center shadow-xl shadow-primary/20 hover:bg-blue-600 hover:-translate-y-0.5 transition-all active:scale-95"
          >
            <i className="fa fa-plus-circle mr-2.5 text-lg"></i> 新建对话
          </button>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto px-4">
          <div className="flex items-center justify-between mb-4 px-3">
             <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Recents</h4>
             <button className="text-[10px] font-bold text-primary hover:underline">Clear</button>
          </div>
          <div className="space-y-1 pb-10">
            {historyItems.map((item) => (
              <div 
                key={item.id} 
                className="p-4 rounded-2xl hover:bg-blue-50/50 cursor-pointer group flex items-center justify-between border border-transparent hover:border-blue-100 transition-all"
              >
                <div className="flex items-center overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 group-hover:bg-white flex items-center justify-center mr-3 transition-colors">
                    <i className="fa fa-commenting-o text-gray-400 group-hover:text-primary text-sm"></i>
                  </div>
                  <span className="text-xs font-bold text-gray-600 truncate group-hover:text-gray-900 transition-colors">{item.title}</span>
                </div>
                <span className="text-[9px] font-bold text-gray-300 group-hover:text-primary/50 whitespace-nowrap ml-2">{item.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="p-6 border-t border-gray-100 bg-gray-50/50">
          <div className="flex justify-around items-center text-gray-400">
            <button className="p-2 hover:text-primary hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm"><i className="fa fa-cog"></i></button>
            <button className="p-2 hover:text-primary hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm relative">
              <i className="fa fa-bell-o"></i>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 hover:text-primary hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm"><i className="fa fa-question-circle-o"></i></button>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 p-8 relative overflow-hidden">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
