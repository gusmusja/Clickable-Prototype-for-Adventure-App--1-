import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { getArchetype } from '../data/archetypes';

interface BackstoryScreenProps {
  onNext: () => void;
  archetypeId: string;
}

export function BackstoryScreen({ onNext, archetypeId }: BackstoryScreenProps) {
  const [isGenerating, setIsGenerating] = useState(true);
  const [showText, setShowText] = useState(false);
  const archetype = getArchetype(archetypeId);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsGenerating(false);
      setShowText(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-8 pt-16 pb-12">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1643922379062-64106a0bd6d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9ybSUyMGNsb3VkcyUyMG1vdW50YWlufGVufDF8fHx8MTc2NTIwMjI3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-indigo-950/70 to-slate-950/95"></div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
        {isGenerating ? (
          <div className="text-center">
            <div className="mb-6 relative">
              <div className="absolute inset-0 bg-purple-600/30 blur-3xl animate-pulse"></div>
              <Sparkles className="w-16 h-16 text-purple-400 relative animate-pulse" strokeWidth={1.5} />
            </div>
            <p className="text-purple-300">Weaving your destiny...</p>
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in max-h-[600px] overflow-y-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl text-purple-300 mb-2">{archetype.backstory.title}</h2>
              <p className="text-purple-400">{archetype.title}</p>
            </div>
            
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/30 shadow-2xl">
              {archetype.backstory.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-white leading-relaxed mt-4 first:mt-0">
                  {paragraph}
                </p>
              ))}
              <p className="text-purple-300 leading-relaxed mt-4 italic">
                {archetype.backstory.call_to_action}
              </p>
            </div>

            {/* Abilities Preview */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/30 shadow-2xl">
              <h3 className="text-white mb-4">Your Abilities</h3>
              <div className="space-y-3">
                {archetype.abilities.map((ability, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-purple-300">{ability.name}</p>
                      <p className="text-slate-400">{ability.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Button */}
      {showText && (
        <div className="relative z-10 w-full animate-fade-in mt-4">
          <button
            onClick={onNext}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-2xl shadow-lg shadow-purple-900/50 hover:shadow-purple-900/70 transition-all active:scale-95"
          >
            Enter the World
          </button>
        </div>
      )}
    </div>
  );
}