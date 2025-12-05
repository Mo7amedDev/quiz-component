import { motion } from "framer-motion";

interface ProgressBarProps {
  current: number;
  total: number;
  streak: number;
  score: number;
}

export const ProgressBar = ({ current, total, streak, score }: ProgressBarProps) => {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <span className="text-muted-foreground font-medium">
            Question {current + 1}/{total}
          </span>
          {streak > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-1.5 bg-gradient-to-r from-error/20 to-error/10 text-error px-3 py-1 rounded-full"
            >
              <span className="text-base">🔥</span>
              <span className="font-bold">{streak}</span>
            </motion.div>
          )}
        </div>
        <motion.div
          key={score}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          className="font-bold text-primary"
        >
          {score} pts
        </motion.div>
      </div>
      
      <div className="relative h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary rounded-full"
          style={{
            boxShadow: "0 0 20px hsl(var(--primary) / 0.5)",
          }}
        />
      </div>
    </div>
  );
};
