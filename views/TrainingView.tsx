
import React, { useState } from 'react';

interface Props {
  onBack: () => void;
}

const TrainingView: React.FC<Props> = ({ onBack }) => {
  const [filter, setFilter] = useState<'all' | 'video' | 'doc'>('all');

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-10">
        <button onClick={onBack} className="group flex items-center text-slate-500 hover:text-primary font-black transition-all bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-slate-100 active:scale-95">
          <i className="fa fa-chevron-left mr-3 group-hover:-translate-x-1 transition-transform"></i> 返回对话
        </button>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">赋能与培训</h1>
        <div className="flex bg-slate-100/50 backdrop-blur-md p-1.5 rounded-2xl border border-slate-100 shadow-inner">
           <button onClick={() => setFilter('all')} className={`px-6 py-2 text-[11px] font-black rounded-xl transition-all ${filter === 'all' ? 'bg-white text-primary shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>全部</button>
           <button onClick={() => setFilter('video')} className={`px-6 py-2 text-[11px] font-black rounded-xl transition-all ${filter === 'video' ? 'bg-white text-primary shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>视频课程</button>
           <button onClick={() => setFilter('doc')} className={`px-6 py-2 text-[11px] font-black rounded-xl transition-all ${filter === 'doc' ? 'bg-white text-primary shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>资料手册</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-4 space-y-12 no-scrollbar pb-10">
        {/* Resource Documents */}
        {(filter === 'all' || filter === 'doc') && (
          <section>
            <div className="flex items-center justify-between mb-8 px-2">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.25em]">资料库 & 话术手册</h2>
              <button className="text-[10px] font-black text-primary hover:underline">查看全部资料</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { title: '2024实木系列手册', type: 'PDF', size: '12.5MB', downloads: '1.2k', icon: 'fa-file-pdf-o', color: 'bg-red-50 text-red-500' },
                 { title: '金牌异议处理话术集', type: 'DOCX', size: '2.8MB', downloads: '3.5k', icon: 'fa-file-word-o', color: 'bg-blue-50 text-blue-500' },
                 { title: '新店开业促销方案', type: 'PPTX', size: '45MB', downloads: '890', icon: 'fa-file-powerpoint-o', color: 'bg-orange-50 text-orange-500' },
               ].map(doc => (
                 <div key={doc.title} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-50 hover:shadow-xl hover:border-primary/10 transition-all group cursor-pointer relative overflow-hidden flex flex-col items-center text-center">
                    <div className={`w-16 h-16 rounded-2xl ${doc.color} flex items-center justify-center text-3xl mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                       <i className={`fa ${doc.icon}`}></i>
                    </div>
                    <h3 className="text-[15px] font-black text-slate-900 group-hover:text-primary transition-colors">{doc.title}</h3>
                    <div className="flex items-center justify-center gap-3 mt-4 text-[10px] font-black text-slate-300 uppercase tracking-tight">
                       <span>{doc.type}</span>
                       <span className="w-1 h-1 bg-slate-100 rounded-full"></span>
                       <span>{doc.size}</span>
                       <span className="w-1 h-1 bg-slate-100 rounded-full"></span>
                       <span className="text-slate-400">{doc.downloads} 下载</span>
                    </div>
                    <div className="mt-8 w-full border-t border-slate-50 pt-6">
                      <button className="w-full py-3 bg-slate-50 text-slate-600 text-[11px] font-black rounded-2xl group-hover:bg-primary group-hover:text-white transition-all shadow-sm">立即在线阅读</button>
                    </div>
                 </div>
               ))}
            </div>
          </section>
        )}

        {/* Course Modules */}
        {(filter === 'all' || filter === 'video') && (
          <section>
            <div className="flex items-center justify-between mb-8 px-2">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.25em]">推荐进阶视频课程</h2>
              <div className="flex gap-2">
                 <button className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all"><i className="fa fa-chevron-left text-[10px]"></i></button>
                 <button className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all"><i className="fa fa-chevron-right text-[10px]"></i></button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-50 overflow-hidden hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.06)] transition-all group flex flex-col xl:flex-row cursor-pointer">
                <div className="xl:w-64 h-56 xl:h-auto bg-slate-200 relative overflow-hidden flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="Course" />
                  <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px]">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white shadow-2xl">
                       <i className="fa fa-play text-2xl ml-1"></i>
                    </div>
                  </div>
                  <span className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black px-3 py-1.5 rounded-xl border border-white/20">25:12</span>
                </div>
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-black text-primary uppercase bg-blue-50 px-3 py-1 rounded-lg border border-blue-100/50">高级话术</span>
                      <div className="flex text-yellow-400 text-[10px] gap-0.5">
                        <i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i>
                      </div>
                    </div>
                    <h3 className="font-black text-slate-900 text-[17px] leading-tight group-hover:text-primary transition-colors">SPIN 提问法：如何引导客户说出痛点</h3>
                    <p className="text-xs text-slate-500 mt-4 leading-relaxed font-medium">深入浅出讲解背景问题、难点问题、暗示问题和效益问题在实际家居销售中的应用。</p>
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-slate-50 pt-6">
                    <span className="text-[11px] font-black text-slate-300">讲师: 陈老师</span>
                    <button className="text-xs font-black text-primary flex items-center group/btn">立即开始学习 <i className="fa fa-arrow-right ml-3 group-hover/btn:translate-x-1 transition-transform"></i></button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-50 overflow-hidden hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.06)] transition-all group flex flex-col xl:flex-row cursor-pointer">
                <div className="xl:w-64 h-56 xl:h-auto bg-slate-200 relative overflow-hidden flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="Course" />
                  <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px]">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white shadow-2xl">
                       <i className="fa fa-play text-2xl ml-1"></i>
                    </div>
                  </div>
                  <span className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black px-3 py-1.5 rounded-xl border border-white/20">18:45</span>
                </div>
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-black text-emerald-600 uppercase bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100/50">实战必修</span>
                      <span className="text-[10px] text-slate-300 font-black uppercase">1.2k 学过</span>
                    </div>
                    <h3 className="font-black text-slate-900 text-[17px] leading-tight group-hover:text-primary transition-colors">大客户谈判：破解价格僵局的五种策略</h3>
                    <p className="text-xs text-slate-500 mt-4 leading-relaxed font-medium">当客户一直咬死价格不放时，如何通过增加非货币价值来达成双赢协议。</p>
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-slate-50 pt-6">
                    <span className="text-[11px] font-black text-slate-300">讲师: 李专家</span>
                    <button className="text-xs font-black text-primary flex items-center group/btn">立即开始学习 <i className="fa fa-arrow-right ml-3 group-hover/btn:translate-x-1 transition-transform"></i></button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default TrainingView;
