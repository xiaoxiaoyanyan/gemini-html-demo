
import React from 'react';

interface Props {
  onBack: () => void;
}

const ProfileView: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="group flex items-center text-gray-400 hover:text-primary font-bold transition-all bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
          <i className="fa fa-chevron-left mr-2 group-hover:-translate-x-1 transition-transform"></i> 返回对话
        </button>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">个人中心</h1>
        <div className="w-24"></div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-8 no-scrollbar">
        {/* User Card */}
        <div className="bg-white rounded-2xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8">
            <i className="fa fa-id-card-o text-gray-50 text-8xl absolute top-0 right-0 -mr-4 -mt-4"></i>
          </div>
          <div className="flex items-center relative z-10">
            <div className="p-1.5 rounded-3xl bg-gradient-to-tr from-primary to-blue-300">
              <img className="h-24 w-24 rounded-2xl border-4 border-white shadow-xl" src="https://randomuser.me/api/portraits/men/32.jpg" alt="Avatar" />
            </div>
            <div className="ml-8 flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">张明</h2>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">销售顾问 | Junior Advisor</p>
                  <div className="mt-4 flex space-x-2">
                    <span className="px-3 py-1 bg-blue-50 text-primary text-[10px] font-black rounded-full shadow-sm">销售一部</span>
                    <span className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black rounded-full shadow-sm">入职 365 天</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10">
                    <div className="flex items-center justify-end">
                      <div className="flex text-yellow-400 text-xs">
                        <i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star-half-o"></i><i className="fa fa-star-o"></i>
                      </div>
                      <span className="ml-2 text-xl font-black text-gray-900 leading-none">3.5</span>
                    </div>
                    <div className="text-[10px] font-bold text-gray-400 mt-2 uppercase">绩效总评分</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-4 gap-6">
            {[
              { label: '完成录音', val: '128', icon: 'fa-microphone' },
              { label: '学习进度', val: '85%', icon: 'fa-book' },
              { label: '通过考评', val: '12', icon: 'fa-check-square' },
              { label: '技能认证', val: '3', icon: 'fa-certificate' },
            ].map(stat => (
              <div key={stat.label} className="text-center p-4 bg-gray-50/50 rounded-2xl border border-transparent hover:border-gray-100 transition-all">
                <i className={`fa ${stat.icon} text-primary/30 mb-2`}></i>
                <p className="text-xl font-black text-gray-900">{stat.val}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Roadmap - EXPANDED */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-50">
          <div className="flex justify-between items-center mb-8">
             <h2 className="text-lg font-black text-gray-900 tracking-tight">我的进阶之路</h2>
             <span className="text-[10px] font-bold text-primary bg-blue-50 px-3 py-1 rounded-full">当前等级：初级</span>
          </div>
          
          <div className="flex justify-between items-start relative mb-12">
            <div className="absolute top-10 left-0 w-full h-1 bg-gray-100 z-0"></div>
            {[
              { step: 1, label: '初级销售', status: 'completed' },
              { step: 2, label: '中级销售', status: 'active' },
              { step: 3, label: '高级销售', status: 'pending' },
              { step: 4, label: '销售专家', status: 'pending' },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center relative z-10 w-1/4">
                <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center text-white font-black shadow-xl transition-all ${
                  s.status === 'completed' ? 'bg-green-500 scale-90' : s.status === 'active' ? 'bg-primary scale-110' : 'bg-gray-100 text-gray-300'
                }`}>
                  {s.status === 'completed' ? <i className="fa fa-check text-2xl"></i> : <span className="text-xl">{s.step}</span>}
                </div>
                <h3 className={`mt-4 text-xs font-black ${s.status === 'active' ? 'text-primary' : 'text-gray-900'}`}>{s.label}</h3>
              </div>
            ))}
          </div>

          {/* Advancement Details Section */}
          <div className="mt-8 p-6 bg-blue-50/50 rounded-2xl border border-blue-100/50">
             <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                   <i className="fa fa-rocket"></i>
                </div>
                <div>
                   <h3 className="text-sm font-black text-gray-900">距离晋升 [中级销售] 还需完成：</h3>
                   <p className="text-[10px] text-gray-500 mt-0.5">预计还需要 25 天持续投入</p>
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                   <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">核心技能要求</h4>
                   {[
                      { name: '复杂价格异议处理', status: '85%', done: false },
                      { name: 'SPIN 深度提问技巧', status: '100%', done: true },
                      { name: '多方谈判协调', status: '40%', done: false }
                   ].map(skill => (
                      <div key={skill.name} className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border border-gray-100">
                         <span className="text-xs font-bold text-gray-700">{skill.name}</span>
                         <span className={`text-[10px] font-black ${skill.done ? 'text-green-500' : 'text-primary'}`}>{skill.status}</span>
                      </div>
                   ))}
                </div>
                <div className="space-y-3">
                   <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">关键任务挑战</h4>
                   {[
                      { task: '完成 5 场 AI 高难度模拟陪练', progress: '3/5' },
                      { task: '实战录音综合评分 90+ 连续三次', progress: '1/3' },
                      { task: '完成《家具设计风格》深度课程', progress: '已完成' }
                   ].map(task => (
                      <div key={task.task} className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border border-gray-100">
                         <span className="text-xs font-bold text-gray-700">{task.task}</span>
                         <span className="text-[10px] font-black text-gray-400">{task.progress}</span>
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
