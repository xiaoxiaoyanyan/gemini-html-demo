
import React, { useState } from 'react';

interface Props {
  onBack: () => void;
}

const TrainingView: React.FC<Props> = ({ onBack }) => {
  const [filter, setFilter] = useState<'all' | 'video' | 'doc'>('all');

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="group flex items-center text-gray-400 hover:text-primary font-bold transition-all bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
          <i className="fa fa-chevron-left mr-2 group-hover:-translate-x-1 transition-transform"></i> 返回对话
        </button>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">赋能与培训</h1>
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100">
           <button onClick={() => setFilter('all')} className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all ${filter === 'all' ? 'bg-primary text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}>全部</button>
           <button onClick={() => setFilter('video')} className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all ${filter === 'video' ? 'bg-primary text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}>视频课程</button>
           <button onClick={() => setFilter('doc')} className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all ${filter === 'doc' ? 'bg-primary text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}>资料手册</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-8 no-scrollbar">
        {/* Resource Documents (NEW) */}
        {(filter === 'all' || filter === 'doc') && (
          <div>
            <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 px-2">资料库 & 话术手册</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[
                 { title: '2024实木系列手册', type: 'PDF', size: '12.5MB', downloads: '1.2k', icon: 'fa-file-pdf-o', color: 'text-red-500' },
                 { title: '金牌异议处理话术集', type: 'DOCX', size: '2.8MB', downloads: '3.5k', icon: 'fa-file-word-o', color: 'text-blue-500' },
                 { title: '新店开业促销方案', type: 'PPTX', size: '45MB', downloads: '890', icon: 'fa-file-powerpoint-o', color: 'text-orange-500' },
               ].map(doc => (
                 <div key={doc.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-50 hover:shadow-md transition-all group cursor-pointer relative overflow-hidden">
                    <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform ${doc.color}`}>
                       <i className={`fa ${doc.icon} text-6xl`}></i>
                    </div>
                    <div className="flex items-center gap-4 relative z-10">
                       <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-2xl ${doc.color} shadow-inner`}>
                          <i className={`fa ${doc.icon}`}></i>
                       </div>
                       <div>
                          <h3 className="text-sm font-bold text-gray-900">{doc.title}</h3>
                          <div className="flex items-center gap-2 mt-1 text-[9px] font-bold text-gray-400 uppercase tracking-tighter">
                             <span>{doc.type}</span>
                             <span>·</span>
                             <span>{doc.size}</span>
                             <span>·</span>
                             <span>{doc.downloads} 下载</span>
                          </div>
                       </div>
                    </div>
                    <button className="w-full mt-6 py-2 bg-gray-50 text-gray-600 text-[10px] font-bold rounded-xl group-hover:bg-primary group-hover:text-white transition-all">立即查看</button>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* Existing Course Modules */}
        {(filter === 'all' || filter === 'video') && (
          <div>
            <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 px-2">推荐进阶视频课程</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-50 overflow-hidden hover:shadow-xl transition-all group flex flex-col md:flex-row">
                <div className="md:w-48 h-40 md:h-auto bg-gray-200 relative overflow-hidden flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Course" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <i className="fa fa-play-circle text-white text-4xl"></i>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[9px] font-black px-2 py-0.5 rounded backdrop-blur-sm">25:12</span>
                </div>
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[9px] font-black text-primary uppercase bg-blue-50 px-2 py-0.5 rounded">高级话术</span>
                      <div className="flex text-yellow-400 text-[9px]">
                        <i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i>
                      </div>
                    </div>
                    <h3 className="font-black text-gray-900 text-sm leading-tight">SPIN 提问法：如何引导客户说出痛点</h3>
                    <p className="text-[10px] text-gray-500 mt-2 line-clamp-2">深入浅出讲解背景问题、难点问题、暗示问题和效益问题在实际家居销售中的应用。</p>
                  </div>
                  <button className="mt-4 text-xs font-black text-primary hover:underline text-left">立即开始学习 <i className="fa fa-arrow-right ml-1"></i></button>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-sm border border-gray-50 overflow-hidden hover:shadow-xl transition-all group flex flex-col md:flex-row">
                <div className="md:w-48 h-40 md:h-auto bg-gray-200 relative overflow-hidden flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Course" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <i className="fa fa-play-circle text-white text-4xl"></i>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[9px] font-black px-2 py-0.5 rounded backdrop-blur-sm">18:45</span>
                </div>
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[9px] font-black text-green-600 uppercase bg-green-50 px-2 py-0.5 rounded">实战必修</span>
                      <span className="text-[9px] text-gray-400 font-bold">1.2k 学过</span>
                    </div>
                    <h3 className="font-black text-gray-900 text-sm leading-tight">大客户谈判：破解价格僵局的五种策略</h3>
                    <p className="text-[10px] text-gray-500 mt-2 line-clamp-2">当客户一直咬死价格不放时，如何通过增加非货币价值来达成双赢协议。</p>
                  </div>
                  <button className="mt-4 text-xs font-black text-primary hover:underline text-left">立即开始学习 <i className="fa fa-arrow-right ml-1"></i></button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainingView;
