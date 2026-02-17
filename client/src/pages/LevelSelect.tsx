import { Link, useRoute } from "wouter";
import { PushableButton } from "@/components/PushableButton";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Zap, Brain } from "lucide-react";
import NotFound from "./not-found";

export default function LevelSelect() {
  const [match, params] = useRoute("/game/:mode");

  if (!match) return <NotFound />;

  const mode = params.mode;
  const modeName = mode.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());

  const levels = [
    { 
      id: 'easy', 
      label: 'Easy', 
      time: '60s', 
      desc: 'Great for beginners!',
      color: 'bg-green-100 text-green-700',
      icon: <Clock className="w-6 h-6" />
    },
    { 
      id: 'average', 
      label: 'Average', 
      time: '45s', 
      desc: 'A nice challenge.',
      color: 'bg-yellow-100 text-yellow-700',
      icon: <Zap className="w-6 h-6" />
    },
    { 
      id: 'difficult', 
      label: 'Difficult', 
      time: '30s', 
      desc: 'Only for experts!',
      color: 'bg-red-100 text-red-700',
      icon: <Brain className="w-6 h-6" />
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4 flex flex-col items-center justify-center bg-slate-50">
      <Link href="/" className="absolute top-8 left-8 text-slate-500 hover:text-slate-800 font-bold flex items-center gap-2 transition-colors">
        <ArrowLeft className="w-5 h-5" /> Back to Modes
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-bold uppercase tracking-wider text-sm mb-4 inline-block">
          {modeName} Mode
        </span>
        <h1 className="text-4xl md:text-5xl font-display text-slate-900 mt-4">
          Select Difficulty
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl w-full">
        {levels.map((level, idx) => (
          <motion.div
            key={level.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-slate-100 flex flex-col items-center text-center h-full hover:scale-105 transition-transform duration-300">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${level.color}`}>
                {level.icon}
              </div>
              
              <h2 className="text-3xl font-bold text-slate-800 mb-2">{level.label}</h2>
              <p className="text-slate-500 font-medium mb-1">{level.time} Timer</p>
              <p className="text-slate-400 text-sm mb-8">{level.desc}</p>
              
              <div className="mt-auto w-full">
                <Link href={`/play/${mode}/${level.id}`} className="w-full">
                  <PushableButton 
                    fullWidth 
                    variant={level.id === 'difficult' ? 'danger' : level.id === 'average' ? 'secondary' : 'accent'}
                  >
                    Start Game
                  </PushableButton>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
