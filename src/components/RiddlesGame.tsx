import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw, Trophy, Lightbulb, Home, CheckCircle, XCircle } from 'lucide-react';

interface RiddlesGameProps {
  onBack: () => void;
}

type Riddle = {
  category: string;
  difficulty: 'سهل' | 'متوسط';
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

const riddleBank: Riddle[] = [
  {
    category: 'لغز عددي',
    difficulty: 'سهل',
    question: 'في سلة 3 تفاحات، أضفنا إليها تفاحتين. كم أصبحت في السلة؟',
    options: ['4', '5', '6', '3'],
    answer: '5',
    explanation: '3 + 2 = 5.',
  },
  {
    category: 'ترتيب منطقي',
    difficulty: 'سهل',
    question: 'في سباق، جاء مروان قبل ليلى، وجاءت ليلى قبل سامي. من جاء أولاً؟',
    options: ['ليلى', 'سامي', 'مروان', 'لا نعرف'],
    answer: 'مروان',
    explanation: 'بما أن مروان قبل ليلى، وليلى قبل سامي، فمروان هو الأول.',
  },
  {
    category: 'اكتشف المختلف',
    difficulty: 'سهل',
    question: 'أي عدد لا ينتمي إلى المجموعة: 2، 4، 6، 7، 8؟',
    options: ['2', '4', '7', '8'],
    answer: '7',
    explanation: 'العدد 7 فردي، بينما باقي الأعداد زوجية.',
  },
  {
    category: 'تسلسل',
    difficulty: 'سهل',
    question: 'أكمل النمط: 5، 10، 15، 20، ؟',
    options: ['22', '24', '25', '30'],
    answer: '25',
    explanation: 'كل مرة نضيف 5، إذن العدد التالي هو 25.',
  },
  {
    category: 'تفكير سريع',
    difficulty: 'سهل',
    question: 'لدى سلمى 10 أقلام، أعطت صديقتها 4 أقلام. كم بقي معها؟',
    options: ['5', '6', '7', '4'],
    answer: '6',
    explanation: '10 - 4 = 6.',
  },
  {
    category: 'مجموعات',
    difficulty: 'متوسط',
    question: 'إذا كان لدينا 4 صناديق، وفي كل صندوق كرتان، فكم عدد الكرات؟',
    options: ['6', '8', '10', '12'],
    answer: '8',
    explanation: '4 × 2 = 8.',
  },
  {
    category: 'مقارنة',
    difficulty: 'متوسط',
    question: 'أي التعبيرين أكبر؟',
    options: ['12 + 3', '10 + 6', 'متساويان', 'لا يمكن المقارنة'],
    answer: '10 + 6',
    explanation: '12 + 3 = 15، و10 + 6 = 16، إذن 10 + 6 هو الأكبر.',
  },
  {
    category: 'العدد المخفي',
    difficulty: 'متوسط',
    question: 'أنا عدد، إذا أضفت إليَّ 5 أصبح الناتج 14. من أنا؟',
    options: ['7', '8', '9', '10'],
    answer: '9',
    explanation: 'العدد المطلوب هو 14 - 5 = 9.',
  },
  {
    category: 'ملاحظة',
    difficulty: 'متوسط',
    question: 'أي عددين مجموعهما 10؟',
    options: ['6 و 5', '7 و 3', '8 و 1', '9 و 2'],
    answer: '7 و 3',
    explanation: '7 + 3 = 10.',
  },
  {
    category: 'تسلسل منطقي',
    difficulty: 'متوسط',
    question: 'أكمل: 2، 4، 8، 16، ؟',
    options: ['18', '24', '30', '32'],
    answer: '32',
    explanation: 'كل مرة نضرب في 2.',
  },
  {
    category: 'تفكير مكاني',
    difficulty: 'سهل',
    question: 'إذا كان الكتاب فوق الطاولة، والطاولة فوق السجادة، فأين يوجد الكتاب؟',
    options: ['تحت السجادة', 'فوق السجادة', 'داخل الطاولة', 'خلف السجادة'],
    answer: 'فوق السجادة',
    explanation: 'الكتاب فوق الطاولة والطاولة فوق السجادة، إذن الكتاب فوق السجادة.',
  },
  {
    category: 'تحليل بسيط',
    difficulty: 'متوسط',
    question: 'مع أحمد 15 درهماً، اشترى لعبة بثمن 9 دراهم. كم بقي معه؟',
    options: ['5', '6', '7', '8'],
    answer: '6',
    explanation: '15 - 9 = 6.',
  },
  {
    category: 'ترتيب',
    difficulty: 'متوسط',
    question: 'أي ترتيب صحيح من الأصغر إلى الأكبر؟',
    options: ['14، 9، 20', '9، 14، 20', '20، 14، 9', '14، 20، 9'],
    answer: '9، 14، 20',
    explanation: 'الترتيب التصاعدي يبدأ من العدد الأصغر ثم الأكبر.',
  },
  {
    category: 'نصف وضعف',
    difficulty: 'سهل',
    question: 'ما نصف العدد 18؟',
    options: ['7', '8', '9', '10'],
    answer: '9',
    explanation: '18 ÷ 2 = 9.',
  },
];

function shuffleArray<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function createRiddleSet() {
  return shuffleArray(riddleBank).slice(0, 10);
}

export default function RiddlesGame({ onBack }: RiddlesGameProps) {
  const [riddles, setRiddles] = useState<Riddle[]>(() => createRiddleSet());
  const [index, setIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentRiddle = riddles[index];

  const handleAnswer = (option: string) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);
    const correct = option === currentRiddle.answer;
    setIsCorrect(correct);

    if (correct) {
      const points = currentRiddle.difficulty === 'متوسط' ? 15 : 10;
      setScore((current) => current + points);
      setCorrectAnswers((current) => current + 1);
    }

    window.setTimeout(() => {
      if (index >= riddles.length - 1) {
        setShowResult(true);
        return;
      }

      setIndex((current) => current + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    }, 1700);
  };

  const restart = () => {
    setRiddles(createRiddleSet());
    setIndex(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setScore(0);
    setCorrectAnswers(0);
    setShowResult(false);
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
              <Lightbulb className="w-5 h-5 text-orange-500" />
              <span className="font-bold text-gray-800">لغز {index + 1}/10</span>
            </div>
          </div>
        </motion.div>

        <div className="bg-white rounded-2xl p-4 shadow-md mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>إجابات صحيحة: {correctAnswers}</span>
            <span>فكّر ثم اختر</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-orange-400 to-amber-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(index / riddles.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={`riddle-${index}`}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              className="bg-white rounded-3xl shadow-lg p-8 text-center"
            >
              <div className="flex flex-wrap justify-center gap-3 mb-5">
                <span className="px-4 py-2 rounded-full bg-orange-50 text-orange-700 font-bold">
                  {currentRiddle.category}
                </span>
                <span className={`px-4 py-2 rounded-full font-bold ${
                  currentRiddle.difficulty === 'سهل' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {currentRiddle.difficulty}
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-black text-gray-800 leading-relaxed mb-8">
                {currentRiddle.question}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentRiddle.options.map((option, optionIndex) => {
                  const isSelected = selectedAnswer === option;
                  const isAnswer = currentRiddle.answer === option;

                  return (
                    <motion.button
                      key={`${option}-${optionIndex}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: optionIndex * 0.08 }}
                      onClick={() => handleAnswer(option)}
                      disabled={selectedAnswer !== null}
                      whileHover={selectedAnswer === null ? { scale: 1.03 } : {}}
                      whileTap={selectedAnswer === null ? { scale: 0.97 } : {}}
                      className={`p-5 rounded-2xl text-lg md:text-xl font-bold transition-all ${
                        selectedAnswer === null
                          ? 'bg-gradient-to-br from-orange-50 to-amber-50 text-gray-800 shadow-md hover:shadow-lg'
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
                        <span>{option}</span>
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
                      {isCorrect ? 'إجابة صحيحة!' : 'الجواب الصحيح ظاهر الآن.'}
                    </p>
                    <p>{currentRiddle.explanation}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="riddles-result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl shadow-lg p-8 text-center"
            >
              <Trophy className="w-20 h-20 text-amber-500 mx-auto mb-4" />
              <h2 className="text-3xl font-black text-gray-800 mb-2">انتهت جولة الألغاز!</h2>
              <p className="text-gray-600 mb-8">أضفنا لك ألغازاً متنوعة في المنطق والحساب والترتيب والملاحظة.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="rounded-2xl bg-orange-50 p-4">
                  <p className="text-sm text-gray-600">مجموع النقاط</p>
                  <p className="text-3xl font-black text-orange-600">{score}</p>
                </div>
                <div className="rounded-2xl bg-blue-50 p-4">
                  <p className="text-sm text-gray-600">الإجابات الصحيحة</p>
                  <p className="text-3xl font-black text-blue-600">{correctAnswers}/10</p>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={restart} className="btn-accent text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2">
                  <RotateCcw className="w-5 h-5" />
                  ألغاز جديدة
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
