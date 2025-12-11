import { Play, Award, TrendingUp, User, Clock, Menu } from 'lucide-react';

interface DashboardProps {
  userData: {
    name: string;
    level: number;
    archetype: string;
  };
  onStartQuest: () => void;
  onOpenMenu: () => void;
}

export function Dashboard({ userData, onStartQuest, onOpenMenu }: DashboardProps) {
  return (
    <div className="relative w-full h-full flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="p-6 pt-16 pb-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start gap-4">
            <button 
              onClick={onOpenMenu}
              className="p-2 -ml-2 text-slate-400 hover:text-white transition-colors"
            >
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            </button>
            <div>
              <p className="text-slate-400 mb-1">Welcome back,</p>
              <h1 className="text-3xl text-white">{userData.name}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-purple-600/20 px-4 py-2 rounded-full border border-purple-500/30">
            <Award className="w-5 h-5 text-purple-400" strokeWidth={1.5} />
            <span className="text-purple-300">Level {userData.level}</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10">
            <p className="text-purple-200 mb-1">{userData.archetype}</p>
            <p className="text-white">Guardian of the Northern Pass</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 pb-6">
        <h2 className="text-white mb-4">Recent Activity</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
              <span className="text-slate-400">Total Runs</span>
            </div>
            <p className="text-2xl text-white">0</p>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-blue-400" strokeWidth={1.5} />
              <span className="text-slate-400">Total Time</span>
            </div>
            <p className="text-2xl text-white">0m</p>
          </div>
        </div>
      </div>

      {/* Previous Quests Placeholder */}
      <div className="flex-1 px-6 pb-6 overflow-y-auto">
        <h2 className="text-white mb-4">Your Quests</h2>
        <div className="bg-slate-800/30 border-2 border-dashed border-slate-700 rounded-xl p-8 text-center">
          <User className="w-12 h-12 text-slate-600 mx-auto mb-3" strokeWidth={1.5} />
          <p className="text-slate-500">No quests completed yet</p>
          <p className="text-slate-600 mt-2">Start your first adventure below</p>
        </div>
      </div>

      {/* Start Quest Button */}
      <div className="p-6 pt-4">
        <button
          onClick={onStartQuest}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-5 rounded-2xl shadow-lg shadow-purple-900/50 hover:shadow-purple-900/70 transition-all active:scale-95 flex items-center justify-center gap-3"
        >
          <Play className="w-6 h-6" strokeWidth={2} fill="white" />
          <span className="text-xl">Start Quest</span>
        </button>
      </div>
    </div>
  );
}