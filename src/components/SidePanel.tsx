import { Home, User, Award, Settings, X } from 'lucide-react';

interface SidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (screen: string) => void;
  userData: {
    name: string;
    level: number;
    archetype: string;
  };
}

export function SidePanel({ isOpen, onClose, onNavigate, userData }: SidePanelProps) {
  const handleNavigate = (screen: string) => {
    onNavigate(screen);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        ></div>
      )}

      {/* Side Panel */}
      <div 
        className={`absolute top-0 left-0 h-full w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 z-50 transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 pt-20 border-b border-slate-700/50">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" strokeWidth={1.5} />
          </button>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
              <User className="w-6 h-6 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-white">{userData.name}</p>
              <p className="text-purple-400">{userData.archetype}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-purple-600/20 px-3 py-2 rounded-lg border border-purple-500/30 inline-flex">
            <Award className="w-4 h-4 text-purple-400" strokeWidth={1.5} />
            <span className="text-purple-300">Level {userData.level}</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="p-4">
          <nav className="space-y-2">
            <button
              onClick={() => handleNavigate('dashboard')}
              className="w-full flex items-center gap-3 p-4 rounded-xl text-left hover:bg-slate-700/50 transition-colors group"
            >
              <Home className="w-5 h-5 text-slate-400 group-hover:text-purple-400 transition-colors" strokeWidth={1.5} />
              <span className="text-white">Dashboard</span>
            </button>
            
            <button
              onClick={() => handleNavigate('quest-setup')}
              className="w-full flex items-center gap-3 p-4 rounded-xl text-left hover:bg-slate-700/50 transition-colors group"
            >
              <Award className="w-5 h-5 text-slate-400 group-hover:text-purple-400 transition-colors" strokeWidth={1.5} />
              <span className="text-white">Start New Quest</span>
            </button>

            <div className="pt-4 mt-4 border-t border-slate-700/50">
              <button
                onClick={() => handleNavigate('avatar-selection')}
                className="w-full flex items-center gap-3 p-4 rounded-xl text-left hover:bg-slate-700/50 transition-colors group"
              >
                <User className="w-5 h-5 text-slate-400 group-hover:text-purple-400 transition-colors" strokeWidth={1.5} />
                <span className="text-white">Change Avatar</span>
              </button>

              <button
                className="w-full flex items-center gap-3 p-4 rounded-xl text-left hover:bg-slate-700/50 transition-colors group opacity-50 cursor-not-allowed"
              >
                <Settings className="w-5 h-5 text-slate-400" strokeWidth={1.5} />
                <span className="text-white">Settings</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-slate-700/50">
          <p className="text-slate-500 text-center">PulseSaga v1.0</p>
        </div>
      </div>
    </>
  );
}
