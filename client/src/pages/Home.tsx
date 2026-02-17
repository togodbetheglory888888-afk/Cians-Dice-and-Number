import { Link, useLocation } from "wouter";
import { PushableButton } from "@/components/PushableButton";
import { motion } from "framer-motion";
import { Calculator, Grip, Hash, Coins, Divide } from "lucide-react";

export default function Home() {
  const [_, setLocation] = useLocation();

  const modes = [
    { id: 'whole_numbers', label: 'Whole Numbers', icon: <Hash className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
    { id: 'fractions', label: 'Fractions', icon: <Divide className="w-6 h-6" />, color: 'bg-purple-100 text-purple-600' },
    { id: 'decimals', label: 'Decimals', icon: <span className="text-xl font-bold">.00</span>, color: 'bg-green-100 text-green-600' },
    { id: 'money', label: 'Money (PHP)', icon: <Coins className="w-6 h-6" />, color: 'bg-yellow-100 text-yellow-600' },
    { id: 'integers', label: 'Integers', icon: <span className="text-xl font-bold">±</span>, color: 'bg-red-100 text-red-600' },
  ];

  return (
    <div className="min-h-screen py-12 px-4 flex flex-col items-center justify-center">
      
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16 max-w-3xl"
      >
        <div className="inline-block p-4 bg-white rounded-full shadow-xl mb-6 rotate-3 hover:rotate-6 transition-transform">
          <Calculator className="w-16 h-16 text-primary" />
        </div>
        <h1 className="text-5xl md:text-7xl font-display text-primary mb-6 drop-shadow-sm">
          Cian’s Dice & Numbers
        </h1>
        <p className="text-xl text-slate-600 font-medium max-w-lg mx-auto leading-relaxed">
          Master math with the power of dice! Choose a mode below to start your adventure.
        </p>
      </motion.div>

      {/* Game Modes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full">
        {modes.map((mode, index) => (
          <motion.div
            key={mode.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-slate-100 hover:border-primary/20 transition-colors h-full flex flex-col items-center text-center">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${mode.color}`}>
                {mode.icon}
              </div>
              <h3 className="text-2xl mb-2">{mode.label}</h3>
              <p className="text-slate-500 mb-8 text-sm">
                Test your skills with {mode.label.toLowerCase()} problems.
              </p>
              
              <div className="mt-auto w-full">
                <Link href={`/game/${mode.id}`} className="w-full">
                  <PushableButton fullWidth>
                    Play Now
                  </PushableButton>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-slate-400 text-sm font-medium">
        v2.0 • Educational Math Game
      </div>
    </div>
  );
}
