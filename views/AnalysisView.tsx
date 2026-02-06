
import React, { useState, useEffect } from 'react';

interface Props {
  onBack: () => void;
  initialRecord?: any;
}

const AnalysisView: React.FC<Props> = ({ onBack, initialRecord }) => {
  const [selectedRecord, setSelectedRecord] = useState<any>(initialRecord || null);
  const [activeTab, setActiveTab] = useState<'insight' | 'transcript'>('insight');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  if (!selectedRecord) {
    return (
      <div className="h-full flex flex-col items-center justify-center">
         <div className="text-center bg-white p-12 rounded-[3rem] shadow-xl border border-slate-50 max-w-sm">
            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <i className="fa fa-microphone-slash text-4xl text-slate-200"></i>
            </div>
            <h2 className="text-2xl font-black text-slate-900">暂无分析记录</h2>
            <p className="text-sm text-slate-400 mt-4 leading-relaxed font-medium">请在对话界面选择录音对话，Iris 将为您生成深度多维度的分析报告。</p>
            <button onClick={onBack} className="mt-10 px-8 py-4 bg-primary text-white rounded-2xl text-sm font-black shadow-xl shadow-primary/20 transition-all active:scale-95 hover:bg-blue-600">返回对话列表</button>
         </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="group flex items-center text-slate-500 hover:text-primary font-black transition-all bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-slate-100 active:scale-95">
          <i className="fa fa-chevron-left mr-3 group-hover:-translate-x-1 transition-transform"></i> 返回对话
        </button>
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 shadow-inner">
              <i className="fa fa-clock-o text-slate-300 text-xs"></i>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">报告时间：{selectedRecord.date}</span>
           </div>
           <button className="w-10 h-10 bg-white rounded-2xl border border-slate-100 text-slate-400 hover:text-primary transition-all shadow-sm active:scale-90 flex items-center justify-center"><i className="fa fa-share-alt"></i></button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex gap-10">
        {/* Left Detail Panel */}
        <div className="flex-1 overflow-y-auto pr-4 no-scrollbar space-y-8 pb-10">
          {/* Audio Player Card */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl shadow-slate-900/10 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-5">
                <i className="fa fa-volume-up text-white text-9xl absolute -top-10 -right-10"></i>
             </div>
             
             <div className="flex flex-col md:flex-row items-center gap-8 mb-10 relative z-10">
                <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center text-white text-2xl shadow-2xl shadow-primary/40 group-hover:scale-105 transition-transform duration-500 cursor-pointer active:scale-95">
                   <i className="fa fa-play ml-1"></i>
                </div>
                <div className="flex-1 text-center md:text-left">
                   <div className="flex items-center justify-center md:justify-start gap-3">
                      <h3 className="text-xl font-black text-white">{selectedRecord.title}</h3>
                      <span className="px-2 py-0.5 bg-white/10 text-white/50 text-[9px] font-black rounded border border-white/10 uppercase tracking-widest">高清录音</span>
                   </div>
                   <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2">Recording Duration: {selectedRecord.duration}</p>
                </div>
                <div className="flex items-center gap-3 bg-white/5 p-1 rounded-xl border border-white/10 backdrop-blur-md">
                   {[0.5, 1, 1.5, 2].map(speed => (
                     <button 
                       key={speed}
                       onClick={() => setPlaybackSpeed(speed)}
                       className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${playbackSpeed === speed ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
                     >
                       {speed}x
                     </button>
                   ))}
                </div>
             </div>
             
             {/* Waveform Visualization */}
             <div className="relative z-10">
                <div className="w-full h-16 bg-white/5 rounded-2xl relative overflow-hidden flex items-center gap-1.5 px-4">
                    {Array.from({length: 60}).map((_, i) => {
                      const height = Math.random() * 70 + 10;
                      const active = i < 20;
                      return (
                        <div 
                          key={i} 
                          className={`flex-1 rounded-full transition-all duration-500 ${active ? 'bg-primary' : 'bg-white/20'}`} 
                          style={{ height: `${height}%` }}
                        ></div>
                      );
                    })}
                    <div className="absolute top-0 bottom-0 left-[33%] w-[2px] bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] z-10"></div>
                </div>
                <div className="flex justify-between mt-4 text-[10px] font-black text-slate-500 tracking-widest px-1">
                    <span>08:12 / {selectedRecord.duration}</span>
                    <span className="text-primary">正在播放阶段：价格博弈</span>
                </div>
             </div>
          </div>

          {/* Analysis Content Tab */}
          <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-50 flex flex-col">
             <div className="flex bg-slate-50/50 p-2">
                <button 
                  onClick={() => setActiveTab('insight')}
                  className={`flex-1 py-4 text-xs font-black rounded-2xl transition-all ${activeTab === 'insight' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <i className="fa fa-lightbulb-o mr-2"></i>智能洞察分析
                </button>
                <button 
                  onClick={() => setActiveTab('transcript')}
                  className={`flex-1 py-4 text-xs font-black rounded-2xl transition-all ${activeTab === 'transcript' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <i className="fa fa-file-text-o mr-2"></i>完整文字转写
                </button>
             </div>

             <div className="p-10">
                {activeTab === 'insight' ? (
                  <div className="space-y-12">
                     {/* Customer Persona */}
                     <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                        <div>
                           <div className="flex items-center gap-3 mb-6">
                              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center text-sm shadow-sm border border-purple-100">
                                 <i className="fa fa-user-o"></i>
                              </div>
                              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">客户画像深度分析</h4>
                           </div>
                           <div className="p-8 bg-slate-50/50 rounded-3xl border border-slate-100 relative overflow-hidden group">
                              <div className="flex items-center gap-3 mb-5">
                                 <span className="px-4 py-1.5 bg-blue-100 text-primary text-[10px] font-black rounded-xl shadow-sm border border-blue-200/50">理性决策型</span>
                                 <span className="px-4 py-1.5 bg-purple-100 text-purple-600 text-[10px] font-black rounded-xl shadow-sm border border-purple-200/50">高材质敏感</span>
                              </div>
                              <p className="text-[13px] text-slate-600 leading-relaxed font-medium">客户李女士对环保标准和实木纹理有极高专业度，在对话中 4 次质疑品牌溢价，表现出追求“长期主义价值”的典型理性消费者特征。</p>
                           </div>
                        </div>
                        <div>
                           <div className="flex items-center gap-3 mb-6">
                              <div className="w-8 h-8 rounded-xl bg-blue-50 text-primary flex items-center justify-center text-sm shadow-sm border border-blue-100">
                                 <i className="fa fa-question"></i>
                              </div>
                              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">对话核心诉求/异议</h4>
                           </div>
                           <ul className="grid grid-cols-1 gap-3">
                              {[
                                { q: '实木家具的甲醛实测报告？', type: '环保' },
                                { q: '送货安装是否包含旧家具处理？', type: '服务' },
                                { q: '北方气候下的实木防开裂质保？', type: '质量' }
                              ].map((item, i) => (
                                <li key={i} className="text-xs font-bold text-slate-700 flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-50 hover:border-primary/20 transition-all group">
                                   <div className="flex items-center gap-3">
                                      <i className="fa fa-check-circle text-emerald-400 group-hover:scale-110 transition-transform"></i>
                                      <span>{item.q}</span>
                                   </div>
                                   <span className="text-[9px] font-black text-slate-300 uppercase group-hover:text-primary transition-colors">{item.type}</span>
                                </li>
                              ))}
                           </ul>
                        </div>
                     </div>

                     {/* Process Breakdown */}
                     <div>
                        <div className="flex items-center gap-3 mb-8">
                           <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-sm shadow-sm border border-emerald-100">
                              <i className="fa fa-tasks"></i>
                           </div>
                           <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">销售环节表现评分</h4>
                        </div>
                        <div className="grid grid-cols-3 gap-6 mb-10">
                           {[
                              { label: '需求挖掘', val: '4.8', color: 'text-emerald-500', bg: 'bg-emerald-50/50' },
                              { label: '产品演示', val: '4.2', color: 'text-primary', bg: 'bg-blue-50/50' },
                              { label: '报价博弈', val: '3.5', color: 'text-orange-500', bg: 'bg-orange-50/50' },
                           ].map(p => (
                              <div key={p.label} className={`${p.bg} border border-slate-100 rounded-[2rem] p-6 text-center shadow-inner group hover:bg-white hover:shadow-md transition-all`}>
                                 <p className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">{p.label}</p>
                                 <p className={`text-3xl font-black ${p.color} tracking-tighter`}>{p.val}</p>
                                 <div className="mt-3 flex justify-center">
                                    <div className="w-12 h-1 bg-slate-100 rounded-full overflow-hidden">
                                       <div className={`h-full ${p.color.replace('text', 'bg')} transition-all duration-1000`} style={{ width: `${(Number(p.val)/5)*100}%` }}></div>
                                    </div>
                                 </div>
                              </div>
                           ))}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                           <div className="space-y-5">
                              <h5 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em] ml-2 flex items-center gap-2">
                                <span className="w-1 h-3 bg-emerald-500 rounded-full"></span> 亮点反馈
                              </h5>
                              <div className="p-8 bg-emerald-50/40 rounded-[2.5rem] border border-emerald-100 text-[13px] text-slate-700 leading-relaxed font-medium relative group shadow-sm">
                                 <i className="fa fa-quote-left absolute top-4 left-4 text-emerald-200 text-2xl opacity-40"></i>
                                 在客户提到孩子过敏史时，极其敏锐地切入环保痛点，通过具象化的“五层木蜡油工艺”讲解，成功转化了客户对价格的焦虑为对品质的认可。
                              </div>
                           </div>
                           <div className="space-y-5">
                              <h5 className="text-[10px] font-black text-red-500 uppercase tracking-[0.3em] ml-2 flex items-center gap-2">
                                <span className="w-1 h-3 bg-red-500 rounded-full"></span> 待进阶点
                              </h5>
                              <div className="p-8 bg-red-50/40 rounded-[2.5rem] border border-red-100 text-[13px] text-slate-700 leading-relaxed font-medium relative group shadow-sm">
                                 <i className="fa fa-quote-left absolute top-4 left-4 text-red-200 text-2xl opacity-40"></i>
                                 在报价博弈环节，过早亮出底线折扣，未能在让步前通过“服务捆绑”或“增值赠品”来缓冲价格冲击，导致后续谈单空间极度收窄，建议复习《价格心理学》。
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                ) : (
                  <div className="space-y-8 max-h-[600px] overflow-y-auto pr-6 no-scrollbar">
                     {[
                        { time: '00:15', speaker: '销售', text: '李女士您好，很高兴再次见到您。上次您看中的那套实木沙发，今天刚好到了现货，可以带您近距离感受一下质感。', type: 'opening' },
                        { time: '01:05', speaker: '客户', text: '我看了一下，样子还可以，但是这种木头真的像你们说的那么耐用吗？我家之前的那个没两年就开裂了。', type: 'objection' },
                        { time: '01:25', speaker: '销售', text: '非常理解您的担心。开裂通常是由于含水率控制不当。我们这款采用的是德国进口的恒温烘干技术，将含水率锁定在8%以内...', type: 'handling' },
                     ].map((item, idx) => (
                        <div key={idx} className="flex gap-6 group">
                           <span className="text-[10px] font-black text-slate-300 w-12 flex-shrink-0 mt-1.5 tracking-tighter uppercase">{item.time}</span>
                           <div className={`flex-1 p-5 rounded-2xl border ${item.speaker === '销售' ? 'bg-blue-50/30 border-blue-50' : 'bg-slate-50 border-slate-100'}`}>
                              <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${item.speaker === '销售' ? 'text-primary' : 'text-purple-600'}`}>
                                {item.speaker} {item.type && <span className="ml-2 font-medium opacity-40 text-slate-400">[{item.type}]</span>}
                              </span>
                              <p className="text-[14px] text-slate-700 leading-relaxed mt-2 font-medium">{item.text}</p>
                           </div>
                        </div>
                     ))}
                  </div>
                )}
             </div>
          </div>
        </div>

        {/* Right Score Panel */}
        <div className="w-80 flex-shrink-0 space-y-8">
           <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-50 text-center relative overflow-hidden group">
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-10">对话综合效能评分</h4>
              <div className="relative inline-block group-hover:scale-105 transition-transform duration-700">
                 <svg className="w-40 h-40 transform -rotate-90">
                    <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                    <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={464.7} strokeDashoffset={464.7 * (1 - 0.92)} className="text-primary drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]" strokeLinecap="round" />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-black text-slate-900 tracking-tighter leading-none">92</span>
                    <span className="text-[10px] font-black text-emerald-500 uppercase mt-2 tracking-widest bg-emerald-50 px-3 py-1 rounded-lg">卓越表现</span>
                 </div>
              </div>
              <div className="mt-10 p-6 bg-emerald-50 rounded-3xl border border-emerald-100/50 shadow-inner">
                 <p className="text-xs font-black text-emerald-700">超出 95% 同级顾问</p>
                 <p className="text-[10px] text-emerald-600 mt-2 font-medium leading-relaxed">您的表现非常专业，尤其在异议处理上的应变能力堪称典范。</p>
              </div>
           </div>

           <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-50">
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                <i className="fa fa-magic text-primary"></i> AI 智能提升建议
              </h4>
              <ul className="space-y-5">
                 {[
                    { icon: 'fa-book', text: '建议复习《价格心理学》第3章：锚点效应', tag: '话术' },
                    { icon: 'fa-play-circle', text: '观看金牌话术：关于实木开裂的化解技巧', tag: '视频' },
                    { icon: 'fa-trophy', text: '完成一次 AI 模拟：应对极限砍价场景', tag: '练习' }
                 ].map((rec, i) => (
                    <li key={i} className="flex gap-4 text-xs font-bold text-slate-700 items-start group cursor-pointer hover:bg-slate-50 p-3 -mx-3 rounded-2xl transition-all">
                       <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-primary group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-slate-100">
                          <i className={`fa ${rec.icon}`}></i>
                       </div>
                       <div className="flex-1">
                          <span className="leading-relaxed group-hover:text-primary transition-colors">{rec.text}</span>
                          <span className="block mt-1 text-[9px] font-black text-slate-300 uppercase tracking-widest">{rec.tag}</span>
                       </div>
                    </li>
                 ))}
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;
