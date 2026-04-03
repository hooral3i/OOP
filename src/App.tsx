import React, { useState, useMemo } from 'react';
import { snippets, CodeSnippet, theoryQuestions } from './data';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { 
  BookOpen, 
  Code, 
  Brain, 
  ChevronRight, 
  Search, 
  LayoutGrid, 
  List,
  Eye,
  EyeOff,
  GraduationCap,
  ArrowLeft,
  CheckCircle2,
  Trophy,
  HelpCircle,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

type ViewMode = 'grid' | 'list';
type StudyMode = 'learn' | 'quiz';

export default function App() {
  const [selectedSource, setSelectedSource] = useState<string>('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedSnippet, setSelectedSnippet] = useState<CodeSnippet | null>(null);
  const [studyMode, setStudyMode] = useState<StudyMode>('learn');
  const [showCode, setShowCode] = useState(true);
  const [quizInput, setQuizInput] = useState('');
  const [quizFeedback, setQuizFeedback] = useState<{ status: 'none' | 'correct' | 'incorrect', message: string }>({ status: 'none', message: '' });

  // Theory Exam State
  const [isTheoryExamActive, setIsTheoryExamActive] = useState(false);
  const [theoryExamType, setTheoryExamType] = useState<'MCQ' | 'Enumeration' | 'Explanation' | 'All'>('All');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [theoryAnswers, setTheoryAnswers] = useState<Record<string, any>>({});
  const [showTheoryResults, setShowTheoryResults] = useState(false);
  const [theoryScore, setTheoryScore] = useState(0);

  const filteredQuestions = useMemo(() => {
    if (theoryExamType === 'All') return theoryQuestions;
    return theoryQuestions.filter(q => q.type === theoryExamType);
  }, [theoryExamType]);

  const isAnswerCorrect = (question: any, userAnswer: any) => {
    if (userAnswer === undefined || userAnswer === null || userAnswer === '') return false;
    const normalizedUser = userAnswer.toString().toLowerCase().trim();
    
    if (question.type === 'MCQ') {
      return userAnswer === question.correctAnswer;
    }
    
    if (question.type === 'Enumeration') {
      const keywords = Array.isArray(question.correctAnswer) ? question.correctAnswer : [];
      let matches = 0;
      keywords.forEach((kw: string) => {
        const kwLower = kw.toLowerCase().trim();
        const kwParts = kwLower.split(' ').filter(p => p.length > 3);
        const isMatch = kwParts.every(part => normalizedUser.includes(part)) || normalizedUser.includes(kwLower);
        if (isMatch) matches++;
      });
      return matches >= Math.ceil(keywords.length / 2);
    }
    
    if (question.type === 'Explanation') {
      const modelAnswer = question.correctAnswer.toString().toLowerCase();
      const keyTerms = modelAnswer.replace(/[.,]/g, '').split(' ').filter((word: string) => word.length > 4);
      let matches = 0;
      keyTerms.forEach((term: string) => {
        if (normalizedUser.includes(term)) matches++;
      });
      return matches >= Math.ceil(keyTerms.length * 0.4) && normalizedUser.length > 15;
    }
    
    return false;
  };

  const calculateScore = (answers: Record<string, any>) => {
    let score = 0;
    filteredQuestions.forEach(q => {
      if (isAnswerCorrect(q, answers[q.id])) {
        score += 1;
      }
    });
    setTheoryScore(score);
  };

  const startTheoryExam = (type: 'MCQ' | 'Enumeration' | 'Explanation' | 'All') => {
    setTheoryExamType(type);
    setIsTheoryExamActive(true);
    setCurrentQuestionIndex(0);
    setTheoryAnswers({});
    setShowTheoryResults(false);
    setTheoryScore(0);
  };

  const handleTheoryAnswer = (questionId: string, answer: any) => {
    setTheoryAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      calculateScore(theoryAnswers);
      setShowTheoryResults(true);
    }
  };

  const resetTheoryExam = () => {
    setIsTheoryExamActive(false);
    setShowTheoryResults(false);
    setTheoryAnswers({});
    setCurrentQuestionIndex(0);
    setTheoryScore(0);
  };

  const sources = ['الكل', 'Lecture 3', 'Lecture 4', 'Lecture 5', 'Tutorial 1', 'Tutorial 2', 'Tutorial 3', 'Explanations'];

  const filteredSnippets = useMemo(() => {
    return snippets.filter(s => {
      const matchesSource = selectedSource === 'الكل' || s.sourceFile === selectedSource;
      const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           s.arabicExplanation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           s.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
                           s.sourceFile.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSource && matchesSearch;
    });
  }, [selectedSource, searchQuery]);

  const handleSnippetClick = (snippet: CodeSnippet) => {
    setSelectedSnippet(snippet);
    setStudyMode('learn');
    setShowCode(true);
    setQuizInput('');
    setQuizFeedback({ status: 'none', message: '' });
  };

  const checkQuizAnswer = () => {
    if (!selectedSnippet) return;
    
    // Normalize strings for comparison (remove whitespace, newlines, etc.)
    const normalize = (str: string) => str.replace(/\s+/g, '').trim();
    
    const isCorrect = normalize(quizInput) === normalize(selectedSnippet.code);
    
    if (isCorrect) {
      setQuizFeedback({ status: 'correct', message: 'إجابة صحيحة! أحسنت الحفظ.' });
    } else {
      setQuizFeedback({ status: 'incorrect', message: 'هناك بعض الأخطاء. قارن كودك مع الكود الأصلي.' });
    }
    setShowCode(true);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              دليل دراسة C++ OOP
            </h1>
          </div>
          
          <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="ابحث عن موضوع، وسم..."
                className="w-full bg-slate-900 border border-slate-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-right"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setViewMode('grid')}
              className={cn("p-2 rounded-md transition-colors", viewMode === 'grid' ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-300")}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn("p-2 rounded-md transition-colors", viewMode === 'list' ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-300")}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!selectedSnippet ? (
          <>
            {/* Categories */}
            <div className="space-y-4 mb-8">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest text-right">المصدر (المحاضرات)</span>
                <div className="flex flex-wrap justify-end gap-2">
                  {sources.map(src => (
                    <button
                      key={src}
                      onClick={() => setSelectedSource(src)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                        selectedSource === src 
                          ? "bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                      )}
                    >
                      {src}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Snippets List */}
            {selectedSource === 'Explanations' ? (
              <div className="space-y-8 max-w-4xl mx-auto w-full pb-20">
                {filteredSnippets.map((snippet) => (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    key={snippet.id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl"
                  >
                    <div className="flex flex-col gap-4 mb-8 border-b border-slate-800 pb-6">
                      <span className="text-xs font-bold text-indigo-400 bg-indigo-400/10 px-3 py-1 rounded-full w-fit uppercase tracking-wider">
                        {snippet.category}
                      </span>
                      <h2 className="text-3xl font-bold text-white">{snippet.title}</h2>
                    </div>

                    <div className="space-y-10">
                      <section className="bg-slate-950/30 p-6 rounded-xl border border-slate-800/50 shadow-inner">
                        <div className="flex items-center justify-start gap-2 text-indigo-400 mb-4">
                          <BookOpen className="w-5 h-5" />
                          <h4 className="text-sm font-bold uppercase tracking-wider">English Explanation</h4>
                        </div>
                        <p className="text-lg text-slate-300 leading-relaxed text-left whitespace-pre-line">
                          {snippet.explanation}
                        </p>
                      </section>

                      <section className="bg-slate-950/30 p-6 rounded-xl border border-slate-800/50 shadow-inner">
                        <div className="flex items-center justify-end gap-2 text-emerald-400 mb-4">
                          <h4 className="text-sm font-bold uppercase tracking-wider">الشرح بالعربي</h4>
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        <p className="text-lg text-slate-300 leading-relaxed dir-rtl whitespace-pre-line">
                          {snippet.arabicExplanation}
                        </p>
                      </section>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap gap-2 justify-end">
                      {snippet.tags.map(tag => (
                        <span key={tag} className="text-[10px] px-3 py-1 rounded-full bg-slate-800 text-slate-500 border border-slate-700">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {/* Exam Selection Header - Moved to Bottom */}
                {!isTheoryExamActive ? (
                  <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-2xl p-8 mt-12 text-center">
                    <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-white mb-2">Theory Knowledge Exam</h2>
                    <p className="text-slate-400 mb-8">Test your understanding of OOP concepts with these English questions.</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <button 
                        onClick={() => startTheoryExam('MCQ')}
                        className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:border-indigo-500 transition-all group"
                      >
                        <div className="bg-indigo-500/10 p-3 rounded-lg w-fit mx-auto mb-3 group-hover:bg-indigo-500/20">
                          <List className="w-6 h-6 text-indigo-400" />
                        </div>
                        <span className="font-bold block">MCQ</span>
                      </button>
                      <button 
                        onClick={() => startTheoryExam('Enumeration')}
                        className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:border-emerald-500 transition-all group"
                      >
                        <div className="bg-emerald-500/10 p-3 rounded-lg w-fit mx-auto mb-3 group-hover:bg-emerald-500/20">
                          <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                        </div>
                        <span className="font-bold block">Enumeration</span>
                      </button>
                      <button 
                        onClick={() => startTheoryExam('Explanation')}
                        className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:border-amber-500 transition-all group"
                      >
                        <div className="bg-amber-500/10 p-3 rounded-lg w-fit mx-auto mb-3 group-hover:bg-amber-500/20">
                          <BookOpen className="w-6 h-6 text-amber-400" />
                        </div>
                        <span className="font-bold block">Explanation</span>
                      </button>
                      <button 
                        onClick={() => startTheoryExam('All')}
                        className="bg-indigo-600 p-4 rounded-xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
                      >
                        <div className="bg-white/10 p-3 rounded-lg w-fit mx-auto mb-3">
                          <Brain className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-bold block text-white">Full Exam</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl mt-12">
                    {!showTheoryResults ? (
                      <div className="space-y-8">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                          <button onClick={resetTheoryExam} className="text-slate-500 hover:text-white flex items-center gap-2 text-sm">
                            <ArrowLeft className="w-4 h-4" /> Cancel Exam
                          </button>
                          <div className="text-left">
                            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Question {currentQuestionIndex + 1} of {filteredQuestions.length}</span>
                            <h3 className="text-xl font-bold text-white mt-1">
                              {filteredQuestions[currentQuestionIndex].type === 'MCQ' ? 'Choose Correct Answer' : 
                               filteredQuestions[currentQuestionIndex].type === 'Enumeration' ? 'List the items' : 'Explain the concept'}
                            </h3>
                          </div>
                        </div>

                        <div className="py-4">
                          <h2 className="text-2xl font-bold text-white mb-2 text-left">{filteredQuestions[currentQuestionIndex].question}</h2>
                        </div>

                        <div className="space-y-4">
                          {filteredQuestions[currentQuestionIndex].type === 'MCQ' && (
                            <div className="grid grid-cols-1 gap-3">
                              {filteredQuestions[currentQuestionIndex].options?.map((opt, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => handleTheoryAnswer(filteredQuestions[currentQuestionIndex].id, idx)}
                                  className={cn(
                                    "p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-4",
                                    theoryAnswers[filteredQuestions[currentQuestionIndex].id] === idx 
                                      ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20" 
                                      : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                                  )}
                                >
                                  <span className="text-lg font-medium">{opt}</span>
                                  <span className="text-xs opacity-50 font-mono">Option {idx + 1}</span>
                                </button>
                              ))}
                            </div>
                          )}

                          {(filteredQuestions[currentQuestionIndex].type === 'Enumeration' || filteredQuestions[currentQuestionIndex].type === 'Explanation') && (
                            <textarea 
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-6 text-left focus:ring-2 focus:ring-indigo-500 outline-none min-h-[150px] text-lg"
                              placeholder="Write your answer here..."
                              value={theoryAnswers[filteredQuestions[currentQuestionIndex].id] || ''}
                              onChange={(e) => handleTheoryAnswer(filteredQuestions[currentQuestionIndex].id, e.target.value)}
                            />
                          )}
                        </div>

                        <div className="flex justify-between items-center pt-6 border-t border-slate-800">
                          <button 
                            onClick={nextQuestion}
                            disabled={theoryAnswers[filteredQuestions[currentQuestionIndex].id] === undefined}
                            className="bg-indigo-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-500/20"
                          >
                            {currentQuestionIndex === filteredQuestions.length - 1 ? 'Finish Exam' : 'Next Question'}
                          </button>
                          <div className="flex gap-2">
                            {filteredQuestions.map((_, idx) => (
                              <div key={idx} className={cn("w-2 h-2 rounded-full", idx === currentQuestionIndex ? "bg-indigo-500" : theoryAnswers[filteredQuestions[idx].id] !== undefined ? "bg-emerald-500/50" : "bg-slate-800")} />
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center space-y-8">
                        <div className="bg-emerald-500/10 w-24 h-24 rounded-full flex flex-col items-center justify-center mx-auto mb-4 border border-emerald-500/30">
                          <Trophy className="w-8 h-8 text-emerald-500 mb-1" />
                          <span className="text-xl font-bold text-white">{theoryScore}/{filteredQuestions.length}</span>
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold text-white mb-2">Exam Completed!</h2>
                          <p className="text-slate-400">Final Score: <span className="text-emerald-400 font-bold">{Math.round((theoryScore/filteredQuestions.length) * 100)}%</span></p>
                          <p className="text-slate-500 text-sm mt-2">Review your answers below and compare them with the model answers.</p>
                        </div>

                        <div className="space-y-6 text-left">
                          {filteredQuestions.map((q, idx) => {
                            const isCorrect = isAnswerCorrect(q, theoryAnswers[q.id]);
                            return (
                              <div key={q.id} className={cn(
                                "bg-slate-950/50 border rounded-xl p-6 transition-all",
                                isCorrect ? "border-emerald-500/30" : "border-rose-500/30"
                              )}>
                                <div className="flex items-center justify-between mb-3">
                                  <div className="flex items-center gap-2 text-indigo-400">
                                    <HelpCircle className="w-4 h-4" />
                                    <span className="text-xs font-bold uppercase tracking-widest">Question {idx + 1}</span>
                                  </div>
                                  <div className={cn(
                                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                    isCorrect ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                                  )}>
                                    {isCorrect ? 'Correct' : 'Incorrect'}
                                  </div>
                                </div>
                                <h4 className="text-lg font-bold text-white mb-4">{q.question}</h4>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className={cn(
                                    "p-4 rounded-lg border",
                                    isCorrect ? "bg-emerald-500/5 border-emerald-500/20" : "bg-rose-500/5 border-rose-500/20"
                                  )}>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase block mb-2">Your Answer</span>
                                    <p className={cn(
                                      "font-medium",
                                      isCorrect ? "text-emerald-400" : "text-rose-400"
                                    )}>
                                      {q.type === 'MCQ' 
                                        ? q.options?.[theoryAnswers[q.id]] 
                                        : theoryAnswers[q.id] || 'No answer provided'}
                                    </p>
                                  </div>
                                  <div className="bg-emerald-500/5 p-4 rounded-lg border border-emerald-500/20">
                                    <span className="text-[10px] font-bold text-emerald-500 uppercase block mb-2">Model Answer</span>
                                    <p className="text-emerald-400 font-medium">
                                      {q.type === 'MCQ' 
                                        ? q.options?.[q.correctAnswer as number] 
                                        : Array.isArray(q.correctAnswer) 
                                          ? q.correctAnswer.join(' - ') 
                                          : q.correctAnswer}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <button 
                          onClick={resetTheoryExam}
                          className="bg-indigo-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-indigo-500 transition-all flex items-center gap-2 mx-auto"
                        >
                          <RotateCcw className="w-5 h-5" /> Back to Explanations
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className={cn(
                "grid gap-4",
                viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
              )}>
                <AnimatePresence mode="popLayout">
                  {filteredSnippets.map((snippet) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={snippet.id}
                      onClick={() => handleSnippetClick(snippet)}
                      className="group bg-slate-900 border border-slate-800 rounded-xl p-5 cursor-pointer hover:border-indigo-500/50 hover:bg-slate-800/50 transition-all"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded uppercase tracking-wider w-fit">
                            {snippet.category}
                          </span>
                          <span className="text-[9px] font-medium text-slate-500">
                            {snippet.sourceFile}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2 text-right">{snippet.title}</h3>
                      <p className="text-sm text-slate-400 line-clamp-2 mb-4 text-right dir-rtl">
                        {snippet.arabicExplanation}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {snippet.tags.map(tag => (
                          <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-500 border border-slate-700">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </>
        ) : (
          /* Detail View */
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <button 
              onClick={() => setSelectedSnippet(null)}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4 dir-rtl"
            >
              <ArrowLeft className="w-4 h-4 rotate-180" />
              العودة للمكتبة
            </button>

            <div className={cn(
              "flex flex-col gap-8",
              selectedSnippet.sourceFile === 'Explanations' ? "max-w-3xl mx-auto w-full" : "lg:flex-row-reverse"
            )}>
              {/* Left Column: Code & Quiz */}
              {selectedSnippet.sourceFile !== 'Explanations' && (
                <div className="flex-1 space-y-4">
                <div className="bg-[#1e1e1e] rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
                  <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700">
                    <div className="flex items-center gap-2">
                      <Code className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-mono text-slate-300">main.cpp</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setShowCode(!showCode)}
                        className="text-slate-400 hover:text-white transition-colors"
                        title={showCode ? "إخفاء الكود" : "إظهار الكود"}
                      >
                        {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="relative">
                    <div className={cn("transition-all duration-300", !showCode && "blur-xl select-none opacity-20")}>
                      <SyntaxHighlighter 
                        language="cpp" 
                        style={vscDarkPlus}
                        customStyle={{ margin: 0, padding: '1.5rem', fontSize: '0.9rem', background: 'transparent' }}
                      >
                        {selectedSnippet.code}
                      </SyntaxHighlighter>
                    </div>
                    {!showCode && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button 
                          onClick={() => setShowCode(true)}
                          className="bg-indigo-600 text-white px-6 py-2 rounded-full font-medium shadow-xl hover:bg-indigo-500 transition-all"
                        >
                          كشف الكود
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {studyMode === 'quiz' && (
                  <div className="bg-slate-900 border border-indigo-500/30 rounded-xl p-6 space-y-4 text-right">
                    <div className="flex items-center justify-end gap-2 text-indigo-400">
                      <h4 className="font-bold">تحدي الحفظ</h4>
                      <Brain className="w-5 h-5" />
                    </div>
                    <p className="text-sm text-slate-400">
                      حاول إعادة كتابة المنطق الأساسي لهذا الكود من ذاكرتك.
                    </p>
                    <textarea 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-sm focus:ring-2 focus:ring-indigo-500 outline-none min-h-[200px] text-left"
                      placeholder="اكتب الكود هنا..."
                      value={quizInput}
                      onChange={(e) => setQuizInput(e.target.value)}
                    />
                    
                    {quizFeedback.status !== 'none' && (
                      <div className={cn(
                        "p-3 rounded-lg text-sm font-medium text-center",
                        quizFeedback.status === 'correct' ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
                      )}>
                        {quizFeedback.message}
                      </div>
                    )}

                    <div className="flex justify-start gap-3">
                      <button 
                        onClick={() => {
                          setQuizInput('');
                          setQuizFeedback({ status: 'none', message: '' });
                        }}
                        className="px-4 py-2 text-sm text-slate-500 hover:text-slate-300"
                      >
                        مسح
                      </button>
                      <button 
                        onClick={checkQuizAnswer}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-indigo-500 shadow-lg shadow-indigo-500/20"
                      >
                        تحقق من الإجابة
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

              {/* Right Column: Explanations */}
              <div className={cn(
                "space-y-6",
                selectedSnippet.sourceFile === 'Explanations' ? "w-full" : "w-full lg:w-80"
              )}>
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-right">
                  <div className="flex flex-col gap-2 mb-4">
                    <span className="text-[11px] font-bold text-indigo-400 bg-indigo-400/10 px-3 py-1 rounded-full w-fit ml-auto uppercase tracking-wider">
                      {selectedSnippet.sourceFile}
                    </span>
                    <h2 className={cn(
                      "font-bold text-white",
                      selectedSnippet.sourceFile === 'Explanations' ? "text-3xl" : "text-2xl"
                    )}>{selectedSnippet.title}</h2>
                  </div>
                  
                  <div className="space-y-6">
                    {selectedSnippet.sourceFile !== 'Explanations' && (
                      <section className="bg-slate-950/50 p-4 rounded-lg border border-slate-800/50">
                      <div className="flex items-center justify-end gap-2 text-indigo-400 mb-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider">السؤال (Question)</h4>
                        <Brain className="w-4 h-4" />
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed text-left font-medium italic">
                        {(() => {
                          let text = selectedSnippet.question;
                          const parts: (string | React.ReactNode)[] = [];
                          let lastIndex = 0;
                          
                          // Sort keywords by length descending to match longest possible first
                          const sortedKeywords = [...selectedSnippet.keywords].sort((a, b) => b.length - a.length);
                          
                          // Create a regex that matches any of the keywords
                          const regex = new RegExp(`(${sortedKeywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
                          
                          let match;
                          while ((match = regex.exec(text)) !== null) {
                            // Add the text before the match
                            if (match.index > lastIndex) {
                              parts.push(text.substring(lastIndex, match.index));
                            }
                            // Add the highlighted keyword
                            parts.push(
                              <span key={match.index} className="text-yellow-400 bg-yellow-400/10 px-1 rounded not-italic font-bold">
                                {match[0]}
                              </span>
                            );
                            lastIndex = regex.lastIndex;
                          }
                          
                          // Add the remaining text
                          if (lastIndex < text.length) {
                            parts.push(text.substring(lastIndex));
                          }
                          
                          return parts.length > 0 ? parts : text;
                        })()}
                      </p>
                    </section>
                    )}

                    <section className={cn(
                      selectedSnippet.sourceFile === 'Explanations' && "bg-slate-950/30 p-6 rounded-xl border border-slate-800/50 shadow-inner"
                    )}>
                      <div className="flex flex-col items-end gap-1 mb-2">
                        <div className="flex items-center justify-start gap-2 text-indigo-400 mb-2">
                          <BookOpen className="w-4 h-4" />
                          <h4 className="text-xs font-bold uppercase tracking-wider">English Explanation</h4>
                        </div>
                      </div>
                      <p className={cn(
                        "text-slate-300 leading-relaxed text-left whitespace-pre-line",
                        selectedSnippet.sourceFile === 'Explanations' ? "text-lg" : "text-sm text-slate-400"
                      )}>
                        {selectedSnippet.explanation}
                      </p>
                    </section>

                    <section className={cn(
                      "border-t border-slate-800 pt-6",
                      selectedSnippet.sourceFile === 'Explanations' && "bg-slate-950/30 p-6 rounded-xl border border-slate-800/50 shadow-inner border-t-0 mt-4"
                    )}>
                      <div className="flex flex-col items-end gap-1 mb-2">
                        <div className="flex items-center justify-end gap-2 text-emerald-400">
                          <h4 className="text-xs font-bold uppercase tracking-wider">الشرح بالعربي</h4>
                          <GraduationCap className="w-4 h-4" />
                        </div>
                      </div>
                      <p className={cn(
                        "text-slate-300 leading-relaxed dir-rtl whitespace-pre-line",
                        selectedSnippet.sourceFile === 'Explanations' ? "text-lg" : "text-sm"
                      )}>
                        {selectedSnippet.arabicExplanation}
                      </p>
                    </section>

                    {selectedSnippet.sourceFile !== 'Explanations' && (
                      <div className="pt-4 flex flex-col gap-3">
                        <button 
                          onClick={() => setStudyMode(studyMode === 'learn' ? 'quiz' : 'learn')}
                          className={cn(
                            "w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all",
                            studyMode === 'quiz' 
                              ? "bg-emerald-600 text-white" 
                              : "bg-indigo-600 text-white hover:bg-indigo-500"
                          )}
                        >
                          {studyMode === 'learn' ? (
                            <>
                              <Brain className="w-4 h-4" />
                              بدء وضع الاختبار
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              إنهاء الاختبار
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-6 text-right">
                  <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">المفاهيم الأساسية</h4>
                  <div className="flex flex-wrap justify-end gap-2">
                    {selectedSnippet.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs border border-indigo-500/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-12 py-8 text-center text-slate-500 text-sm">
        <p>© 2026 C++ OOP Study Guide - Built for Exam Success</p>
      </footer>
    </div>
  );
}
