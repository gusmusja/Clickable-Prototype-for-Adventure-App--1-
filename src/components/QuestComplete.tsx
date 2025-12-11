import { Trophy, Zap, Heart, TrendingUp, ArrowRight, Menu } from 'lucide-react';

interface QuestCompleteProps {
  onFinish: () => void;
  onOpenMenu: () => void;
}

export function QuestComplete({ onFinish, onOpenMenu }: QuestCompleteProps) {
  const achievements = [
    {
      icon: Zap,
      title: 'Defeated the Beast',
      description: '3 minutes in Zone 4',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Heart,
      title: 'Mastered the Poison',
      description: 'Perfect active recovery',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: TrendingUp,
      title: 'Portal Sprint',
      description: 'Final sprint completed',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <div className="relative w-full h-full flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1762008387452-25fe91ab3f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwd2FycmlvciUyMHNpbGhvdWV0dGV8ZW58MXx8fHwxNzY1MjAyMjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
        }}
      ></div>

      <div className="relative z-10 flex flex-col h-full p-6 pt-16">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="mb-6 relative inline-block">
            <div className="absolute inset-0 bg-purple-600/30 blur-3xl animate-pulse"></div>
            <Trophy className="w-20 h-20 text-purple-400 relative mx-auto" strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl text-white mb-2">Quest Complete!</h1>
          <p className="text-purple-300">Runestone Returned</p>
        </div>

        {/* Stats Summary */}
        <div className="bg-slate-800/50 rounded-2xl p-6 mb-6 border border-slate-700/50">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-3xl text-white mb-1">5.0</p>
              <p className="text-slate-400">km</p>
            </div>
            <div>
              <p className="text-3xl text-white mb-1">46</p>
              <p className="text-slate-400">min</p>
            </div>
            <div>
              <p className="text-3xl text-white mb-1">152</p>
              <p className="text-slate-400">avg HR</p>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="flex-1 overflow-y-auto mb-6">
          <h2 className="text-white mb-4">Achievements Unlocked</h2>
          <div className="space-y-3">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 flex items-center gap-4"
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${achievement.color} flex-shrink-0`}>
                    <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <p className="text-white mb-1">{achievement.title}</p>
                    <p className="text-slate-400">{achievement.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Level Up Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 mb-6 shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-purple-200 mb-1">Level Up!</p>
              <p className="text-2xl text-white">Storm Warden Level 2</p>
            </div>
            <Zap className="w-12 h-12 text-yellow-300" strokeWidth={2} fill="currentColor" />
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={onFinish}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-5 rounded-2xl shadow-lg shadow-purple-900/50 hover:shadow-purple-900/70 transition-all active:scale-95 flex items-center justify-center gap-3"
        >
          <span className="text-xl">Continue</span>
          <ArrowRight className="w-6 h-6" strokeWidth={2} />
        </button>

        {/* Menu Button */}
        <button
          onClick={onOpenMenu}
          className="absolute top-4 right-4 bg-gray-800/50 rounded-full p-2 shadow-lg shadow-gray-900/50 hover:shadow-gray-900/70 transition-all active:scale-95"
        >
          <Menu className="w-6 h-6 text-white" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}