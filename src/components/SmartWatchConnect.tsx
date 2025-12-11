import { useState } from 'react';
import { Watch, Check, Bluetooth } from 'lucide-react';

interface SmartWatchConnectProps {
  onNext: () => void;
}

export function SmartWatchConnect({ onNext }: SmartWatchConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
    }, 2000);
  };

  return (
    <div className="relative w-full h-full flex flex-col p-8 pt-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="mb-8 relative">
          {isConnecting && (
            <div className="absolute inset-0 bg-blue-500/30 blur-2xl animate-pulse"></div>
          )}
          {isConnected ? (
            <div className="relative">
              <div className="absolute inset-0 bg-green-500/30 blur-2xl"></div>
              <Check className="w-24 h-24 text-green-400 relative" strokeWidth={1.5} />
            </div>
          ) : (
            <Watch className="w-24 h-24 text-slate-400 relative" strokeWidth={1.5} />
          )}
        </div>

        <h2 className="text-3xl text-white mb-3 text-center">
          {isConnected ? 'Connected!' : 'Connect Your Smartwatch'}
        </h2>
        <p className="text-slate-400 text-center max-w-xs mb-8">
          {isConnected 
            ? 'Your heart rate zones have been calibrated' 
            : 'We need your heart rate data to personalize your adventure'}
        </p>

        {isConnected && (
          <div className="w-full bg-slate-800/50 rounded-xl p-4 mb-8 border border-slate-700/50">
            <div className="flex justify-between items-center mb-3">
              <span className="text-slate-400">Resting HR</span>
              <span className="text-white">62 bpm</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Max HR</span>
              <span className="text-white">178 bpm</span>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {!isConnected ? (
          <button
            onClick={handleConnect}
            disabled={isConnecting}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-2xl shadow-lg shadow-blue-900/50 hover:shadow-blue-900/70 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isConnecting ? (
              <>
                <Bluetooth className="w-5 h-5 animate-pulse" />
                Connecting...
              </>
            ) : (
              <>
                <Bluetooth className="w-5 h-5" />
                Connect Watch
              </>
            )}
          </button>
        ) : (
          <button
            onClick={onNext}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-2xl shadow-lg shadow-purple-900/50 hover:shadow-purple-900/70 transition-all active:scale-95"
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
