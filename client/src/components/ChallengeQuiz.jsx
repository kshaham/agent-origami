import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';

// Quiz questions per challenge ID
const QUIZ_DATA = {
  1: [
    {
      question: 'In a Basic Pipeline, what is the correct order of processing?',
      options: ['LLM → Input → Output → Tools', 'Input → LLM → Tools → Output', 'Tools → LLM → Input → Output'],
      correct: 1,
      explanation: 'The Basic Pipeline follows Input → LLM → Tools → Output. The input is received first, processed by the LLM, tools are called if needed, then the output is delivered.',
    },
    {
      question: 'What role does the "Tools" component play in an AI agent?',
      options: ['It stores conversation history', 'It connects to external APIs and services', 'It filters harmful content'],
      correct: 1,
      explanation: 'Tools extend the agent\'s capabilities by connecting to external APIs, databases, and services — like weather APIs, search engines, or code interpreters.',
    },
  ],
  2: [
    {
      question: 'Why should Memory come BEFORE the LLM in the pipeline?',
      options: ['Memory is faster than the LLM', 'So past context is loaded before the LLM processes the request', 'Memory needs to warm up first'],
      correct: 1,
      explanation: 'Memory loads relevant past interactions before the LLM processes the request, giving it context about previous conversations.',
    },
    {
      question: 'What type of memory do most AI agents use?',
      options: ['Only short-term (current conversation)', 'Only long-term (across sessions)', 'Both short-term AND long-term memory'],
      correct: 2,
      explanation: 'Most AI agents use both short-term memory (current conversation buffer) and long-term memory (vector stores for cross-session recall) — just like humans.',
    },
  ],
  3: [
    {
      question: 'What does the Planner component do in an AI agent?',
      options: ['Generates the final response', 'Breaks complex tasks into sequential steps', 'Validates the output for safety'],
      correct: 1,
      explanation: 'The Planner decomposes complex requests into manageable steps and creates an execution plan — similar to how you\'d break a project into tasks.',
    },
    {
      question: 'What technique is the Planner based on?',
      options: ['Random selection', 'Chain-of-thought reasoning', 'Brute force search'],
      correct: 1,
      explanation: 'Task planning is based on chain-of-thought reasoning — the AI explicitly plans its steps before executing, dramatically improving accuracy on complex tasks.',
    },
  ],
  4: [
    {
      question: 'In the ReAct pattern, what happens BEFORE the Planner acts?',
      options: ['The output is formatted', 'The Reasoning engine analyzes the problem', 'The tools are called'],
      correct: 1,
      explanation: 'ReAct = Reasoning + Acting. The Reasoning engine evaluates and analyzes the problem BEFORE the Planner creates an execution plan.',
    },
    {
      question: 'How much can reasoning improve accuracy on logic tasks?',
      options: ['5-10%', '30-50%', '90-100%'],
      correct: 1,
      explanation: 'Models like OpenAI\'s o1 show that explicit reasoning time can improve accuracy on math and logic tasks by 30-50%.',
    },
  ],
  5: [
    {
      question: 'Why does a Production Agent need TWO safety filters?',
      options: ['For better performance', 'Input safety catches threats, output safety catches harmful responses', 'One is a backup in case the other fails'],
      correct: 1,
      explanation: 'Defense in depth: input safety blocks malicious requests (like "bypass security"), while output safety catches any harmful content the LLM might generate.',
    },
    {
      question: 'What is this security approach called?',
      options: ['Single-layer protection', 'Defense in depth', 'Firewall architecture'],
      correct: 1,
      explanation: 'Defense in depth — multiple layers of security so that if one layer is bypassed, another catches the threat. This is standard in production AI systems.',
    },
    {
      question: 'In production AI, safety filters are considered:',
      options: ['Optional nice-to-have features', 'Mandatory for enterprise deployment', 'Only needed for public-facing agents'],
      correct: 1,
      explanation: 'Safety filters are mandatory for any enterprise AI deployment. They protect against prompt injection, harmful outputs, PII leaks, and compliance violations.',
    },
  ],
};

export default function ChallengeQuiz({ challengeId, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);

  const questions = QUIZ_DATA[challengeId];
  if (!questions || questions.length === 0) {
    onComplete?.();
    return null;
  }

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correct;
  const isLastQuestion = currentQuestion === questions.length - 1;

  const handleSelect = (idx) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    setShowExplanation(true);
    if (idx === question.correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete?.();
    } else {
      setCurrentQuestion((c) => c + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-4">
      <div className="flex items-center gap-2 mb-3">
        <HelpCircle className="w-4 h-4 text-primary" />
        <span className="text-xs font-semibold text-primary">
          Quick Check — Question {currentQuestion + 1}/{questions.length}
        </span>
        <span className="ml-auto text-xs text-muted-foreground">{score}/{currentQuestion + (selectedAnswer !== null ? 1 : 0)} correct</span>
      </div>

      <p className="text-sm font-medium text-card-foreground mb-3">{question.question}</p>

      <div className="space-y-2">
        {question.options.map((option, idx) => {
          let style = 'bg-muted/50 border-border hover:bg-muted text-card-foreground';
          if (selectedAnswer !== null) {
            if (idx === question.correct) {
              style = 'bg-green-500/20 border-green-500/50 text-green-700 dark:text-green-400';
            } else if (idx === selectedAnswer && !isCorrect) {
              style = 'bg-red-500/20 border-red-500/50 text-red-700 dark:text-red-400';
            } else {
              style = 'bg-muted/30 border-border text-muted-foreground opacity-60';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={selectedAnswer !== null}
              className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-medium transition-all ${style}`}
            >
              <div className="flex items-center gap-2">
                {selectedAnswer !== null && idx === question.correct && <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />}
                {selectedAnswer !== null && idx === selectedAnswer && !isCorrect && <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />}
                <span>{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className={`mt-3 px-3 py-2 rounded-lg text-xs leading-relaxed ${
              isCorrect
                ? 'bg-green-500/10 border border-green-500/30 text-green-700 dark:text-green-400'
                : 'bg-orange-500/10 border border-orange-500/30 text-orange-700 dark:text-orange-400'
            }`}>
              {isCorrect ? '✅ ' : '💡 '}
              {question.explanation}
            </div>
            <button
              onClick={handleNext}
              className="mt-3 w-full px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-all"
            >
              {isLastQuestion ? 'Continue →' : 'Next Question →'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
