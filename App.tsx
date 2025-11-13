import React, { useState, useCallback, useEffect, useRef } from 'react';
import { generateQuizQuestions } from './services/geminiService';
import { QuizQuestion, QuizState } from './types';
import Loader from './components/Loader';
import QuizCard from './components/QuizCard';
import ResultsSummary from './components/ResultsSummary';

const MAX_BUFFER_SIZE = 5;

const App: React.FC = () => {
  const [quizState, setQuizState] = useState<QuizState>('idle');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds

  const quizBuffer = useRef<QuizQuestion[][]>([]);
  const isBuffering = useRef(false);

  const fillBuffer = useCallback(async () => {
    if (isBuffering.current || quizBuffer.current.length >= MAX_BUFFER_SIZE) {
      return;
    }
    isBuffering.current = true;

    try {
      while (quizBuffer.current.length < MAX_BUFFER_SIZE) {
        const newQuiz = await generateQuizQuestions();
        if (newQuiz && newQuiz.length > 0) {
            quizBuffer.current.push(newQuiz);
        }
      }
    } catch (err) {
      console.error("Error filling quiz buffer:", err);
    } finally {
      isBuffering.current = false;
    }
  }, []);

  useEffect(() => {
    fillBuffer();
  }, [fillBuffer]);

  useEffect(() => {
    if (quizState !== 'active') {
      return;
    }

    if (timeLeft <= 0) {
      setQuizState('results');
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [quizState, timeLeft]);

  const startQuiz = useCallback(async () => {
    setError(null);
    
    // Attempt to replenish buffer in the background after a quiz is taken
    setTimeout(fillBuffer, 1000); 

    if (quizBuffer.current.length > 0) {
      const nextQuiz = quizBuffer.current.shift()!;
      setQuestions(nextQuiz);
      setScore(0);
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setUserAnswers(new Array(nextQuiz.length).fill(null));
      setTimeLeft(600);
      setQuizState('active');
    } else {
      setQuizState('loading');
      try {
        const fetchedQuestions = await generateQuizQuestions();
        setQuestions(fetchedQuestions);
        setScore(0);
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setUserAnswers(new Array(fetchedQuestions.length).fill(null));
        setTimeLeft(600);
        setQuizState('active');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        setQuizState('idle');
      }
    }
  }, [fillBuffer]);

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return;

    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);

    setSelectedAnswer(answer);
    if (answer === questions[currentQuestionIndex].correctAnswer) {
      setScore((prevScore) => prevScore + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      setSelectedAnswer(null);
    } else {
      setQuizState('results');
    }
  };
  
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  const renderContent = () => {
    switch (quizState) {
      case 'loading':
        return <Loader />;
      case 'active':
        return (
          <div className="w-full flex flex-col items-center">
            <div className="w-full max-w-3xl mb-4 text-right">
              <div className="bg-slate-700 inline-block px-4 py-2 rounded-lg font-mono text-2xl text-cyan-400">
                <i className="far fa-clock mr-2"></i>
                {formatTime(timeLeft)}
              </div>
            </div>
            <QuizCard
              questionData={questions[currentQuestionIndex]}
              onAnswer={handleAnswer}
              selectedAnswer={selectedAnswer}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
            />
            {selectedAnswer && (
              <button
                onClick={handleNextQuestion}
                className="mt-8 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-3 px-10 rounded-full transition-transform transform hover:scale-105 shadow-lg text-xl"
              >
                {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              </button>
            )}
          </div>
        );
      case 'results':
        const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
        return (
          <div className="text-center w-full max-w-4xl">
            <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700 mb-8">
              <h2 className="text-4xl font-bold text-cyan-400 mb-4">Quiz Complete!</h2>
              {timeLeft <= 0 && <p className="text-xl text-red-400 mb-4">Time's up!</p>}
              <p className="text-2xl mb-2 text-slate-200">
                You scored {score} out of {questions.length}
              </p>
              <p className="text-5xl font-extrabold text-white mb-8">{percentage}%</p>
              <button
                onClick={startQuiz}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-3 px-10 rounded-full transition-transform transform hover:scale-105 shadow-lg text-xl"
              >
                Try Again
              </button>
            </div>
            <ResultsSummary questions={questions} userAnswers={userAnswers} />
          </div>
        );
      case 'idle':
      default:
        return (
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
              <span className="text-cyan-400">Current Affairs</span> Quiz
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Test your knowledge with an AI-generated quiz. A new challenge awaits you every time!
            </p>
            <button
              onClick={startQuiz}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-4 px-12 rounded-full transition-transform transform hover:scale-105 shadow-lg text-2xl"
            >
              Start Quiz
            </button>
            {error && <p className="text-red-500 mt-4">{error}</p>}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-900 to-gray-900">
      <main className="w-full max-w-4xl flex items-center justify-center py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
