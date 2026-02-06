
import React from 'react';

interface Props {
  onBack: () => void;
}

const PracticeView: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="group flex items-center text-slate-500 hover:text-primary font-black transition-all bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-slate-100 active:scale-95">
          <i className="fa fa-arrow-left mr-3 group-hover:-translate-x-1 transition-transform"></i> 返回对话
        </button>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">练习与考试</h1>
        <div className="w-32"></div>
      </div>

      <div className="flex-1 overflow-y-auto pr-4 space-y-10 no-scrollbar pb-10">
        {/* Upcoming Exam */}
        <div className="bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl shadow-slate-900/20 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
             <i className="fa fa-calendar-check-o text-white text-[10rem] absolute -top-10 -right-10"></i>
           </div>
           
           <div className="relative z-10">
             <div className="flex items-center justify-between mb-8">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white backdrop-blur-md border border-white/20">
                    <i className="fa fa-clock-o text-xl"></i>
                 </div>
                 <h2 className="text-xl font-black text-white">即将进行的考试</h2>
               </div>
               <span className="px-5 py-2 bg-red-500 text-white text-[11px] font-black rounded-2xl shadow-lg shadow-red-500/30 animate-pulse tracking-widest uppercase">3天后截止</span>
             </div>
             
             <div className="p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md flex flex-col md:flex-row gap-8 items-center">
               <div className="flex-1">
                 <h3 className="text-xl font-black text-white">2024年度销售技能认证考试 (中级)</h3>
                 <p className="text-sm text-slate-400 mt-2 font-medium">涵盖：话术运用、产品知识、商务礼仪、异议处理策略</p>
                 <div className="mt-8 flex flex-wrap gap-8 text-[11px] font-black text-slate-300 uppercase tracking-wider">
                   <div className="flex items-center gap-3"><i className="fa fa-calendar text-primary"></i> 01-20 14:00</div>
                   <div className="flex items-center gap-3"><i className="fa fa-hourglass-end text-primary"></i> 90分钟</div>
                   <div className="flex items-center gap-3"><i className="fa fa-list-ol text-primary"></i> 50道试题</div>
                 </div>
               </div>
               <button className="px-10 py-4 bg-primary text-white rounded-2xl text-sm font-black shadow-2xl shadow-primary/40 hover:bg-blue-600 hover:-translate-y-1 transition-all active:scale-95 whitespace-nowrap">
                 立即报名参加
               </button>
             </div>
           </div>
        </div>

        {/* AI Sparring Scenarios */}
        <section>
          <div className="flex items-center justify-between mb-8 px-2">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.25em]">AI 智能模拟陪练</h2>
            <button className="text-[10px] font-black text-primary hover:underline">查看更多场景</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: '价格异议处理', level: '中级', time: '15min', tag: '热门', icon: 'fa-money', color: 'bg-blue-50 text-blue-500' },
              { title: '客户需求挖掘', level: '初级', time: '20min', tag: '推荐', icon: 'fa-search', color: 'bg-emerald-50 text-emerald-500' },
              { title: '高端家具演示', level: '高级', time: '25min', tag: '新课', icon: 'fa-home', color: 'bg-indigo-50 text-indigo-500' },
            ].map(p => (
              <div key={p.title} className="bg-white rounded-[2.5rem] shadow-sm border border-slate-50 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col">
                <div className="p-8 pb-4 flex justify-between items-start">
                  <div className={`w-14 h-14 ${p.color} rounded-2xl flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                    <i className={`fa ${p.icon}`}></i>
                  </div>
                  <span className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-black rounded-lg group-hover:bg-primary group-hover:text-white transition-all uppercase tracking-widest">{p.tag}</span>
                </div>
                <div className="px-8 pb-8 pt-4 flex-1 flex flex-col">
                  <h3 className="font-black text-slate-900 text-lg mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                  <div className="flex items-center gap-5 text-[10px] font-black text-slate-300 uppercase tracking-widest mb-8">
                    <span className="flex items-center gap-2"><i className="fa fa-signal text-primary"></i>{p.level}</span>
                    <span className="flex items-center gap-2"><i className="fa fa-clock-o text-primary"></i>{p.time}</span>
                  </div>
                  <button className="w-full bg-slate-50 text-slate-900 py-4 rounded-2xl text-[11px] font-black hover:bg-primary hover:text-white transition-all shadow-sm border border-transparent hover:border-primary/20">
                    开启 AI 实战陪练
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* History Results */}
        <section>
           <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-8 px-2">历史考试与测试成绩</h2>
           <div className="bg-white rounded-[2rem] p-4 shadow-sm border border-slate-50 space-y-1">
             {[
               { title: '2024年第一季度产品知识测试', score: 92, status: 'pass', date: '2024-01-10', type: '认证考' },
               { title: '初级销售金牌话术达标考', score: 85, status: 'pass', date: '2023-12-25', type: '周测' },
             ].map((r, i) => (
               <div key={r.title} className={`flex items-center justify-between p-5 hover:bg-slate-50/50 rounded-2xl transition-all cursor-pointer group ${i !== 0 ? 'border-t border-slate-50' : ''}`}>
                 <div className="flex items-center gap-5">
                   <div className="w-12 h-12 rounded-2xl bg-slate-50 group-hover:bg-white flex items-center justify-center text-slate-400 group-hover:text-emerald-500 transition-all shadow-sm group-hover:shadow-md">
                     <i className="fa fa-file-text-o text-lg"></i>
                   </div>
                   <div>
                     <div className="flex items-center gap-3">
                        <h4 className="text-[15px] font-black text-slate-900 group-hover:text-primary transition-colors">{r.title}</h4>
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-400 text-[9px] font-black rounded uppercase">{r.type}</span>
                     </div>
                     <p className="text-[10px] font-black text-slate-300 uppercase mt-1 tracking-widest">{r.date}</p>
                   </div>
                 </div>
                 <div className="text-right flex items-center gap-8">
                   <div className="hidden sm:block">
                     <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-lg">合格 (Passed)</span>
                   </div>
                   <div className="flex flex-col items-end">
                     <p className="text-2xl font-black text-emerald-600 tracking-tighter group-hover:scale-110 transition-transform">{r.score}<span className="text-xs ml-0.5">分</span></p>
                     <i className="fa fa-chevron-right text-slate-200 text-[10px] mt-1 group-hover:text-primary transition-colors"></i>
                   </div>
                 </div>
               </div>
             ))}
           </div>
        </section>
      </div>
    </div>
  );
};

export default PracticeView;
