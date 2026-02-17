import { motion } from 'framer-motion';

interface DiceProps {
  value: string | number;
  isRolling: boolean;
  color?: string;
  delay?: number;
}

export function Dice({ value, isRolling, color = "bg-white", delay = 0 }: DiceProps) {
  return (
    <motion.div
      className={`
        w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 
        rounded-2xl border-b-8 border-r-4 border-slate-300 
        shadow-xl flex items-center justify-center 
        text-2xl md:text-3xl lg:text-4xl font-mono font-bold text-slate-700
        ${color} select-none
      `}
      animate={isRolling ? {
        rotate: [0, -10, 10, -10, 10, 0],
        y: [0, -20, 0, -10, 0],
        scale: [1, 1.1, 0.9, 1.05, 1],
      } : {
        rotate: 0,
        y: 0,
        scale: 1
      }}
      transition={{
        duration: 0.5,
        delay: delay,
        ease: "easeInOut"
      }}
    >
      {isRolling ? "?" : value}
    </motion.div>
  );
}
