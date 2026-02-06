
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { ViewType, Message, HistoryItem } from './types';
import ProfileView from './views/ProfileView';
import TrainingView from './views/TrainingView';
import PracticeView from './views/PracticeView';
import AnalysisView from './views/AnalysisView';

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
          <div key={rec.id} className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group cursor-pointer">
            <div className="flex justify-between items-center mb-2">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors">{rec.title}</span>
                <span className="text-[10px] text-slate-400 mt-0.5 font-medium">{rec.date} · 时长 {rec.duration}</span>
              </div>
              <div className="text-right">
                <span className="text-xl font-black text-primary leading-none">{rec.score}</span>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">评分</p>
              </div>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setSelectedAnalysisRecord(rec);
                setCurrentView(ViewType.ANALYSIS);
              }}
              className="w-full mt-2 py-2.5 bg-slate-50 text-primary text-xs font-bold rounded-xl hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 border border-transparent hover:border-primary/20"
            >
              <i className="fa fa-line-chart"></i> 查看深度分析详情
            </button>
          </div>
        ))}
      </div>
    );
  };

  const renderIrisAvatar = (size: string = "w-10 h-10") => (
    <div className={`${size} rounded-2xl bg-gradient-to-tr from-primary to-blue-400 flex items-center justify-center shadow-md text-white font-black text-lg overflow-hidden flex-shrink-0 border-2 border-white`}>
      I
    </div>
  );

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
          <div className="flex flex-col h-full bg-white rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] overflow-hidden border border-slate-100">
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-md border-b border-slate-50 px-8 py-5 flex justify-between items-center z-10">
              <div className="flex items-center">
                {renderIrisAvatar()}
                <div className="ml-4">
                  <h2 className="text-lg font-black text-slate-900 tracking-tight">Iris</h2>
                  <span className="text-[10px] text-emerald-500 font-black flex items-center uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span> 在线
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-primary transition-all hover:bg-slate-50 rounded-xl"><i className="fa fa-search"></i></button>
                <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-primary transition-all hover:bg-slate-50 rounded-xl"><i className="fa fa-ellipsis-v"></i></button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-8 bg-gradient-to-b from-slate-50/40 to-white no-scrollbar">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'iris' && renderIrisAvatar("w-11 h-11")}
                  <div className={`max-w-[80%] ${msg.sender === 'user' ? 'order-1' : 'order-2'} ${msg.sender === 'iris' ? 'ml-4' : ''}`}>
                    <div className={`${msg.sender === 'user' 
                      ? 'bg-primary text-white rounded-3xl rounded-tr-none shadow-lg shadow-primary/20' 
                      : 'bg-white text-slate-800 rounded-3xl rounded-tl-none border border-slate-100 shadow-sm'} px-6 py-4`}>
                      <p className="text-[14px] leading-relaxed font-medium">{msg.text}</p>
                      {msg.customContent}
                      {msg.action && (
                        <button 
                          onClick={() => setCurrentView(msg.action!.target)}
                          className="mt-4 w-full bg-white/10 backdrop-blur-md text-inherit py-3 px-5 rounded-2xl border border-white/20 hover:bg-white/20 transition-all font-bold flex items-center justify-center text-xs shadow-sm group/btn"
                        >
                          {msg.action.label} 
                          <i className="fa fa-chevron-right ml-3 text-[10px] group-hover/btn:translate-x-1 transition-transform"></i>
                        </button>
                      )}
                      <div className={`text-[10px] mt-3 font-bold uppercase tracking-wider ${msg.sender === 'user' ? 'text-blue-100/60 text-right' : 'text-slate-300'}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                  {msg.sender === 'user' && (
                    <div className="w-11 h-11 bg-white rounded-2xl shadow-sm flex items-center justify-center ml-4 flex-shrink-0 border border-slate-100">
                      <i className="fa fa-user-circle text-slate-200 text-2xl"></i>
                    </div>
                  )}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Input & Quick Actions */}
            <div className="px-8 pb-8 pt-4 border-t border-slate-50 bg-white">
              <div className="flex flex-col gap-4">
                {/* Quick Actions */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
                  <button 
                    onClick={() => handleSendMessage('录音分析', '好的，为您获取到最近的录音对话列表，包含智能评分，请选择一条进行深度分析：', undefined, renderRecordingListInChat())}
                    className="whitespace-nowrap bg-slate-50 border border-slate-100 text-slate-600 px-5 py-2.5 rounded-2xl text-[11px] font-black hover:border-primary hover:text-primary hover:bg-white transition-all shadow-sm flex items-center gap-2 group active:scale-95"
                  >
                    <i className="fa fa-microphone-slash text-primary opacity-60 group-hover:opacity-100 transition-all"></i>录音分析
                  </button>
                  <button 
                    onClick={() => handleSendMessage('我要学习', '已为您推送专属学习计划，结合最新市场趋势和话术指南。', { label: '进入赋能培训', target: ViewType.TRAINING })}
                    className="whitespace-nowrap bg-slate-50 border border-slate-100 text-slate-600 px-5 py-2.5 rounded-2xl text-[11px] font-black hover:border-primary hover:text-primary hover:bg-white transition-all shadow-sm flex items-center gap-2 group active:scale-95"
                  >
                    <i className="fa fa-graduation-cap text-primary opacity-60 group-hover:opacity-100 transition-all"></i>我要学习
                  </button>
                  <button 
                    onClick={() => handleSendMessage('我要练习', '已为您推送专属练习计划，推荐尝试“高难度异议处理”场景。', { label: '进入练习考试', target: ViewType.PRACTICE })}
                    className="whitespace-nowrap bg-slate-50 border border-slate-100 text-slate-600 px-5 py-2.5 rounded-2xl text-[11px] font-black hover:border-primary hover:text-primary hover:bg-white transition-all shadow-sm flex items-center gap-2 group active:scale-95"
                  >
                    <i className="fa fa-trophy text-primary opacity-60 group-hover:opacity-100 transition-all"></i>我要练习
                  </button>
                </div>

                {/* Input Bar */}
                <div className="flex items-center gap-3">
                  <button className="w-12 h-12 rounded-2xl flex items-center justify-center text-slate-400 hover:text-primary hover:bg-slate-50 transition-all border border-slate-100">
                    <i className="fa fa-microphone text-lg"></i>
                  </button>
                  <div className="flex-1 relative">
                    <input 
                      type="text" 
                      placeholder="咨询销售技巧或分析客户..." 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-5 pr-12 py-3.5 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/30 transition-all placeholder:text-slate-400"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-slate-300 hover:text-primary transition-all">
                      <i className="fa fa-paperclip"></i>
                    </button>
                  </div>
                  <button className="bg-primary text-white w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-blue-600 transition-all shadow-xl shadow-primary/30 active:scale-95">
                    <i className="fa fa-paper-plane text-sm"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-full w-full bg-[#f8fafc] text-slate-800 font-sans p-6 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 flex-shrink-0 flex flex-col mr-6 bg-white/60 backdrop-blur-xl rounded-[2.5rem] border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        {/* Profile Card */}
        <div 
          onClick={() => setCurrentView(ViewType.PROFILE)}
          className="p-8 cursor-pointer group hover:bg-white transition-all border-b border-slate-50"
        >
          <div className="flex items-center">
            <div className="relative">
               <div className="p-1 rounded-2xl bg-gradient-to-tr from-primary/80 to-blue-300/80 shadow-md">
                  <img className="h-14 w-14 rounded-xl border-2 border-white shadow-sm group-hover:scale-105 transition-transform duration-500" src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" />
               </div>
               <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-4 border-white rounded-full shadow-sm"></div>
            </div>
            <div className="ml-4 overflow-hidden">
              <h3 className="text-base font-black text-slate-900 truncate group-hover:text-primary transition-colors">张明</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">中级销售</p>
            </div>
          </div>
        </div>

        {/* New Chat Button */}
        <div className="px-6 py-6">
          <button 
            onClick={startNewChat}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl text-sm font-black flex items-center justify-center shadow-2xl shadow-slate-900/10 hover:bg-slate-800 hover:-translate-y-0.5 transition-all active:scale-95"
          >
            <i className="fa fa-plus-circle mr-3 text-lg opacity-70"></i> 新建对话
          </button>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto px-4 no-scrollbar">
          <div className="flex items-center justify-between mb-4 px-4">
             <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.25em]">历史对话</h4>
             <button className="text-[10px] font-black text-primary hover:text-blue-600 transition-colors bg-blue-50 px-2 py-1 rounded-md">清除全部</button>
          </div>
          <div className="space-y-1.5 pb-10">
            {historyItems.map((item) => (
              <div 
                key={item.id} 
                className="p-4 rounded-2xl hover:bg-white cursor-pointer group flex items-center justify-between border border-transparent hover:border-slate-50 transition-all hover:shadow-sm"
              >
                <div className="flex items-center overflow-hidden">
                  <div className="w-8 h-8 rounded-xl bg-slate-50 group-hover:bg-blue-50 flex items-center justify-center mr-4 transition-colors">
                    <i className="fa fa-commenting-o text-slate-400 group-hover:text-primary text-sm"></i>
                  </div>
                  <span className="text-xs font-bold text-slate-600 truncate group-hover:text-slate-900 transition-colors">{item.title}</span>
                </div>
                <span className="text-[9px] font-black text-slate-300 group-hover:text-primary/60 whitespace-nowrap ml-3 uppercase">{item.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="p-6 border-t border-slate-50 bg-slate-50/30">
          <div className="flex justify-around items-center text-slate-400">
            <button className="w-10 h-10 flex items-center justify-center hover:text-primary hover:bg-white rounded-xl transition-all"><i className="fa fa-cog"></i></button>
            <button className="w-10 h-10 flex items-center justify-center hover:text-primary hover:bg-white rounded-xl transition-all relative">
              <i className="fa fa-bell-o"></i>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white shadow-sm"></span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center hover:text-primary hover:bg-white rounded-xl transition-all"><i className="fa fa-question-circle-o"></i></button>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 relative overflow-hidden">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
