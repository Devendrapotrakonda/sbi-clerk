
import React from 'react';
import { QuizQuestion } from '../types';

interface QuizCardProps {
  questionData: QuizQuestion;
  onAnswer: (answer: string) => void;
  selectedAnswer: string | null;
  questionNumber: number;
  totalQuestions: number;
}

const QuizCard: React.FC<QuizCardProps> = ({
  questionData,
  onAnswer,
  selectedAnswer,
  questionNumber,
  totalQuestions,
}) => {
  const { question, options, correctAnswer } = questionData;

  const getButtonClass = (option: string) => {
    if (!selectedAnswer) {
      return 'bg-slate-700 hover:bg-slate-600';
    }
    if (option === correctAnswer) {
      return 'bg-green-600';
    }
    if (option === selectedAnswer && option !== correctAnswer) {
      return 'bg-red-600';
    }
    return 'bg-slate-700 opacity-60';
  };

  return (
    <div className="bg-slate-800 p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-3xl border border-slate-700">
      <div className="mb-6">
        <p className="text-sm text-cyan-400 font-semibold mb-2">
          Question {questionNumber} / {totalQuestions}
        </p>
        <h2 className="text-2xl md:text-3xl font-bold leading-tight text-slate-100">{question}</h2>
      </div>
      <div className="flex flex-col space-y-3">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(option)}
            disabled={!!selectedAnswer}
            className={`w-full text-left p-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizCard;
