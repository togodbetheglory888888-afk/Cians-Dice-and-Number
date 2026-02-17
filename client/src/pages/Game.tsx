import { useState, useEffect, useRef } from "react";
import { useRoute, useLocation } from "wouter";
import { useGameLogic } from "@/hooks/use-game-logic";
import { GameHeader } from "@/components/GameHeader";
import { Dice } from "@/components/Dice";
import { PushableButton } from "@/components/PushableButton";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, RotateCcw } from "lucide-react";
import confetti from "canvas-confetti";
import { useCreateScore } from "@/hooks/use-scores";
import { useToast } from "@/hooks/use-toast";
import NotFound from "./not-found";

type GameState = 'playing' | 'rolling' | 'finished';

export default function Game() {
  const [match, params] = useRoute("/play/:mode/:difficulty");
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const { mutate: submitScore, isPending: isSubmitting } = useCreateScore();

  // Parse params
  if (!match) return <NotFound />;
  const mode = params.mode as any;
  const difficulty = params.difficulty as any;

  // Game Logic Hook
  const { generateQuestion, currentQuestion, setCurrentQuestion } = useGameLogic(mode, difficulty);

  // State
  const [gameState, setGameState] = useState<GameState>('rolling');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(
    difficulty === 'easy' ? 60 : difficulty === 'average' ? 45 : 30
  );
  const totalTime = difficulty === 'easy' ? 60 : difficulty === 'average' ? 45 : 30;
  const [userInput, setUserInput] = useState("");
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize Game
  useEffect(() => {
    startRound();
  }, []);

  // Timer
  useEffect(() => {
    if (gameState !== 'playing') return;
    
    if (timeLeft <= 0) {
      finishGame();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, gameState]);

  // Focus input when playing
  useEffect(() => {
    if (gameState === 'playing' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [gameState]);

  const startRound = () => {
    setGameState('rolling');
    setFeedback(null);
    setUserInput("");
    
    // Simulate dice roll time
    setTimeout(() => {
      const q = generateQuestion();
      setCurrentQuestion(q);
      setGameState('playing');
    }, 1500);
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion || gameState !== 'playing') return;

    // Check Answer
    // Logic for fractions vs numbers
    let isCorrect = false;
    
    if (mode === 'fractions') {
        // Simple string compare for now or specialized parsing
        // If user types "1/2" and answer is 0.5
        // This is simplified. Ideally we parse fractional input.
        // For MVP, assume they type decimal or exact fraction string match if we stored it
        // Since we stored `displayAnswer` in hook, let's use that if available
        if (currentQuestion.displayAnswer) {
            isCorrect = userInput.trim() === currentQuestion.displayAnswer;
        } else {
             // Fallback to numeric
             isCorrect = Math.abs(parseFloat(userInput) - currentQuestion.answer) < 0.01;
        }
    } else {
        // Numeric check
        const numInput = parseFloat(userInput);
        isCorrect = Math.abs(numInput - currentQuestion.answer) < 0.01;
    }

    if (isCorrect) {
      setScore(s => s + 1);
      setFeedback('correct');
      speak("Correct!");
      setTimeout(startRound, 1000);
    } else {
      setFeedback('wrong');
      speak("Try again!");
      
      // Shake animation on input (handled via framer motion key)
      setTimeout(() => setFeedback(null), 1000);
      setUserInput(""); // Clear for retry
    }
  };

  const finishGame = () => {
    setGameState('finished');
    speak("Time's up! Congratulations!");
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#3b82f6', '#eab308', '#ef4444', '#22c55e']
    });

    // Save score
    submitScore({
      playerName: "Player", // Could ask for name
      mode,
      difficulty,
      score,
      totalQuestions: score, // Tracking correct answers as total for now or calculate rounds
    }, {
      onSuccess: () => {
        toast({ title: "Score Saved!", description: "Your progress has been recorded." });
      },
      onError: () => {
        toast({ title: "Error", description: "Could not save score.", variant: "destructive" });
      }
    });
  };

  if (gameState === 'finished') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl max-w-md w-full text-center border-4 border-white ring-4 ring-primary/10"
        >
          <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-500">
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Check className="w-12 h-12" />
            </motion.div>
          </div>
          
          <h2 className="text-4xl font-display text-slate-800 mb-2">Great Job!</h2>
          <p className="text-slate-500 mb-8">You finished the {difficulty} level.</p>
          
          <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Final Score</p>
            <p className="text-5xl font-mono font-bold text-primary">{score}</p>
          </div>

          <div className="flex flex-col gap-4">
            <PushableButton fullWidth onClick={() => window.location.reload()}>
              <RotateCcw className="w-5 h-5" /> Play Again
            </PushableButton>
            <PushableButton fullWidth variant="secondary" onClick={() => setLocation('/')}>
              Back to Menu
            </PushableButton>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 flex flex-col items-center">
      <GameHeader 
        title={`${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode`}
        score={score}
        timeLeft={timeLeft}
        totalTime={totalTime}
      />

      <main className="w-full max-w-3xl flex flex-col items-center flex-1 justify-center">
        
        {/* Dice Container */}
        <div className="flex items-center justify-center gap-2 md:gap-6 mb-12">
           <Dice 
             value={currentQuestion?.operand1 || "?"} 
             isRolling={gameState === 'rolling'} 
             color="bg-white text-blue-600"
             delay={0}
           />
           
           <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center bg-slate-200 rounded-full text-2xl font-bold text-slate-600 shadow-inner">
             {gameState === 'rolling' ? '?' : currentQuestion?.operator}
           </div>
           
           <Dice 
             value={currentQuestion?.operand2 || "?"} 
             isRolling={gameState === 'rolling'} 
             color="bg-white text-purple-600"
             delay={0.1}
           />
           
           <div className="text-4xl font-bold text-slate-300">=</div>
           
           {/* Answer Box Placeholder */}
           <div className={`
             w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 
             rounded-2xl border-4 border-dashed 
             flex items-center justify-center bg-white/50
             ${feedback === 'correct' ? 'border-green-400 bg-green-50' : ''}
             ${feedback === 'wrong' ? 'border-red-400 bg-red-50' : 'border-slate-300'}
             transition-colors duration-300
           `}>
             {feedback === 'correct' ? <Check className="w-10 h-10 text-green-500" /> : <span className="text-slate-300 text-4xl">?</span>}
           </div>
        </div>

        {/* Input Area */}
        <form onSubmit={handleAnswer} className="w-full max-w-md relative">
          <input
            ref={inputRef}
            type={mode === 'fractions' || mode === 'money' || mode === 'integers' ? "text" : "number"}
            step="any"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={gameState !== 'playing' || feedback === 'correct'}
            placeholder="Type your answer..."
            className={`
              w-full text-center text-3xl font-bold py-6 px-6 
              rounded-3xl border-4 shadow-xl outline-none
              transition-all duration-200
              ${feedback === 'wrong' ? 'border-red-400 bg-red-50 text-red-600 animate-shake' : 'border-slate-200 bg-white focus:border-primary focus:ring-4 focus:ring-primary/20'}
            `}
          />
          
          <AnimatePresence>
            {userInput && gameState === 'playing' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                <button
                  type="submit"
                  className="bg-primary hover:bg-blue-600 text-white p-3 rounded-xl shadow-lg transition-colors"
                >
                  <Check className="w-6 h-6" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        {/* Helper Text */}
        <p className="mt-8 text-slate-400 font-medium">
          {mode === 'fractions' ? 'Enter fraction (e.g., 1/2)' : 'Press Enter to submit'}
        </p>

      </main>
    </div>
  );
}
