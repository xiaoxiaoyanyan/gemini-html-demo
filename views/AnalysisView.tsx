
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
         <div className="text-center bg-white p-10 rounded-3xl shadow-sm border">
            <i className="fa fa-microphone-slash text-5xl text-gray-100 mb-4"></i>
            <h2 className="text-xl font-black text-gray-900">暂无录音记录</h2>
            <p className="text-xs text-gray-400 mt-2">请从对话页面选择录音进行分析</p>
            <button onClick={onBack} className="mt-6 px-6 py-2 bg-primary text-white rounded-xl text-xs font-bold shadow-lg shadow-primary/20 transition-all active:scale-95">返回对话</button>
         </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="group flex items-center text-gray-400 hover:text-primary font-bold transition-all bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
          <i className="fa fa-chevron-left mr-2 group-hover:-translate-x-1 transition-transform"></i> 返回对话
        </button>
        <div className="flex items-center gap-3">
           <span className="text-xs font-bold text-gray-400">分析生成时间：{selectedRecord.date}</span>
           <button className="p-2 bg-white rounded-xl border border-gray-100 text-gray-400 hover:text-primary transition-all shadow-sm"><i className="fa fa-share-alt"></i></button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex gap-8">
        {/* Left Detail Panel */}
        <div className="flex-1 overflow-y-auto pr-2 no-scrollbar space-y-6">
          {/* Audio Player Card */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50">
             <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white text-xl shadow-lg shadow-primary/20">
                   <i className="fa fa-play"></i>
                </div>
                <div className="flex-1">
                   <h3 className="text-sm font-black text-gray-900">{selectedRecord.title}</h3>
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Recording Segment: 00:00 - {selectedRecord.duration}</p>
                </div>
                <select 
                  className="bg-gray-50 text-[10px] font-bold px-3 py-1.5 rounded-lg border-none focus:ring-0 cursor-pointer"
                  value={playbackSpeed}
                  onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
                >
                  <option value={0.5}>0.5x</option>
                  <option value={1}>1.0x</option>
                  <option value={1.25}>1.25x</option>
                  <option value={1.5}>1.5x</option>
                  <option value={2}>2.0x</option>
                </select>
             </div>
             
             {/* Waveform Mockup */}
             <div className="w-full h-12 bg-gray-50 rounded-xl relative overflow-hidden flex items-end gap-1 px-2 pb-2">
                {Array.from({length: 40}).map((_, i) => (
                  <div key={i} className="flex-1 bg-primary/20 rounded-full" style={{ height: `${Math.random() * 80 + 20}%` }}></div>
                ))}
                <div className="absolute top-0 left-0 h-full w-1/3 bg-primary/10 border-r-2 border-primary"></div>
             </div>
             <div className="flex justify-between mt-2 text-[9px] font-bold text-gray-400">
                <span>08:12</span>
                <span>{selectedRecord.duration}</span>
             </div>
          </div>

          {/* Analysis Content Tab */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-50 flex flex-col">
             <div className="flex border-b">
                <button 
                  onClick={() => setActiveTab('insight')}
                  className={`flex-1 py-4 text-xs font-black transition-all ${activeTab === 'insight' ? 'text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  智能洞察
                </button>
                <button 
                  onClick={() => setActiveTab('transcript')}
                  className={`flex-1 py-4 text-xs font-black transition-all ${activeTab === 'transcript' ? 'text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  转写文字
                </button>
             </div>

             <div className="p-8">
                {activeTab === 'insight' ? (
                  <div className="space-y-8">
                     {/* Customer Persona */}
                     <div className="grid grid-cols-2 gap-8">
                        <div>
                           <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">客户画像分析</h4>
                           <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                              <div className="flex items-center gap-3 mb-3">
                                 <span className="px-2 py-0.5 bg-blue-100 text-primary text-[9px] font-black rounded">理性决策型</span>
                                 <span className="px-2 py-0.5 bg-purple-100 text-purple-600 text-[9px] font-black rounded">关注材质</span>
                              </div>
                              <p className="text-xs text-gray-600 leading-relaxed">客户李女士对环保和实木纹理有极高敏感度，表现出对品牌溢价的质疑，属于价格敏感但追求长期价值的类型。</p>
                           </div>
                        </div>
                        <div>
                           <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">核心问题汇总</h4>
                           <ul className="space-y-2">
                              {['实木家具的甲醛检测报告？', '送货安装是否包含旧家具处理？', '质保期限是否包含自然开裂？'].map(q => (
                                <li key={q} className="text-xs text-gray-700 flex items-start gap-2">
                                   <i className="fa fa-question-circle-o text-primary mt-0.5"></i> {q}
                                </li>
                              ))}
                           </ul>
                        </div>
                     </div>

                     {/* Process Breakdown */}
                     <div>
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">销售环节拆解表现</h4>
                        <div className="grid grid-cols-3 gap-4 mb-6">
                           {[
                              { label: '需求挖掘', val: '4.8', color: 'text-green-500' },
                              { label: '产品介绍', val: '4.2', color: 'text-primary' },
                              { label: '报价策略', val: '3.5', color: 'text-yellow-500' },
                           ].map(p => (
                              <div key={p.label} className="p-4 bg-white border border-gray-100 rounded-2xl text-center shadow-sm">
                                 <p className="text-[10px] font-bold text-gray-400 mb-1">{p.label}</p>
                                 <p className={`text-xl font-black ${p.color}`}>{p.val}</p>
                              </div>
                           ))}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-6">
                           <div className="space-y-4">
                              <h5 className="text-[10px] font-black text-green-600 uppercase">亮点 (Advantage)</h5>
                              <div className="p-4 bg-green-50 rounded-2xl text-xs text-gray-700 leading-relaxed">
                                 在客户提到孩子过敏时，敏锐抓住了环保需求，通过讲解木材处理工艺成功建立了专业度。
                              </div>
                           </div>
                           <div className="space-y-4">
                              <h5 className="text-[10px] font-black text-red-600 uppercase">不足 (Weakness)</h5>
                              <div className="p-4 bg-red-50 rounded-2xl text-xs text-gray-700 leading-relaxed">
                                 报价阶段过于直接，未能在价格让步前先提出附加价值（如赠送保养券），导致后续谈判空间受限。
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                ) : (
                  <div className="space-y-6 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar text-sm">
                     {[
                        { time: '00:15', speaker: 'Sales', text: '李女士您好，很高兴再次见到您。上次您看中的那套实木沙发，今天刚好到了现货，可以带您近距离感受一下质感。' },
                        { time: '01:05', speaker: 'Customer', text: '我看了一下，样子还可以，但是这种木头真的像你们说的那么耐用吗？我家之前的那个没两年就开裂了。' },
                        { time: '01:25', speaker: 'Sales', text: '非常理解您的担心。开裂通常是由于含水率控制不当。我们这款采用的是德国进口的恒温烘干技术...' },
                     ].map((item, idx) => (
                        <div key={idx} className="flex gap-4">
                           <span className="text-[10px] font-black text-gray-300 w-10 flex-shrink-0 mt-1">{item.time}</span>
                           <div>
                              <span className={`text-[10px] font-black uppercase tracking-widest ${item.speaker === 'Sales' ? 'text-primary' : 'text-purple-600'}`}>{item.speaker}:</span>
                              <p className="text-gray-700 leading-relaxed mt-1">{item.text}</p>
                           </div>
                        </div>
                     ))}
                  </div>
                )}
             </div>
          </div>
        </div>

        {/* Right Score Panel */}
        <div className="w-80 flex-shrink-0 space-y-6">
           <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-50 text-center">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">本次对话综合分</h4>
              <div className="relative inline-block">
                 <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-100" />
                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={364.4} strokeDashoffset={364.4 * (1 - 0.92)} className="text-primary" />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-gray-900 leading-none">92</span>
                    <span className="text-[10px] font-black text-gray-400 uppercase mt-1">Excellent</span>
                 </div>
              </div>
              <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-100">
                 <p className="text-xs font-bold text-green-700">表现优异！</p>
                 <p className="text-[10px] text-green-600 mt-1">超过了 95% 的同期初级顾问</p>
              </div>
           </div>

           <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">AI 提升建议</h4>
              <ul className="space-y-4">
                 {[
                    { icon: 'fa-book', text: '建议复习《价格心理学》第3章' },
                    { icon: 'fa-play-circle', text: '观看金牌话术：关于开裂的异议处理' },
                    { icon: 'fa-trophy', text: '去完成一次 AI 陪练：极限砍价场景' }
                 ].map((rec, i) => (
                    <li key={i} className="flex gap-3 text-xs text-gray-700 items-start group cursor-pointer hover:text-primary transition-colors">
                       <i className={`fa ${rec.icon} mt-0.5 text-primary/40 group-hover:text-primary transition-colors`}></i>
                       <span>{rec.text}</span>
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
