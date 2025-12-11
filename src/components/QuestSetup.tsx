import { useState } from 'react';
import { ArrowLeft, Clock, MapPin, Flame, Sparkles, Moon, Menu, Zap, Sword, Eye, Ghost, Mountain, Bird, Snowflake, Book, CloudRain } from 'lucide-react';
import { getArchetypeQuests, ArchetypeQuest } from '../data/archetypeQuests';

interface QuestSetupProps {
  onStart: (adventureId: string) => void;
  onBack: () => void;
  onOpenMenu: () => void;
  archetypeId: string;
}

const durations = [
  { id: '30', label: '30 min', description: 'Quick journey' },
  { id: '45', label: '45 min', description: 'Standard quest' },
  { id: '60', label: '60 min', description: 'Epic adventure' },
];

// Map icon names to Lucide components
const iconMap: Record<string, any> = {
  Zap,
  CloudRain,
  Sparkles,
  Flame,
  Moon,
  Sword,
  Eye,
  Ghost,
  Mountain,
  Bird,
  Snowflake,
  Clock,
  Book,
};

export function QuestSetup({ onStart, onBack, onOpenMenu, archetypeId }: QuestSetupProps) {
  const [selectedDuration, setSelectedDuration] = useState('45');
  const quests = getArchetypeQuests(archetypeId);
  const [selectedQuest, setSelectedQuest] = useState(quests[0]?.id || '');

  const currentQuest = quests.find(q => q.id === selectedQuest) || quests[0];
  const Icon = iconMap[currentQuest?.icon] || Sparkles;

  return (
    <div className="relative w-full h-full flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="p-6 pt-16 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 -ml-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-6 h-6" strokeWidth={1.5} />
          </button>
          <h1 className="text-2xl text-white">Prepare Your Quest</h1>
        </div>
        <button
          onClick={onOpenMenu}
          className="p-2 text-slate-400 hover:text-white transition-colors"
        >
          <Menu className="w-6 h-6" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {/* Adventure Selection */}
        <div className="mb-6">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <Icon className="w-5 h-5 text-purple-400" strokeWidth={1.5} />
            Choose Your Adventure
          </h3>
          <div className="space-y-3">
            {quests.map((quest) => {
              const QuestIcon = iconMap[quest.icon] || Sparkles;
              return (
                <button
                  key={quest.id}
                  onClick={() => setSelectedQuest(quest.id)}
                  className={`w-full text-left rounded-2xl p-5 border-2 transition-all ${
                    selectedQuest === quest.id
                      ? 'border-purple-500 bg-gradient-to-br from-slate-800/90 to-slate-900/90 shadow-lg shadow-purple-900/30'
                      : 'border-slate-700/50 bg-slate-800/30 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${quest.gradient} flex-shrink-0`}>
                      <QuestIcon className="w-6 h-6 text-white" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-white">{quest.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          quest.difficulty === 'Hard' 
                            ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                            : quest.difficulty === 'Medium'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        }`}>
                          {quest.difficulty}
                        </span>
                      </div>
                      <p className="text-purple-300 mb-2">{quest.subtitle}</p>
                      <p className="text-slate-400">{quest.description}</p>
                      <p className="text-slate-500 mt-2 flex items-center gap-1">
                        <Clock className="w-4 h-4" strokeWidth={1.5} />
                        {quest.duration}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Location Info */}
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-white mb-1">Current Location</p>
              <p className="text-slate-400">The Floodlit Trail</p>
              <p className="text-slate-500 mt-2">Make sure you&apos;re ready to start running when you begin the quest</p>
            </div>
          </div>
        </div>
      </div>

      {/* Start Button */}
      <div className="p-6 pt-4">
        <button
          onClick={() => onStart(selectedQuest)}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-5 rounded-2xl shadow-lg shadow-purple-900/50 hover:shadow-purple-900/70 transition-all active:scale-95"
        >
          <span className="text-xl">Begin Quest</span>
        </button>
      </div>
    </div>
  );
}