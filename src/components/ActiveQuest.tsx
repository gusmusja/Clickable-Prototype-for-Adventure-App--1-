import { useState, useEffect } from 'react';
import { Heart, Timer, Activity, Volume2, Sword, Shield, Menu } from 'lucide-react';
import { getQuestNarrative, QuestPhase } from '../data/questNarratives';

interface ActiveQuestProps {
  adventureId: string;
  onComplete: () => void;
  onOpenMenu: () => void;
}

export function ActiveQuest({ adventureId, onComplete, onOpenMenu }: ActiveQuestProps) {
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Get quest phases for the selected adventure
  const questPhases = getQuestNarrative(adventureId);
  const currentPhase = questPhases[currentPhaseIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds(prev => {
        const next = prev + 1;
        
        // Check if we should move to next phase
        if (currentPhaseIndex < questPhases.length - 1) {
          const nextPhase = questPhases[currentPhaseIndex + 1];
          if (next >= nextPhase.time) {
            setCurrentPhaseIndex(currentPhaseIndex + 1);
          }
        }
        
        // Complete quest after final sprint
        if (next >= 48) {
          clearInterval(timer);
          setTimeout(onComplete, 1000);
        }
        
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentPhaseIndex, onComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getZoneColor = (zone: number) => {
    const colors = {
      1: 'from-blue-500 to-cyan-500',
      2: 'from-green-500 to-emerald-500',
      3: 'from-yellow-500 to-orange-500',
      4: 'from-orange-500 to-red-500',
      5: 'from-red-500 to-pink-500',
    };
    return colors[zone as keyof typeof colors] || colors[2];
  };

  const getZoneBorder = (zone: number) => {
    const colors = {
      1: 'border-cyan-500',
      2: 'border-emerald-500',
      3: 'border-orange-500',
      4: 'border-red-500',
      5: 'border-pink-500',
    };
    return colors[zone as keyof typeof colors] || colors[2];
  };

  return (
    <div className="relative w-full h-full flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background Effect */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1763901389245-56bfff100bd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFpbCUyMHJ1bm5pbmclMjBuaWdodHxlbnwxfHx8fDE3NjUyMDIyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-900/80 to-slate-950/90"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-6 pt-16">
        {/* Menu Button */}
        <div className="absolute top-6 right-6">
          <button
            onClick={onOpenMenu}
            className="p-2 text-slate-400 hover:text-white transition-colors bg-slate-900/50 backdrop-blur-sm rounded-lg"
          >
            <Menu className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>

        {/* Heart Rate Display */}
        <div className="mb-8">
          <div className={`relative rounded-3xl p-8 bg-gradient-to-br ${getZoneColor(currentPhase.zone)} shadow-2xl`}>
            <div className="absolute inset-0 bg-black/30 rounded-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Heart className="w-6 h-6 text-white animate-pulse" strokeWidth={2} fill="white" />
                  <span className="text-white">Heart Rate</span>
                </div>
                <span className="text-white px-3 py-1 bg-white/20 rounded-full">
                  Zone {currentPhase.zone}
                </span>
              </div>
              <p className="text-6xl text-white tracking-tight">{currentPhase.heartRate}</p>
              <p className="text-white/80 mt-1">beats per minute</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
            <div className="flex items-center gap-2 mb-2">
              <Timer className="w-4 h-4 text-purple-400" strokeWidth={1.5} />
              <span className="text-slate-400">Time</span>
            </div>
            <p className="text-2xl text-white">{formatTime(elapsedSeconds)}</p>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-blue-400" strokeWidth={1.5} />
              <span className="text-slate-400">Distance</span>
            </div>
            <p className="text-2xl text-white">{currentPhase.distance.toFixed(1)} km</p>
          </div>
        </div>

        {/* Power-ups / Warnings */}
        {currentPhase.powerUp && (
          <div className="mb-6 bg-gradient-to-r from-amber-600/20 to-orange-600/20 border-2 border-amber-500/50 rounded-xl p-4 flex items-center gap-3">
            <Sword className="w-6 h-6 text-amber-400 animate-pulse" strokeWidth={1.5} />
            <div>
              <p className="text-amber-300">{currentPhase.powerUp}</p>
            </div>
          </div>
        )}

        {currentPhase.warning && (
          <div className="mb-6 bg-gradient-to-r from-red-600/20 to-pink-600/20 border-2 border-red-500/50 rounded-xl p-4 flex items-center gap-3 animate-pulse">
            <Shield className="w-6 h-6 text-red-400" strokeWidth={1.5} />
            <div>
              <p className="text-red-300">Warning: Poisoned!</p>
            </div>
          </div>
        )}

        {currentPhase.special && (
          <div className="mb-6 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border-2 border-cyan-500/50 rounded-xl p-4 flex items-center gap-3">
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
            <div>
              <p className="text-cyan-300">{currentPhase.special}</p>
            </div>
          </div>
        )}

        {/* Narrative Box */}
        <div className={`flex-1 bg-slate-900/80 backdrop-blur-sm rounded-2xl p-6 border-2 ${getZoneBorder(currentPhase.zone)} shadow-xl relative overflow-hidden`}>
          <div className="absolute top-4 right-4">
            <Volume2 className="w-6 h-6 text-purple-400 animate-pulse" strokeWidth={1.5} />
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <p className="text-purple-300 mb-2">The Voice Speaks:</p>
              <p className="text-white text-lg leading-relaxed">
                {currentPhase.narrative}
              </p>
            </div>
          </div>
        </div>

        {/* Zone Indicator */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400">Target Zone</span>
            <span className="text-slate-300">Zone {currentPhase.zone}</span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((zone) => (
              <div
                key={zone}
                className={`flex-1 h-2 rounded-full transition-all ${
                  zone === currentPhase.zone
                    ? `bg-gradient-to-r ${getZoneColor(zone)}`
                    : 'bg-slate-700/50'
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}