import React from 'react';
import { QuizQuestion } from '../types';

interface ResultsSummaryProps {
  questions: QuizQuestion[];
  userAnswers: (string | null)[];
}

const ResultsSummary: React.FC<ResultsSummaryProps> = ({ questions, userAnswers }) => {
  return (
    <div className="w-full max-w-4xl">
      <h3 className="text-3xl font-bold text-center mb-6 text-slate-100">Review Your Answers</h3>
      <div className="space-y-6">
        {questions.map((q, index) => {
          const userAnswer = userAnswers[index];
          const isCorrect = userAnswer === q.correctAnswer;
          const userDidNotAnswer = userAnswer === null;

          return (
            <div key={index} className="bg-slate-800 p-5 rounded-xl border border-slate-700 text-left">
              <p className="text-lg font-semibold text-slate-200 mb-3">
                <span className="text-cyan-400">Q{index + 1}:</span> {q.question}
              </p>
              <div className="space-y-2 text-md">
                <p className="text-green-400">
                  <i className="fas fa-check-circle mr-2"></i>
                  <strong>Correct Answer:</strong> {q.correctAnswer}
                </p>
                {userDidNotAnswer ? (
                   <p className="text-yellow-400">
                     <i className="fas fa-minus-circle mr-2"></i>
                     <strong>Your Answer:</strong> Not answered
                   </p>
                ) : isCorrect ? (
                  <p className="text-slate-300">
                    <i className="fas fa-check mr-2"></i>
                    <strong>Your Answer:</strong> {userAnswer}
                  </p>
                ) : (
                  <p className="text-red-400">
                    <i className="fas fa-times-circle mr-2"></i>
                    <strong>Your Answer:</strong> {userAnswer}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResultsSummary;
