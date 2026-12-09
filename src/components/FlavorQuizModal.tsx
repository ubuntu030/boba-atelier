import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles, X } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import type { Drink } from '../types/menu';
import { asset } from '../utils/asset';

interface FlavorQuizModalProps {
  isOpen: boolean;
  drinks: Drink[];
  onClose: () => void;
  onOrderResult: (drink: Drink) => void;
}

export function FlavorQuizModal({
  isOpen,
  drinks,
  onClose,
  onOrderResult,
}: FlavorQuizModalProps) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [matchedDrink, setMatchedDrink] = useState<Drink | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setStep(0);
      setScores({});
      setMatchedDrink(null);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSelectOption = (optionScores: Record<string, number>) => {
    const updated = { ...scores };
    for (const [drinkId, pts] of Object.entries(optionScores)) {
      updated[drinkId] = (updated[drinkId] ?? 0) + pts;
    }
    setScores(updated);

    if (step + 1 < QUIZ_QUESTIONS.length) {
      setStep((s) => s + 1);
    } else {
      let best = drinks[0];
      let bestScore = -1;
      for (const d of drinks) {
        const sc = updated[d.id] ?? 0;
        if (sc > bestScore) {
          bestScore = sc;
          best = d;
        }
      }
      setMatchedDrink(best);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setScores({});
    setMatchedDrink(null);
  };

  const currentQuestion = QUIZ_QUESTIONS[step];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="命定珍奶風味測驗"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D0705]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.28 }}
            data-lenis-prevent
            className="glass-panel relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[32px] bg-[#21150F]/95 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[#D8A878] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#E59A46]" />
                {matchedDrink ? 'Your Boba Match' : currentQuestion.stepLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="關閉測驗視窗"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#C2AB96] hover:bg-[#D8A878]/15 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!matchedDrink ? (
              <div className="mt-5">
                {/* Progress bar */}
                <div className="mb-6 flex gap-2">
                  {QUIZ_QUESTIONS.map((q, idx) => (
                    <div
                      key={q.id}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        idx <= step ? 'bg-[#D8A878]' : 'bg-[#D8A878]/20'
                      }`}
                    />
                  ))}
                </div>

                <h3 className="font-serif-tc text-xl font-bold text-[#F5E9DC] sm:text-2xl">
                  {currentQuestion.question}
                </h3>

                <div className="mt-6 space-y-3">
                  {currentQuestion.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt.scores)}
                      className="glass-pill group flex w-full flex-col rounded-2xl p-4 text-left transition-all duration-200 hover:border-[#D8A878]/50 hover:bg-[#D8A878]/14"
                    >
                      <span className="text-sm font-bold text-[#F5E9DC] group-hover:text-[#D8A878]">
                        {opt.label}
                      </span>
                      <span className="mt-1 text-xs text-[#C2AB96]">{opt.subtitle}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-4 text-center">
                <p className="text-xs text-[#C2AB96]">今日為你配對的靈魂飲品是</p>
                <h3 className="mt-1 font-serif-tc text-2xl font-bold text-[#D8A878]">
                  {matchedDrink.name}
                </h3>
                <p className="font-display text-xs tracking-[0.2em] text-[#C2AB96] uppercase">
                  {matchedDrink.englishName}
                </p>

                <div className="my-5 flex justify-center">
                  <img
                    src={asset(matchedDrink.image)}
                    alt={matchedDrink.name}
                    className="cup-glow h-52 w-auto object-contain"
                  />
                </div>

                <p className="mx-auto max-w-sm text-xs leading-relaxed text-[#F5E9DC]/90">
                  {matchedDrink.description}
                </p>

                <div className="mt-4 inline-flex rounded-full bg-[#150D09]/80 px-4 py-1.5 text-xs text-[#D8A878]">
                  調飲師建議：{matchedDrink.recommendedSweetness} · {matchedDrink.recommendedIce}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="glass-pill inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-xs font-semibold text-[#C2AB96] hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    重新測驗
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOrderResult(matchedDrink);
                    }}
                    className="inline-flex h-12 flex-[1.6] items-center justify-center rounded-full bg-[#4D7F7B] px-6 text-sm font-semibold text-white shadow-lg hover:bg-[#5D9490]"
                  >
                    依推薦比例客製點單
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
