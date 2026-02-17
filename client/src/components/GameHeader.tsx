import { Link } from 'wouter';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import { useState, useEffect } from 'react';

interface GameHeaderProps {
  title: string;
  score: number;
  timeLeft: number;
  totalTime: number;
}

export function GameHeader({ title, score, timeLeft, totalTime }: GameHeaderProps) {
  const [muted, setMuted] = useState(false);

  // Simple progress calculation
  const progress = (timeLeft / totalTime) * 100;
  
  // Color changes based on urgency
  const timerColor = progress > 50 ? 'bg-green-500' : progress > 20 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex justify-between items-center mb-4">
        <Link href="/" className="inline-flex items-center text-slate-600 hover:text-slate-900 font-bold transition-colors">
          <div className="bg-white p-2 rounded-full shadow-md mr-2 border border-slate-200">
            <ArrowLeft className="w-6 h-6" />
          </div>
          Back
        </Link>
        
        <h1 className="text-2xl md:text-3xl text-primary font-display hidden md:block">
          {title}
        </h1>
        
        <button 
          onClick={() => setMuted(!muted)}
          className="bg-white p-2 rounded-full shadow-md border border-slate-200 text-slate-600 hover:text-primary transition-colors"
        >
          {muted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </div>

      {/* Stats Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-lg border-2 border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center">
        
        {/* Score */}
        <div className="flex items-center gap-3">
          <span className="text-slate-400 font-bold uppercase tracking-wider text-sm">Score</span>
          <span className="text-3xl font-mono font-bold text-primary">{score}</span>
        </div>

        {/* Timer Bar */}
        <div className="flex-1 w-full max-w-md mx-4">
          <div className="flex justify-between text-xs font-bold text-slate-400 mb-1">
            <span>TIME LEFT</span>
            <span>{timeLeft}s</span>
          </div>
          <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div 
              className={`h-full ${timerColor} transition-all duration-1000 ease-linear`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
