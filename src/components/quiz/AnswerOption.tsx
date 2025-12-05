import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnswerOptionProps {
  option: string;
  index: number;
  isSelected: boolean;
  isCorrect: boolean | null;
  isAnswered: boolean;
  onClick: () => void;
}

export const AnswerOption = ({
  option,
  index,
  isSelected,
  isCorrect,
  isAnswered,
  onClick,
}: AnswerOptionProps) => {
  const letters = ["A", "B", "C", "D"];

  const getVariant = () => {
    if (!isAnswered) return "default";
    if (isSelected && isCorrect) return "success";
    if (isSelected && !isCorrect) return "error";
    return "default";
  };

  const variant = getVariant();

  return (
    <motion.button
      onClick={onClick}
      disabled={isAnswered}
      whileHover={!isAnswered ? { scale: 1.02 } : {}}
      whileTap={!isAnswered ? { scale: 0.98 } : {}}
      animate={
        isAnswered && isSelected && !isCorrect
          ? { x: [-4, 4, -4, 4, 0] }
          : {}
      }
      transition={{ duration: 0.4 }}
      className={cn(
        "relative w-full p-4 rounded-xl text-left transition-all duration-300",
        "flex items-center gap-4 group",
        "border-2 shadow-sm",
        !isAnswered && "hover:shadow-md hover:border-primary/50 cursor-pointer",
        isAnswered && "cursor-not-allowed",
        variant === "default" && "border-border bg-card text-card-foreground",
        variant === "success" && "border-success bg-success/10 text-success animate-pulse-success",
        variant === "error" && "border-error bg-error/10 text-error"
      )}
    >
      <div
        className={cn(
          "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-colors",
          variant === "default" && "bg-muted text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground",
          variant === "success" && "bg-success text-success-foreground",
          variant === "error" && "bg-error text-error-foreground"
        )}
      >
        {isAnswered && isSelected ? (
          isCorrect ? (
            <Check className="w-5 h-5" />
          ) : (
            <X className="w-5 h-5" />
          )
        ) : (
          letters[index]
        )}
      </div>

      <span className="flex-1 font-medium">{option}</span>

      {isAnswered && isSelected && isCorrect && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 10 }}
        >
          <Check className="w-6 h-6 text-success" />
        </motion.div>
      )}
    </motion.button>
  );
};
