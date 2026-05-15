import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw, Trophy, Brain, Home, CheckCircle, XCircle, Sparkles } from 'lucide-react';

interface MentalMathGameProps {
  onBack: () => void;
}

type Exercise = {
  type: string;
  prompt: string;
  answer: string;
  options: string[];
  hint: string;
  explanation: string;
};

function shuffleArray<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function createNumberOptions(answer: number, spread = 6) {
  const options = new Set<number>([answer]);

  while (options.size < 4) {
    const offset = Math.floor(Math.random() * (spread * 2 + 1)) - spread;
    const candidate = answer + offset;

    if (candidate >= 0 && candidate !== answer) {
      options.add(candidate);
    }
  }

  return shuffleArray(Array.from(options)).map(String);
}

function generateExercise(level: number): Exercise {
  const quickAdd = () => {
    const max = level <= 2 ? 20 : level <= 4 ? 50 : 99;
    const a = Math.floor(Math.random() * max) + 1;
    const b = Math.floor(Math.random() * max) + 1;
    const answer = a + b;

    return {
      type: 'جمع سريع',
      prompt: `${a} + ${b} = ؟`,
      answer: String(answer),
      options: createNumberOptions(answer, 8),
      hint: 'اجمع العشرات أولاً ثم الوحدات.',
      explanation: `${a} + ${b} = ${answer}`,
    };
  };

  const quickSubtract = () => {
    const max = level <= 2 ? 20 : level <= 4 ? 60 : 99;
    let a = Math.floor(Math.random() * max) + 10;
    let b = Math.floor(Math.random() * max) + 1;

    if (b > a) {
      [a, b] = [b, a];
    }

    const answer = a - b;

    return {
      type: 'طرح ذهني',
      prompt: `${a} - ${b} = ؟`,
      answer: String(answer),
      options: createNumberOptions(answer, 7),
      hint: 'يمكنك الطرح على مرحلتين.',
      explanation: `${a} - ${b} = ${answer}`,
    };
  };

  const missingNumber = () => {
    const max = level <= 2 ? 20 : level <= 4 ? 40 : 70;
    const hidden = Math.floor(Math.random() * max) + 1;
    const add = Math.floor(Math.random() * Math.max(10, level * 4)) + 2;
    const total = hidden + add;

    return {
      type: 'العدد الناقص',
      prompt: `؟ + ${add} = ${total}`,
      answer: String(hidden),
      options: createNumberOptions(hidden, 6),
      hint: 'ابحث عن العدد الذي إذا جمعته مع العدد المعطى تحصل على المجموع.',
      explanation: `${total} - ${add} = ${hidden}`,
    };
  };

  const compareExpressions = () => {
    const max = level <= 2 ? 15 : level <= 4 ? 30 : 60;
    const leftA = Math.floor(Math.random() * max) + 1;
    const leftB = Math.floor(Math.random() * max) + 1;
    const rightA = Math.floor(Math.random() * max) + 1;
    const rightB = Math.floor(Math.random() * max) + 1;
    const useSubtract = Math.random() > 0.5;

    const leftValue = useSubtract ? Math.max(leftA, leftB) - Math.min(leftA, leftB) : leftA + leftB;
    const rightValue = useSubtract ? Math.max(rightA, rightB) - Math.min(rightA, rightB) : rightA + rightB;
    const symbol = leftValue > rightValue ? '>' : leftValue < rightValue ? '<' : '=';
    const leftText = useSubtract
      ? `${Math.max(leftA, leftB)} - ${Math.min(leftA, leftB)}`
      : `${leftA} + ${leftB}`;
    const rightText = useSubtract
      ? `${Math.max(rightA, rightB)} - ${Math.min(rightA, rightB)}`
      : `${rightA} + ${rightB}`;

    return {
      type: 'قارن بين عمليتين',
      prompt: `${leftText} ؟ ${rightText}`,
      answer: symbol,
      options: ['>', '<', '='],
      hint: 'احسب كل جهة ثم قارن النتيجتين.',
      explanation: `${leftText} = ${leftValue} و ${rightText} = ${rightValue} إذن الرمز الصحيح هو ${symbol}`,
    };
  };

  const doubleOrHalf = () => {
    const isDouble = Math.random() > 0.5;
    const base = level <= 2
      ? Math.floor(Math.random() * 12) + 2
      : level <= 4
      ? Math.floor(Math.random() * 25) + 2
      : Math.floor(Math.random() * 40) + 2;

    if (isDouble) {
      const answer = base * 2;
      return {
        type: 'الضعف',
        prompt: `ما ضعف ${base} ؟`,
        answer: String(answer),
        options: createNumberOptions(answer, 8),
        hint: 'الضعف يعني جمع العدد مع نفسه.',
        explanation: `ضعف ${base} هو ${base} + ${base} = ${answer}`,
      };
    }

    const evenBase = base * 2;
    const answer = evenBase / 2;
    return {
      type: 'النصف',
      prompt: `ما نصف ${evenBase} ؟`,
      answer: String(answer),
      options: createNumberOptions(answer, 6),
      hint: 'النصف يعني تقسيم العدد إلى جزأين متساويين.',
      explanation: `نصف ${evenBase} هو ${answer}`,
    };
  };

  const chainCalculation = () => {
    const start = level <= 2
      ? Math.floor(Math.random() * 20) + 5
      : level <= 4
      ? Math.floor(Math.random() * 40) + 10
      : Math.floor(Math.random() * 70) + 20;
    const add = Math.floor(Math.random() * 9) + 2;
    const subtract = Math.floor(Math.random() * 7) + 1;
    const answer = start + add - subtract;

    return {
      type: 'خطوات متتالية',
      prompt: `ابدأ من ${start} ثم أضف ${add} ثم اطرح ${subtract}. ما النتيجة؟`,
      answer: String(answer),
      options: createNumberOptions(answer, 7),
      hint: 'احسب خطوة خطوة.',
      explanation: `${start} + ${add} = ${start + add} ثم ${start + add} - ${subtract} = ${answer}`,
    };
  };

  const builders = [quickAdd, quickSubtract, missingNumber, doubleOrHalf];

  if (level >= 2) builders.push(chainCalculation);
  if (level >= 3) builders.push(compareExpressions);

  const build = builders[Math.floor(Math.random() * builders.length)];
  return build();
}

