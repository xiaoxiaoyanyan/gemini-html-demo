
import React from 'react';

interface Props {
  onBack: () => void;
}

const PracticeView: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="flex items-center text-gray-600 hover:text-primary transition-colors">
          <i className="fa fa-arrow-left mr-2"></i> 返回对话
        </button>
        <h1 className="text-2xl font-bold text-gray-900">练习与考试</h1>
        <div className="w-24"></div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-6">
        {/* AI Sparring Scenarios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: '价格异议处理', level: '中级', time: '15min', tag: '热门', icon: 'fa-money' },
            { title: '客户需求挖掘', level: '初级', time: '20min', tag: '推荐', icon: 'fa-search' },
            { title: '高端家具演示', level: '高级', time: '25min', tag: '新课', icon: 'fa-home' },
          ].map(p => (
            <div key={p.title} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group">
              <div className="p-5 bg-gray-50 border-b flex justify-between items-start">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <i className={`fa ${p.icon} text-lg`}></i>
                </div>
                <span className="px-2 py-0.5 bg-blue-100 text-primary text-[10px] font-bold rounded-full">{p.tag}</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">{p.title}</h3>
                <div className="flex items-center gap-4 text-[10px] text-gray-400 mb-4">
                  <span><i className="fa fa-level-up mr-1"></i>{p.level}</span>
                  <span><i className="fa fa-clock-o mr-1"></i>{p.time}</span>
                </div>
                <button className="w-full bg-primary text-white py-2 rounded-lg text-xs font-bold hover:bg-blue-600 transition-colors shadow-sm">
                  进入AI陪练
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Exam */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
           <div className="flex items-center justify-between mb-4">
             <h2 className="text-lg font-bold text-gray-900">即将进行的考试</h2>
             <span className="px-3 py-1 bg-red-50 text-red-600 text-[10px] font-bold rounded-full animate-pulse">3天后截止</span>
           </div>
           <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex gap-6 items-center">
             <div className="flex-1">
               <h3 className="text-base font-bold text-gray-900">2024年度销售技能认证考试</h3>
               <p className="text-xs text-gray-500 mt-1">涵盖：话术运用、产品知识、商务礼仪、异议处理策略</p>
               <div className="mt-4 flex gap-6 text-[10px] font-medium text-gray-500">
                 <span><i className="fa fa-calendar-check-o mr-2 text-primary"></i>考试时间: 01-20 14:00</span>
                 <span><i className="fa fa-clock-o mr-2 text-primary"></i>时长: 90分钟</span>
                 <span><i className="fa fa-list mr-2 text-primary"></i>题量: 50题</span>
               </div>
             </div>
             <button className="px-6 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-md hover:bg-blue-600 transition-colors">
               立即报名
             </button>
           </div>
        </div>

        {/* History Results */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
           <h2 className="text-lg font-bold text-gray-900 mb-4">历史成绩</h2>
           <div className="space-y-4">
             {[
               { title: '第一季度产品知识测试', score: 92, status: 'pass', date: '2024-01-10' },
               { title: '初级销售话术达标考', score: 85, status: 'pass', date: '2023-12-25' },
             ].map(r => (
               <div key={r.title} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                     <i className="fa fa-file-text-o"></i>
                   </div>
                   <div>
                     <h4 className="text-sm font-bold text-gray-900">{r.title}</h4>
                     <p className="text-[10px] text-gray-400">{r.date}</p>
                   </div>
                 </div>
                 <div className="text-right">
                   <p className="text-lg font-bold text-green-600">{r.score}分</p>
                   <span className="text-[10px] text-gray-400">成绩: 合格</span>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default PracticeView;
