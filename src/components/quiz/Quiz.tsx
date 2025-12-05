import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti"; 
import { Trophy, ChevronRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { QuizProps, QuizState, QuizResult } from "./types";
import { ProgressBar } from "./ProgressBar";
import { AnswerOption } from "./AnswerOption";
import { XPPopup } from "./XPPopup";

export const Quiz = ({
  questions,
  onFinish,
  showExplanation = true,
  shuffle = false,
  title = "Quiz Challenge",
}: QuizProps) => {
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestionIndex: 0,
    selectedOption: null,
    isAnswered: false,
    isCorrect: null,
    score: 0,
    streak: 0,
    maxStreak: 0,
    answers: Array(questions.length).fill(null),
  });

  const [showXPPopup, setShowXPPopup] = useState(false);
  const [earnedXP, setEarnedXP] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = questions[quizState.currentQuestionIndex];
  const isLastQuestion = quizState.currentQuestionIndex === questions.length - 1;

  const handleOptionClick = (index: number) => {
    if (quizState.isAnswered) return;

    const isCorrect = index === currentQuestion.correctIndex;
    const xp = isCorrect ? 10 + quizState.streak * 5 : 0;
    const newStreak = isCorrect ? quizState.streak + 1 : 0;

    setQuizState((prev) => ({
      ...prev,
      selectedOption: index,
      isAnswered: true,
      isCorrect,
      score: isCorrect ? prev.score + xp : prev.score,
      streak: newStreak,
      maxStreak: Math.max(prev.maxStreak, newStreak),
      answers: prev.answers.map((a, i) =>
        i === prev.currentQuestionIndex ? index : a
      ),
    }));

    if (isCorrect) {
      setEarnedXP(xp);
      setShowXPPopup(true);
      setTimeout(() => setShowXPPopup(false), 2000);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      handleFinish();
    } else {
      setQuizState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedOption: null,
        isAnswered: false,
        isCorrect: null,
      }));
    }
  };

  const handleFinish = () => {
    const correctAnswers = quizState.answers.filter(
      (answer, index) => answer === questions[index].correctIndex
    ).length;

    const result: QuizResult = {
      score: quizState.score,
      totalQuestions: questions.length,
      accuracy: (correctAnswers / questions.length) * 100,
      correctAnswers,
      wrongAnswers: questions.length - correctAnswers,
      xpEarned: quizState.score,
    };

    setIsComplete(true);

    // Confetti celebration!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#3b82f6", "#8b5cf6", "#10b981"],
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#3b82f6", "#8b5cf6"],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#10b981", "#3b82f6"],
      });
    }, 250);

    onFinish?.(result);
  };

  const handleRestart = () => {
    setQuizState({
      currentQuestionIndex: 0,
      selectedOption: null,
      isAnswered: false,
      isCorrect: null,
      score: 0,
      streak: 0,
      maxStreak: 0,
      answers: Array(questions.length).fill(null),
    });
    setIsComplete(false);
  };

  if (isComplete) {
    const accuracy = (quizState.answers.filter(
      (answer, index) => answer === questions[index].correctIndex
    ).length / questions.length) * 100;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl mx-auto p-4"
      >
        <Card className="p-8 bg-gradient-to-br from-card via-card to-primary/5 border-2 border-primary/20 shadow-2xl">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 10 }}
            className="flex flex-col items-center gap-6 text-center"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-success to-accent rounded-full flex items-center justify-center">
              <Trophy className="w-10 h-10 text-white" />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Quiz Complete! 🎉
              </h2>
              <p className="text-muted-foreground text-lg">
                Great job on completing the challenge!
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
              <div className="bg-muted/50 p-4 rounded-xl">
                <div className="text-3xl font-bold text-primary">
                  {quizState.score}
                </div>
                <div className="text-sm text-muted-foreground">XP Earned</div>
              </div>
              <div className="bg-muted/50 p-4 rounded-xl">
                <div className="text-3xl font-bold text-success">
                  {accuracy.toFixed(0)}%
                </div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
              <div className="bg-muted/50 p-4 rounded-xl">
                <div className="text-3xl font-bold text-secondary">
                  {quizState.maxStreak}
                </div>
                <div className="text-sm text-muted-foreground">Best Streak</div>
              </div>
              <div className="bg-muted/50 p-4 rounded-xl">
                <div className="text-3xl font-bold text-accent">
                  {quizState.answers.filter(
                    (answer, index) => answer === questions[index].correctIndex
                  ).length}/{questions.length}
                </div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
            </div>

            <Button
              onClick={handleRestart}
              size="lg"
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground px-8 shadow-lg"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Try Again
            </Button>
          </motion.div>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <XPPopup show={showXPPopup} xp={earnedXP} streak={quizState.streak} />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
          {title}
        </h1>
        <ProgressBar
          current={quizState.currentQuestionIndex}
          total={questions.length}
          streak={quizState.streak}
          score={quizState.score}
        />
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={quizState.currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="p-6 md:p-8 bg-card shadow-xl border-2">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-6">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3 mb-6">
              {currentQuestion.options.map((option, index) => (
                <AnswerOption
                  key={index}
                  option={option}
                  index={index}
                  isSelected={quizState.selectedOption === index}
                  isCorrect={
                    quizState.isAnswered && index === currentQuestion.correctIndex
                  }
                  isAnswered={quizState.isAnswered}
                  onClick={() => handleOptionClick(index)}
                />
              ))}
            </div>

            <AnimatePresence>
              {quizState.isAnswered && showExplanation && currentQuestion.explanation && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 p-4 bg-muted/50 rounded-lg border-l-4 border-primary"
                >
                  <p className="text-sm text-muted-foreground font-medium mb-1">
                    Explanation:
                  </p>
                  <p className="text-foreground">{currentQuestion.explanation}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {quizState.isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Button
                  onClick={handleNext}
                  size="lg"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground shadow-md"
                >
                  {isLastQuestion ? "Finish Quiz" : "Next Question"}
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            )}
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
