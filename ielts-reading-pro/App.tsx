
import React, { useState, useMemo } from 'react';
import { ieltsTestData } from './data';
import { UserAnswers, Question } from './types';

// Helper to determine band score based on correct answers
const calculateBandScore = (correctCount: number) => {
  if (correctCount >= 39) return "9.0";
  if (correctCount >= 37) return "8.5";
  if (correctCount >= 35) return "8.0";
  if (correctCount >= 33) return "7.5";
  if (correctCount >= 30) return "7.0";
  if (correctCount >= 27) return "6.5";
  if (correctCount >= 23) return "6.0";
  if (correctCount >= 19) return "5.5";
  if (correctCount >= 15) return "5.0";
  if (correctCount >= 13) return "4.5";
  if (correctCount >= 10) return "4.0";
  return "3.5 or below";
};

const App: React.FC = () => {
  const [currentPassageIdx, setCurrentPassageIdx] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const currentPassage = ieltsTestData.passages[currentPassageIdx];

  const handleAnswerChange = (qId: string, value: string) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const allQuestions = useMemo(() => {
    const questions: Question[] = [];
    ieltsTestData.passages.forEach(p => {
      p.questionGroups.forEach(g => {
        g.questions.forEach(q => {
          questions.push(q);
        });
      });
    });
    return questions;
  }, []);

  const totalCorrect = useMemo(() => {
    let count = 0;
    allQuestions.forEach(q => {
      const userVal = answers[q.id.toString()]?.trim().toLowerCase();
      if (!userVal) return;

      if (q.type === 'PICK_TWO') {
        const parts = userVal.split(',').map(s => s.trim().toUpperCase());
        const correctOnes = parts.filter(p => q.correctAnswers.map(c => c.toUpperCase()).includes(p));
        count += correctOnes.length;
      } else {
        const isCorrect = q.correctAnswers.some(ans => ans.toLowerCase() === userVal);
        if (isCorrect) count++;
      }
    });
    return count;
  }, [answers, allQuestions]);

  const handleSubmit = () => {
    setIsSubmitted(true);
    setShowResults(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isQuestionCorrect = (q: Question) => {
    if (!isSubmitted) return null;
    const userVal = answers[q.id.toString()]?.trim().toLowerCase();
    if (!userVal) return false;

    if (q.type === 'PICK_TWO') {
       const parts = userVal.split(',').map(s => s.trim().toUpperCase());
       const allIn = parts.every(p => q.correctAnswers.map(c => c.toUpperCase()).includes(p));
       return allIn && parts.length === q.correctAnswers.length;
    }

    return q.correctAnswers.some(ans => ans.toLowerCase() === userVal);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-indigo-700">IELTS Reading Pro</h1>
          <nav className="flex bg-slate-100 rounded-lg p-1">
            {ieltsTestData.passages.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setCurrentPassageIdx(idx)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  currentPassageIdx === idx
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Passage {idx + 1}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-6">
          {showResults && (
            <div className="flex flex-col items-end">
              <span className="text-sm text-slate-500 font-medium">Your Score</span>
              <span className="text-lg font-bold text-indigo-600">
                {totalCorrect}/40 (Band {calculateBandScore(totalCorrect)})
              </span>
            </div>
          )}
          {!isSubmitted && (
            <button
              onClick={handleSubmit}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-md"
            >
              Finish Test
            </button>
          )}
          {isSubmitted && (
            <button
              onClick={() => {
                setIsSubmitted(false);
                setShowResults(false);
                setAnswers({});
              }}
              className="bg-slate-200 text-slate-700 px-6 py-2 rounded-lg font-semibold hover:bg-slate-300 transition-colors"
            >
              Reset Test
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Panel: Reading Text */}
        <section className="w-1/2 overflow-y-auto bg-white border-r px-12 py-10">
          <div className="max-w-2xl mx-auto">
            <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-2 block">
              Reading Passage {currentPassageIdx + 1}
            </span>
            <h2 className="text-3xl font-bold text-slate-800 mb-2 leading-tight">
              {currentPassage.title}
            </h2>
            {currentPassage.subtitle && (
              <p className="text-lg text-slate-500 italic mb-8">
                {currentPassage.subtitle}
              </p>
            )}
            <div className="reading-text text-slate-700 text-lg space-y-6">
              {currentPassage.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Right Panel: Questions */}
        <section className="w-1/2 overflow-y-auto bg-slate-50 px-10 py-10">
          <div className="max-w-xl mx-auto">
            {currentPassage.questionGroups.map((group) => (
              <div key={group.id} className="mb-12 last:mb-0">
                <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-6 rounded-r-lg">
                  <h3 className="text-xl font-bold text-slate-800 mb-1">{group.title}</h3>
                  <p className="text-slate-600 italic text-sm">{group.instruction}</p>
                </div>

                {group.introText && (
                  <div className="mb-6 p-6 bg-white rounded-xl border-2 border-slate-100 shadow-sm whitespace-pre-wrap text-slate-700 leading-relaxed font-medium italic">
                    {group.introText}
                  </div>
                )}

                {group.imageUrl && (
                  <div className="mb-8 overflow-hidden rounded-xl border-2 border-slate-200 shadow-md bg-white p-2">
                    <img src={group.imageUrl} alt="Question helper" className="w-full h-auto object-contain" />
                  </div>
                )}

                <div className="space-y-6">
                  {group.questions.map((q) => (
                    <div 
                      key={q.id} 
                      className={`p-5 rounded-xl border-2 transition-all ${
                        isSubmitted 
                          ? isQuestionCorrect(q) 
                            ? 'bg-emerald-50 border-emerald-200' 
                            : 'bg-rose-50 border-rose-200'
                          : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'
                      }`}
                    >
                      <div className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm">
                          {q.number}
                        </span>
                        
                        <div className="flex-1">
                          {q.questionText && (
                            <p className="text-slate-800 mb-4 font-medium leading-relaxed">
                              {q.questionText}
                            </p>
                          )}

                          {/* Inputs based on type */}
                          {(q.type === 'TRUE_FALSE_NOT_GIVEN' || q.type === 'YES_NO_NOT_GIVEN') && (
                            <div className="flex flex-wrap gap-3">
                              {(q.type === 'TRUE_FALSE_NOT_GIVEN' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN']).map(option => (
                                <button
                                  key={option}
                                  disabled={isSubmitted}
                                  onClick={() => handleAnswerChange(q.id.toString(), option)}
                                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
                                    answers[q.id.toString()] === option
                                      ? 'bg-indigo-600 text-white border-indigo-600'
                                      : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                                  } ${isSubmitted && 'cursor-default opacity-80'}`}
                                >
                                  {option}
                                </button>
                              ))}
                            </div>
                          )}

                          {q.type === 'MULTIPLE_CHOICE' && (
                            <div className="grid grid-cols-2 gap-3">
                              {q.options?.map(option => (
                                <button
                                  key={option}
                                  disabled={isSubmitted}
                                  onClick={() => handleAnswerChange(q.id.toString(), option)}
                                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border text-left flex items-center gap-3 ${
                                    answers[q.id.toString()] === option
                                      ? 'bg-indigo-600 text-white border-indigo-600'
                                      : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                                  } ${isSubmitted && 'cursor-default opacity-80'}`}
                                >
                                  <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs">
                                    {option}
                                  </span>
                                  Option {option}
                                </button>
                              ))}
                            </div>
                          )}

                          {q.type === 'MATCHING' && (
                            <div className="grid grid-cols-4 gap-2">
                              {['A','B','C','D','E','F','G'].map(letter => (
                                <button
                                  key={letter}
                                  disabled={isSubmitted}
                                  onClick={() => handleAnswerChange(q.id.toString(), letter)}
                                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
                                    answers[q.id.toString()] === letter
                                      ? 'bg-indigo-600 text-white border-indigo-600'
                                      : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                                  } ${isSubmitted && 'cursor-default opacity-80'}`}
                                >
                                  {letter}
                                </button>
                              ))}
                            </div>
                          )}

                          {q.type === 'PICK_TWO' && (
                            <div className="space-y-2">
                              <p className="text-xs text-slate-500 mb-2 italic">Select exactly two letters (e.g., A, B)</p>
                              <div className="grid grid-cols-5 gap-2">
                                {['A','B','C','D','E'].map(letter => {
                                  const currentVal = answers[q.id.toString()] || '';
                                  const selectedLetters = currentVal.split(',').map(s => s.trim()).filter(s => s !== '');
                                  const isSelected = selectedLetters.includes(letter);
                                  
                                  return (
                                    <button
                                      key={letter}
                                      disabled={isSubmitted}
                                      onClick={() => {
                                        let next;
                                        if (isSelected) {
                                          next = selectedLetters.filter(l => l !== letter).join(', ');
                                        } else {
                                          if (selectedLetters.length >= 2) return;
                                          next = [...selectedLetters, letter].sort().join(', ');
                                        }
                                        handleAnswerChange(q.id.toString(), next);
                                      }}
                                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
                                        isSelected
                                          ? 'bg-indigo-600 text-white border-indigo-600'
                                          : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                                      } ${isSubmitted && 'cursor-default opacity-80'}`}
                                    >
                                      {letter}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {q.type === 'COMPLETION' && (
                            <input
                              type="text"
                              disabled={isSubmitted}
                              placeholder="Type letter (A-J)..."
                              value={answers[q.id.toString()] || ''}
                              onChange={(e) => handleAnswerChange(q.id.toString(), e.target.value)}
                              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-200 outline-none transition-all ${
                                isSubmitted 
                                  ? isQuestionCorrect(q) 
                                    ? 'border-emerald-500 bg-emerald-50' 
                                    : 'border-rose-500 bg-rose-50'
                                  : 'border-slate-200 focus:border-indigo-500'
                              }`}
                            />
                          )}

                          {/* Status Indicator */}
                          {isSubmitted && (
                            <div className="mt-3 flex items-center gap-2">
                              {isQuestionCorrect(q) ? (
                                <span className="text-emerald-600 flex items-center gap-1.5 text-sm font-bold">
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                  </svg>
                                  Correct
                                </span>
                              ) : (
                                <span className="text-rose-600 flex items-center gap-1.5 text-sm font-bold">
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                  Incorrect
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            
            {!isSubmitted && (
               <div className="mt-12 p-8 bg-indigo-600 rounded-2xl text-center text-white shadow-lg">
                  <h4 className="text-2xl font-bold mb-2">Ready to submit?</h4>
                  <p className="opacity-90 mb-6">Review your answers for all passages before finishing.</p>
                  <button
                    onClick={handleSubmit}
                    className="bg-white text-indigo-600 px-10 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors shadow-xl"
                  >
                    Finish and Grade
                  </button>
               </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer Navigation Overlay (Mobile optimized) */}
      <footer className="bg-white border-t p-3 md:hidden">
        <div className="flex justify-around">
            {ieltsTestData.passages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPassageIdx(idx)}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    currentPassageIdx === idx ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                }`}
              >
                {idx + 1}
              </button>
            ))}
        </div>
      </footer>
    </div>
  );
};

export default App;
