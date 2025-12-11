import { useState } from 'react';
import { Cloud, Flame, Moon, Snowflake } from 'lucide-react';

interface AvatarSelectionProps {
  onArchetypeSelect: (archetypeId: string) => void;
}

const archetypes = [
  {
    id: 'storm-warden',
    name: 'Storm Warden',
    world: 'Fantasy',
    description: 'Harness lightning and thunder through your speed',
    icon: Cloud,
    gradient: 'from-indigo-600 to-purple-600',
    bgGradient: 'from-indigo-950/50 to-purple-950/50',
  },
  {
    id: 'shadow-hunter',
    name: 'Shadow Hunter',
    world: 'Fantasy',
    description: 'Move unseen through darkness and stealth',
    icon: Moon,
    gradient: 'from-slate-600 to-violet-600',
    bgGradient: 'from-slate-950/50 to-violet-950/50',
  },
  {
    id: 'ember-knight',
    name: 'Ember Knight',
    world: 'Fantasy',
    description: 'Channel eternal flame through passion and fury',
    icon: Flame,
    gradient: 'from-orange-600 to-red-600',
    bgGradient: 'from-orange-950/50 to-red-950/50',
  },
  {
    id: 'frost-sage',
    name: 'Frost Sage',
    world: 'Fantasy',
    description: 'Command ice and ancient wisdom with patience',
    icon: Snowflake,
    gradient: 'from-cyan-600 to-blue-600',
    bgGradient: 'from-cyan-950/50 to-blue-950/50',
  },
];

export function AvatarSelection({ onArchetypeSelect }: AvatarSelectionProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleContinue = () => {
    if (selected) {
      onArchetypeSelect(selected);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col p-6 pt-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="mb-8">
        <h2 className="text-3xl text-white mb-2">Choose Your Path</h2>
        <p className="text-slate-400">Select the archetype that calls to your soul</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {archetypes.map((archetype) => {
          const Icon = archetype.icon;
          const isSelected = selected === archetype.id;
          
          return (
            <button
              key={archetype.id}
              onClick={() => setSelected(archetype.id)}
              className={`w-full p-5 rounded-2xl border-2 transition-all ${
                isSelected
                  ? `border-purple-500 bg-gradient-to-r ${archetype.bgGradient} shadow-lg`
                  : 'border-slate-700/50 bg-slate-800/30 hover:border-slate-600'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${archetype.gradient} flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-white mb-1">{archetype.name}</h3>
                  <p className="text-slate-400">{archetype.description}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <button
        onClick={handleContinue}
        disabled={!selected}
        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-2xl shadow-lg shadow-purple-900/50 hover:shadow-purple-900/70 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
      >
        Continue
      </button>
    </div>
  );
}