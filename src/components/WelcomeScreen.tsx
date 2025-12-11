import { Zap } from 'lucide-react';

interface WelcomeScreenProps {
  onNext: () => void;
}

export function WelcomeScreen({ onNext }: WelcomeScreenProps) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-8 pt-16 pb-12">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1695868670981-860588bedd84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZmFudGFzeSUyMGZvcmVzdCUyMHN0b3JtfGVufDF8fHx8MTc2NTIwMjI3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/80 to-slate-950"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center flex-1 justify-center -mt-12">
        <div className="mb-6 relative">
          <div className="absolute inset-0 bg-purple-600/30 blur-3xl animate-pulse"></div>
          <Zap className="w-20 h-20 text-purple-400 relative" strokeWidth={1.5} />
        </div>
        
        <h1 className="text-5xl text-white mb-3 tracking-tight text-center">
          PulseSaga
        </h1>
        <p className="text-purple-300 text-center max-w-xs">
          Transform every run into an epic adventure
        </p>
      </div>

      {/* CTA Button */}
      <div className="relative z-10 w-full">
        <button
          onClick={onNext}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-2xl shadow-lg shadow-purple-900/50 hover:shadow-purple-900/70 transition-all active:scale-95"
        >
          Begin Your Journey
        </button>
        <p className="text-slate-500 text-center mt-4">
          Every step tells a story
        </p>
      </div>
    </div>
  );
}
