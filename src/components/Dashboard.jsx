import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Clock, 
  Award, 
  ArrowRight, 
  Zap, 
  TrendingUp, 
  CheckCircle2, 
  ChevronRight,
  User,
  LogOut
} from 'lucide-react';

export default function Dashboard({ user, progress = {}, onLogout, onResume }) {
  // Mock stats for "Perfect 100" aesthetic
  const completedLessons = Object.keys(progress).filter(k => progress[k].status === 'completed').length;
  const totalHours = Math.floor(completedLessons * 0.8) + 2;
  const masteryLevel = Math.min(100, Math.floor((completedLessons / 45) * 100)); // normalized to 45 topics

  const languages = [
    { name: 'HTML', color: 'bg-orange-500', progress: 75 },
    { name: 'Python', color: 'bg-blue-500', progress: 40 },
    { name: 'JavaScript', color: 'bg-yellow-400', progress: 90 },
    { name: 'React', color: 'bg-cyan-400', progress: 15 }
  ];

  return (
    <div className="min-h-screen bg-[#060b13] text-white p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#4FAEFF]/30 p-1">
              <img src={user.avatar} alt="Profile" className="w-full h-full rounded-xl object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#4FAEFF] rounded-lg flex items-center justify-center shadow-lg">
              <Zap size={16} className="fill-white" />
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight">Master {user.name}</h2>
            <p className="text-slate-400 text-sm">Forging excellence since {new Date(user.joinedAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl font-bold text-sm hover:bg-white/10 transition-all">
            <User size={18} /> Profile Settings
          </button>
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-xl font-bold text-sm hover:bg-rose-500/20 transition-all"
          >
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: 'Completed Lessons', value: completedLessons, icon: BookOpen, color: 'text-[#4FAEFF]', bg: 'bg-[#4FAEFF]/10' },
              { label: 'Coding Power', value: totalHours + 'h', icon: Zap, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
              { label: 'Mastery Level', value: masteryLevel + '%', icon: Award, color: 'text-amber-400', bg: 'bg-amber-400/10' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 rounded-2xl flex items-center gap-4"
              >
                <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{stat.label}</div>
                  <div className="text-2xl font-black text-white">{stat.value}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <TrendingUp size={160} />
            </div>
            <h3 className="text-xl font-black mb-8 flex items-center gap-2">
              <TrendingUp className="text-[#4FAEFF]" /> Mastery Progress
            </h3>
            
            <div className="space-y-6 relative z-10">
              {languages.map((lang, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-bold">
                    <span className="text-slate-300">{lang.name}</span>
                    <span className="text-white">{lang.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${lang.progress}%` }}
                      transition={{ duration: 1, delay: i * 0.2 }}
                      className={`h-full ${lang.color} relative`}
                    >
                      <div className="absolute inset-0 progress-shimmer" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Learnings */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-3xl">
            <h3 className="text-lg font-black mb-6 flex items-center gap-2">
              <Clock className="text-emerald-400" /> Previous Learnings
            </h3>
            
            <div className="space-y-4">
              {Object.keys(progress).length > 0 ? (
                Object.keys(progress).slice(-5).reverse().map((id, i) => (
                  <div key={i} className="group p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-indigo-500/30 transition-all cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <span className="p-1 bg-[#4FAEFF]/10 text-[#4FAEFF] rounded-md text-[10px] font-bold uppercase tracking-tighter">
                        {progress[id].topic}
                      </span>
                      <CheckCircle2 size={16} className="text-emerald-500" />
                    </div>
                    <div className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors mb-3">
                      {progress[id].title}
                    </div>
                    <button 
                      onClick={() => onResume(progress[id])}
                      className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#4FAEFF] group-hover:text-sky-300"
                    >
                      Review again <ChevronRight size={12} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <BookOpen size={40} className="mx-auto text-slate-700 mb-4 opacity-20" />
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">No activities yet</p>
                </div>
              )}
            </div>

            <button className="w-full mt-6 py-4 bg-[#4FAEFF] hover:bg-[#3498cb] text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group text-sm">
              Continue Most Recent <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
