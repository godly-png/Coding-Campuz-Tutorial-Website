import React from 'react';
import { Sparkles, Eye } from 'lucide-react';

const Showcase = ({ type, title, description }) => {
  const renderVisual = () => {
    switch (type) {
      case 'border':
        return (
          <div className="w-full h-64 bg-slate-50 rounded-2xl flex items-center justify-center p-8 gap-6 overflow-hidden">
            <div className="w-24 h-24 bg-white border-4 border-[#4FAEFF] rounded-lg flex items-center justify-center text-[10px] font-bold text-slate-400">SOLID</div>
            <div className="w-24 h-24 bg-white border-4 border-dashed border-purple-500 rounded-lg flex items-center justify-center text-[10px] font-bold text-slate-400 text-center uppercase">Dashed</div>
            <div className="w-24 h-24 bg-white border-8 border-double border-pink-500 rounded-lg flex items-center justify-center text-[10px] font-bold text-slate-400 text-center uppercase">Double</div>
          </div>
        );
      case 'spacing':
        return (
          <div className="w-full h-64 bg-slate-50 rounded-2xl flex items-center justify-center p-8">
            <div className="w-48 h-48 bg-amber-100 border-4 border-dashed border-amber-300 relative flex items-center justify-center">
              <span className="absolute top-1 left-2 text-[8px] font-bold text-amber-600 uppercase">Margin Area</span>
              <div className="w-32 h-32 bg-sky-50 border-4 border-sky-300 relative flex items-center justify-center">
                <span className="absolute top-1 left-2 text-[8px] font-bold text-sky-600 uppercase">Padding Area</span>
                <div className="w-16 h-16 bg-[#4FAEFF] rounded shadow-lg flex items-center justify-center text-[10px] font-bold text-white uppercase">Content</div>
              </div>
            </div>
          </div>
        );
      case 'layout':
        return (
          <div className="w-full h-64 bg-slate-100 rounded-2xl p-6 flex flex-col gap-4">
            <div className="h-10 w-full bg-[#4FAEFF] rounded flex items-center px-4 text-white text-xs font-bold uppercase tracking-widest shadow-sm">Header</div>
            <div className="flex-1 flex gap-4">
              <div className="w-1/3 bg-slate-300 rounded flex items-center justify-center text-[10px] uppercase font-bold text-slate-500">Sidebar</div>
              <div className="flex-1 bg-white rounded-lg shadow-sm border border-slate-200 flex items-center justify-center text-[12px] font-black text-slate-800 tracking-tighter">MAIN CONTENT</div>
            </div>
            <div className="h-8 w-full bg-slate-800 rounded flex items-center justify-center text-[8px] text-slate-400 font-bold uppercase tracking-widest">Footer</div>
          </div>
        );
      case 'flex':
        return (
          <div className="w-full h-64 bg-slate-50 rounded-2xl p-6 flex items-center justify-around">
            <div className="flex flex-wrap gap-4 w-full justify-center animate-pulse">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-16 h-16 bg-white border-2 border-sky-400 rounded-xl flex items-center justify-center shadow-sm text-[#4FAEFF] font-black">{i}</div>
               ))}
            </div>
          </div>
        );
      case 'animation':
        return (
          <div className="w-full h-64 bg-slate-900 rounded-2xl flex items-center justify-center overflow-hidden relative">
             <div className="w-20 h-20 bg-[#4FAEFF] rounded-full animate-ping absolute opacity-20" />
             <div className="w-20 h-20 bg-[#4FAEFF] rounded-full animate-bounce flex items-center justify-center shadow-[0_0_30px_rgba(61,169,226,0.6)]">
                <Sparkles size={32} className="text-white" />
             </div>
          </div>
        );
      case 'glass':
        return (
          <div className="relative w-full h-64 rounded-2xl overflow-hidden flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center">
            <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px]" />
            <div className="relative z-10 p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl max-w-sm text-center transform hover:scale-105 transition-transform duration-500">
              <h4 className="text-xl font-bold text-white mb-2">Glassmorphism</h4>
              <p className="text-white/70 text-sm italic">Perfectly balanced transparency & blur effects.</p>
            </div>
          </div>
        );
      case 'gradient':
        return (
          <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-[#4FAEFF] via-sky-500 to-emerald-400 animate-gradient-xy flex items-center justify-center overflow-hidden relative">
            <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            <div className="z-10 text-4xl font-black text-white tracking-tighter drop-shadow-lg">DYNAMIC GRADIENT</div>
          </div>
        );
      case 'shadow':
        return (
          <div className="w-full h-64 bg-slate-50 rounded-2xl flex items-center justify-center p-8 gap-8">
            <div className="w-32 h-32 bg-white rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.1)] flex items-center justify-center text-[10px] font-bold text-slate-400">SOFT</div>
            <div className="w-32 h-32 bg-white rounded-2xl shadow-[0_20px_50px_rgba(61,169,226,0.3)] flex items-center justify-center text-[10px] font-bold text-[#4FAEFF]">GLOW</div>
          </div>
        );
      default:
        return (
          <div className="w-full h-64 bg-slate-100 rounded-2xl flex items-center justify-center italic text-slate-400">
            Preview is loading...
          </div>
        );
    }
  };

  return (
    <div className="my-10 group">
      <div className="flex items-center gap-2 mb-4">
        <div className="bg-sky-100 p-1.5 rounded-lg text-[#4FAEFF]">
          <Sparkles size={18} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">{title || 'Coding Campuz Visual Showcase'}</h3>
          <p className="text-sm text-slate-500">{description || 'Demonstrating advanced visual principles in action.'}</p>
        </div>
      </div>
      
      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-white p-2">
        {renderVisual()}
      </div>
      
      <div className="mt-3 flex items-center gap-1.5 justify-end px-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Eye size={12} className="text-slate-400" />
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Pure CSS Demonstration</span>
      </div>
    </div>
  );
};

export default Showcase;
