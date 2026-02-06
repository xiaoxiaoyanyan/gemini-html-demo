
import React from 'react';

interface Props {
  onBack: () => void;
}

const ProfileView: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="group flex items-center text-slate-500 hover:text-primary font-black transition-all bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-slate-100 active:scale-95">
          <i className="fa fa-chevron-left mr-3 group-hover:-translate-x-1 transition-transform"></i> 返回对话
        </button>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">个人中心</h1>
        <div className="w-32"></div>
      </div>

      <div className="flex-1 overflow-y-auto pr-4 space-y-8 no-scrollbar pb-10">
        {/* User Card */}
        <div className="bg-white rounded-[2rem] p-8 shadow-[0_15px_50px_-10px_rgba(0,0,0,0.04)] border border-slate-50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:rotate-12 transition-transform duration-700">
            <i className="fa fa-id-card-o text-slate-900 text-[12rem] absolute -top-10 -right-10"></i>
          </div>
          
          <div className="flex items-start relative z-10">
            <div className="p-1.5 rounded-[2rem] bg-gradient-to-tr from-primary to-blue-300 shadow-xl shadow-primary/20">
              <img className="h-28 w-28 rounded-[1.75rem] border-4 border-white object-cover" src="https://randomuser.me/api/portraits/men/32.jpg" alt="头像" />
            </div>
            <div className="ml-10 flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-black text-slate-900">张明</h2>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mt-2">销售顾问 | 中级销售</p>
                  <div className="mt-6 flex gap-3">
                    <span className="px-4 py-1.5 bg-blue-50 text-primary text-[11px] font-black rounded-xl shadow-sm border border-blue-100/50">销售一部</span>
                    <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 text-[11px] font-black rounded-xl shadow-sm border border-emerald-100/50">入职 365 天</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="bg-slate-50/80 backdrop-blur-md p-6 rounded-3xl border border-slate-100 shadow-inner">
                    <div className="flex items-center justify-end">
                      <div className="flex text-yellow-400 text-xs gap-0.5">
                        <i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star-half-o"></i><i className="fa fa-star-o"></i>
                      </div>
                      <span className="ml-3 text-2xl font-black text-slate-900 leading-none tracking-tighter">3.5</span>
                    </div>
                    <div className="text-[10px] font-black text-slate-400 mt-3 uppercase tracking-widest">月度绩效总评分</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 grid grid-cols-4 gap-6">
            {[
              { label: '完成录音', val: '128', icon: 'fa-microphone', color: 'text-blue-500' },
              { label: '学习进度', val: '85%', icon: 'fa-book', color: 'text-indigo-500' },
              { label: '通过考评', val: '12', icon: 'fa-check-square', color: 'text-emerald-500' },
              { label: '技能认证', val: '3', icon: 'fa-certificate', color: 'text-orange-500' },
            ].map(stat => (
              <div key={stat.label} className="text-center p-6 bg-slate-50/30 rounded-3xl border border-slate-100/50 hover:bg-white hover:shadow-md transition-all cursor-default">
                <div className={`w-10 h-10 ${stat.color} bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-3 border border-slate-50`}>
                  <i className={`fa ${stat.icon}`}></i>
                </div>
                <p className="text-2xl font-black text-slate-900 tracking-tighter">{stat.val}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase mt-2 tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Roadmap */}
        <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-slate-50">
          <div className="flex justify-between items-center mb-12">
             <h2 className="text-xl font-black text-slate-900 tracking-tight">我的进阶之路</h2>
             <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-2xl border border-blue-100/50 shadow-sm">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                <span className="text-[11px] font-black text-primary uppercase tracking-wider">当前等级：中级销售</span>
             </div>
          </div>
          
          <div className="flex justify-between items-start relative mb-16 px-4">
            <div className="absolute top-11 left-12 right-12 h-1 bg-slate-100 z-0"></div>
            {[
              { step: 1, label: '初级销售', status: 'completed' },
              { step: 2, label: '中级销售', status: 'active' },
              { step: 3, label: '高级销售', status: 'pending' },
              { step: 4, label: '销售专家', status: 'pending' },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center relative z-10">
                <div className={`w-22 h-22 rounded-[2.5rem] flex items-center justify-center text-white font-black shadow-xl transition-all duration-500 ${
                  s.status === 'completed' ? 'bg-emerald-500 scale-90 rotate-3 shadow-emerald-500/20' : s.status === 'active' ? 'bg-primary scale-110 shadow-primary/30 border-4 border-white' : 'bg-slate-100 text-slate-300'
                }`}>
                  {s.status === 'completed' ? <i className="fa fa-check text-2xl"></i> : <span className="text-2xl">{s.step}</span>}
                </div>
                <h3 className={`mt-6 text-xs font-black tracking-tight ${s.status === 'active' ? 'text-primary' : 'text-slate-900'}`}>{s.label}</h3>
                {s.status === 'active' && <div className="mt-2 w-1.5 h-1.5 bg-primary rounded-full"></div>}
              </div>
            ))}
          </div>

          {/* Advancement Details Section */}
          <div className="mt-8 p-8 bg-slate-50/50 rounded-[2rem] border border-slate-100">
             <div className="flex items-center gap-5 mb-8">
                <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-slate-900/10">
                   <i className="fa fa-rocket text-xl"></i>
                </div>
                <div>
                   <h3 className="text-base font-black text-slate-900">距离晋升 [高级销售] 还需完成：</h3>
                   <p className="text-xs text-slate-400 mt-1.5 font-medium">目前的进阶速度处于团队前列，加油！</p>
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                   <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">核心技能掌握</h4>
                   {[
                      { name: '复杂价格异议处理', status: '85%', done: false },
                      { name: 'SPIN 深度提问技巧', status: '100%', done: true },
                      { name: '多方谈判协调', status: '40%', done: false }
                   ].map(skill => (
                      <div key={skill.name} className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-50 group hover:border-primary/20 transition-all">
                         <div className="flex items-center gap-3">
                            <div className={`w-1.5 h-1.5 rounded-full ${skill.done ? 'bg-emerald-500' : 'bg-primary'}`}></div>
                            <span className="text-[13px] font-bold text-slate-700">{skill.name}</span>
                         </div>
                         <div className="flex items-center gap-3">
                            <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                               <div className={`h-full ${skill.done ? 'bg-emerald-500' : 'bg-primary'} transition-all duration-1000`} style={{ width: skill.status }}></div>
                            </div>
                            <span className={`text-[10px] font-black w-8 text-right ${skill.done ? 'text-emerald-500' : 'text-primary'}`}>{skill.status}</span>
                         </div>
                      </div>
                   ))}
                </div>
                <div className="space-y-4">
                   <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">关键任务挑战</h4>
                   {[
                      { task: '完成 5 场 AI 高难度模拟陪练', progress: '3/5', icon: 'fa-gamepad' },
                      { task: '实战录音综合评分 90+ 连续三次', progress: '1/3', icon: 'fa-star' },
                      { task: '完成《家具设计风格》深度课程', progress: '已完成', icon: 'fa-graduation-cap' }
                   ].map(task => (
                      <div key={task.task} className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-50 group hover:border-primary/20 transition-all">
                         <div className="flex items-center gap-3">
                            <i className={`fa ${task.icon} text-slate-300 group-hover:text-primary transition-colors text-xs`}></i>
                            <span className="text-[13px] font-bold text-slate-700">{task.task}</span>
                         </div>
                         <span className={`text-[10px] font-black px-3 py-1 rounded-lg ${task.progress === '已完成' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>{task.progress}</span>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
