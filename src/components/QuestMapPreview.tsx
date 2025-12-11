import { MapPin, Zap, Target, Flag, ChevronRight, X, Menu } from 'lucide-react';
import { getQuestNarrative } from '../data/questNarratives';
import { archetypeQuests, ArchetypeQuest } from '../data/archetypeQuests';

interface QuestMapPreviewProps {
  adventureId: string;
  onStart: () => void;
  onBack: () => void;
  onOpenMenu: () => void;
}

export function QuestMapPreview({ adventureId, onStart, onBack, onOpenMenu }: QuestMapPreviewProps) {
  const phases = getQuestNarrative(adventureId);

  // Find quest details from all archetypes
  let questDetails: ArchetypeQuest | undefined;
  Object.values(archetypeQuests).forEach(quests => {
    const found = quests.find(q => q.id === adventureId);
    if (found) questDetails = found;
  });

  // Extract quest info from the narrative
  const estimatedDistance = phases[phases.length - 1]?.distance || 5.0;
  const difficulty = phases[phases.length - 1]?.zone || 2;

  const getPhaseIcon = (index: number) => {
    if (index === 0) return MapPin;
    if (index === phases.length - 1) return Flag;
    return Target;
  };

  const getZoneColor = (zone: number) => {
    const colors = {
      1: 'bg-cyan-500',
      2: 'bg-emerald-500',
      3: 'bg-yellow-500',
      4: 'bg-orange-500',
      5: 'bg-red-500',
    };
    return colors[zone as keyof typeof colors] || colors[2];
  };

  const getZoneBorder = (zone: number) => {
    const colors = {
      1: 'border-cyan-500',
      2: 'border-emerald-500',
      3: 'border-yellow-500',
      4: 'border-orange-500',
      5: 'border-red-500',
    };
    return colors[zone as keyof typeof colors] || colors[2];
  };

  return (
    <div className="relative w-full h-full flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1542224566-6e85f2e6772f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/95 via-slate-900/90 to-slate-950/95"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-slate-800/50">
          <button
            onClick={onBack}
            className="mb-4 p-2 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" strokeWidth={1.5} />
          </button>
          <h2 className="text-2xl text-white mb-2">{questDetails?.title || 'Adventure Map'}</h2>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-purple-400">{estimatedDistance.toFixed(1)} km</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">{questDetails?.difficulty || 'Medium'}</span>
            {questDetails?.duration && (
              <>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">{questDetails.duration}</span>
              </>
            )}
          </div>
        </div>

        {/* Map Preview */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h3 className="text-lg text-white mb-2">Quest Route</h3>
            <p className="text-slate-400 text-sm">
              Follow the path through {phases.length} key waypoints. Your heart rate zones will guide you.
            </p>
          </div>

          {/* Route Visualization */}
          <div className="relative">
            {/* Connecting Path */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-indigo-500 to-purple-500"></div>

            {/* Waypoints */}
            <div className="space-y-6">
              {phases.map((phase, index) => {
                const PhaseIcon = getPhaseIcon(index);
                return (
                  <div key={index} className="relative flex items-start gap-4">
                    {/* Icon */}
                    <div className={`relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 border-2 ${getZoneBorder(phase.zone)} flex items-center justify-center flex-shrink-0`}>
                      <PhaseIcon className="w-5 h-5 text-white" strokeWidth={1.5} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-800/50">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-white mb-1">
                            {index === 0 ? 'Start' : index === phases.length - 1 ? 'Finish' : `Waypoint ${index}`}
                          </h4>
                          <p className="text-slate-400 text-sm">{phase.distance.toFixed(1)} km</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`w-8 h-8 rounded-full ${getZoneColor(phase.zone)} flex items-center justify-center text-white text-sm`}>
                            {phase.zone}
                          </span>
                        </div>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {phase.narrative.length > 100 
                          ? phase.narrative.substring(0, 100) + '...' 
                          : phase.narrative}
                      </p>
                      {phase.powerUp && (
                        <div className="mt-2 flex items-center gap-2">
                          <Zap className="w-4 h-4 text-amber-400" strokeWidth={1.5} />
                          <span className="text-amber-400 text-sm">{phase.powerUp}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Zone Legend */}
          <div className="mt-8 bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-800/50">
            <h4 className="text-white mb-3">Heart Rate Zones</h4>
            <div className="grid grid-cols-5 gap-2">
              {[
                { zone: 1, label: 'Recovery', color: 'bg-cyan-500' },
                { zone: 2, label: 'Easy', color: 'bg-emerald-500' },
                { zone: 3, label: 'Tempo', color: 'bg-yellow-500' },
                { zone: 4, label: 'Hard', color: 'bg-orange-500' },
                { zone: 5, label: 'Max', color: 'bg-red-500' },
              ].map((item) => (
                <div key={item.zone} className="text-center">
                  <div className={`w-full h-8 rounded ${item.color} mb-1 flex items-center justify-center text-white`}>
                    {item.zone}
                  </div>
                  <p className="text-slate-400 text-xs">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Start Button */}
        <div className="p-6 border-t border-slate-800/50">
          <button
            onClick={onStart}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl text-white flex items-center justify-center gap-2 hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg"
          >
            <span>Start Quest</span>
            <ChevronRight className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}