export default function MentalMathGame({ onBack }: MentalMathGameProps) {
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);
  const [exercise, setExercise] = useState<Exercise>(() => generateExercise(1));
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  const nextExercise = useCallback(() => {
    const nextCount = questionCount + 1;
    setQuestionCount(nextCount);

    if (nextCount >= 12) {
      setShowResult(true);
      return;
    }

    const nextLevel = Math.min(Math.floor(nextCount / 3) + 1, 5);
    setLevel(nextLevel);
    setExercise(generateExercise(nextLevel));
    setSelectedAnswer(null);
    setIsCorrect(null);
  }, [questionCount]);

  const handleAnswer = (option: string) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);
    const correct = option === exercise.answer;
    setIsCorrect(correct);

    if (correct) {
      setScore((current) => current + level * 10);
      setCorrectAnswers((current) => current + 1);
    }

    window.setTimeout(() => {
      nextExercise();
    }, 1500);
  };

  const restart = () => {
    setLevel(1);
    setScore(0);
    setQuestionCount(0);
    setExercise(generateExercise(1));
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowResult(false);
    setCorrectAnswers(0);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <button onClick={onBack} className="p-3 rounded-2xl bg-white shadow-md hover:shadow-lg transition-shadow">
            <Home className="w-6 h-6 text-gray-600" />
          </button>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-md">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span className="font-bold text-gray-800">{score}</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-md">
              <Brain className="w-5 h-5 text-fuchsia-500" />
              <span className="font-bold text-gray-800">المستوى {level}</span>
            </div>
          </div>
        </motion.div>

        <div className="bg-white rounded-2xl p-4 shadow-md mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>التمرين {questionCount + 1} من 12</span>
            <span>إجابات صحيحة: {correctAnswers}</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-fuchsia-500 to-purple-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(questionCount / 12) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={`exercise-${questionCount}`}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              className="bg-white rounded-3xl shadow-lg p-8 text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fuchsia-50 text-fuchsia-700 font-bold mb-4">
                <Sparkles className="w-4 h-4" />
                {exercise.type}
              </div>

              <h2 className="text-2xl md:text-4xl font-black text-gray-800 leading-relaxed mb-4">
                {exercise.prompt}
              </h2>
              <p className="text-gray-500 mb-8">تلميح: {exercise.hint}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {exercise.options.map((option, index) => {
                  const isSelected = selectedAnswer === option;
                  const isAnswer = exercise.answer === option;

                  return (
                    <motion.button
                      key={`${option}-${index}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      onClick={() => handleAnswer(option)}
                      disabled={selectedAnswer !== null}
                      whileHover={selectedAnswer === null ? { scale: 1.03 } : {}}
                      whileTap={selectedAnswer === null ? { scale: 0.97 } : {}}
                      className={`p-5 rounded-2xl text-2xl font-black transition-all ${
                        selectedAnswer === null
                          ? 'bg-gradient-to-br from-fuchsia-50 to-purple-50 text-gray-800 shadow-md hover:shadow-lg'
                          : isSelected && isCorrect
                          ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-lg'
                          : isSelected && !isCorrect
                          ? 'bg-gradient-to-br from-red-400 to-rose-500 text-white shadow-lg'
                          : !isCorrect && isAnswer
                          ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-2">
                        {isSelected && isCorrect ? <CheckCircle className="w-5 h-5" /> : null}
                        {isSelected && !isCorrect ? <XCircle className="w-5 h-5" /> : null}
                        {option}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {isCorrect !== null ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-6 rounded-2xl p-4 ${isCorrect ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}
                  >
                    <p className="font-bold text-lg mb-1">
                      {isCorrect ? 'إجابة ممتازة!' : 'حاول التركيز أكثر في التمرين القادم.'}
                    </p>
                    <p className="text-sm md:text-base">{exercise.explanation}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl shadow-lg p-8 text-center"
            >
              <Trophy className="w-20 h-20 text-amber-500 mx-auto mb-4" />
              <h2 className="text-3xl font-black text-gray-800 mb-2">أحسنت في الحساب الذهني!</h2>
              <p className="text-gray-600 mb-8">أنهيت مجموعة متنوعة من تمارين السرعة الذهنية بنجاح.</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="rounded-2xl bg-fuchsia-50 p-4">
                  <p className="text-sm text-gray-600">النقاط</p>
                  <p className="text-3xl font-black text-fuchsia-600">{score}</p>
                </div>
                <div className="rounded-2xl bg-green-50 p-4">
                  <p className="text-sm text-gray-600">الإجابات الصحيحة</p>
                  <p className="text-3xl font-black text-green-600">{correctAnswers}/12</p>
                </div>
                <div className="rounded-2xl bg-blue-50 p-4">
                  <p className="text-sm text-gray-600">آخر مستوى</p>
                  <p className="text-3xl font-black text-blue-600">{level}</p>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={restart} className="btn-primary text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2">
                  <RotateCcw className="w-5 h-5" />
                  تمارين جديدة
                </button>
                <button onClick={onBack} className="bg-gray-100 text-gray-700 px-8 py-3 rounded-2xl font-bold hover:bg-gray-200 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-5 h-5" />
                  العودة
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
