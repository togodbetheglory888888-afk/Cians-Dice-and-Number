import { useState, useCallback } from 'react';

type Mode = 'whole_numbers' | 'fractions' | 'decimals' | 'money' | 'integers';
type Difficulty = 'easy' | 'average' | 'difficult';

interface Question {
  operand1: string;
  operand2: string;
  operator: string;
  answer: number; // For internal checking
  displayAnswer?: string; // For formats like fractions
}

export function useGameLogic(mode: Mode, difficulty: Difficulty) {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);

  const generateQuestion = useCallback((): Question => {
    const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
    const operators = ['+', '-', '*', '/'];

    // --- Whole Numbers ---
    if (mode === 'whole_numbers') {
      if (difficulty === 'easy') {
        const op = operators[getRandomInt(0, 1)]; // +, -
        const a = getRandomInt(1, 20);
        const b = getRandomInt(1, 20);
        return {
          operand1: a.toString(),
          operand2: b.toString(),
          operator: op,
          answer: op === '+' ? a + b : a - b
        };
      }
      if (difficulty === 'average') {
        const op = operators[getRandomInt(0, 2)]; // +, -, *
        const a = getRandomInt(1, 100);
        const b = getRandomInt(1, 20);
        let ans = 0;
        if(op === '+') ans = a + b;
        else if(op === '-') ans = a - b;
        else ans = a * b;
        return { operand1: a.toString(), operand2: b.toString(), operator: op, answer: ans };
      }
      if (difficulty === 'difficult') {
        // MDAS - simplified to single operation with bigger numbers for this "Dice" format 
        // Real MDAS requires more than 2 operands, but sticking to 3 dice format [A] [OP] [B]
        const op = operators[getRandomInt(0, 3)]; // +, -, *, /
        let a = getRandomInt(10, 500);
        let b = getRandomInt(2, 50);
        
        // Ensure division is clean
        if (op === '/') {
          const product = a * b;
          return { operand1: product.toString(), operand2: a.toString(), operator: '/', answer: b };
        }
        
        let ans = 0;
        switch(op) {
          case '+': ans = a + b; break;
          case '-': ans = a - b; break;
          case '*': ans = a * b; break;
        }
        return { operand1: a.toString(), operand2: b.toString(), operator: op, answer: ans };
      }
    }

    // --- Integers ---
    if (mode === 'integers') {
      const a = getRandomInt(-20, 20);
      const b = getRandomInt(-20, 20);
      const op = operators[getRandomInt(0, difficulty === 'easy' ? 1 : 2)]; // +, -, *
      
      let ans = 0;
      if (op === '+') ans = a + b;
      else if (op === '-') ans = a - b;
      else if (op === '*') ans = a * b;
      
      // For division/complex logic, fallback to simpler for MVP or expand
      
      return {
        operand1: `(${a})`,
        operand2: `(${b})`,
        operator: op,
        answer: ans
      };
    }

    // --- Money ---
    if (mode === 'money') {
       const a = getRandomInt(1, 500);
       const b = getRandomInt(1, 500);
       const op = Math.random() > 0.5 ? '+' : '-';
       const ans = op === '+' ? a + b : a - b;
       return {
         operand1: `₱${a}`,
         operand2: `₱${b}`,
         operator: op,
         answer: ans
       };
    }

    // --- Decimals ---
    if (mode === 'decimals') {
       const precision = difficulty === 'easy' ? 10 : 100;
       const a = getRandomInt(1, 100) / (difficulty === 'easy' ? 10 : 1);
       const b = getRandomInt(1, 100) / (difficulty === 'easy' ? 10 : 1);
       const op = Math.random() > 0.5 ? '+' : '-';
       
       let ans = op === '+' ? a + b : a - b;
       // Fix floating point issues roughly
       ans = Math.round(ans * 100) / 100;
       
       return {
         operand1: a.toString(),
         operand2: b.toString(),
         operator: op,
         answer: ans
       };
    }
    
    // --- Fractions ---
    if (mode === 'fractions') {
      // Simplified: Same denominator addition/subtraction
      const denom = getRandomInt(2, 12);
      const num1 = getRandomInt(1, denom * 2);
      const num2 = getRandomInt(1, denom);
      
      const op = Math.random() > 0.5 ? '+' : '-';
      let ansNum = op === '+' ? num1 + num2 : num1 - num2;
      
      return {
        operand1: `${num1}/${denom}`,
        operand2: `${num2}/${denom}`,
        operator: op,
        answer: ansNum / denom, // Numeric value for checking if they enter decimal
        displayAnswer: `${ansNum}/${denom}` // We might need to parse fraction input, but keep simple for now
      };
    }

    // Default fallback
    return { operand1: '1', operand2: '1', operator: '+', answer: 2 };

  }, [mode, difficulty]);

  return { generateQuestion, currentQuestion, setCurrentQuestion };
}
