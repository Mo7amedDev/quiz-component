import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface XPPopupProps {
  show: boolean;
  xp: number;
  streak?: number;
}

export const XPPopup = ({ show, xp, streak }: XPPopupProps) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: -20 }}
          transition={{ type: "spring", damping: 15, stiffness: 300 }}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50"
        >
          <div className="bg-gradient-to-br from-success to-accent text-success-foreground px-8 py-6 rounded-2xl shadow-2xl flex flex-col items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              <Sparkles className="w-12 h-12" />
            </motion.div>
            <div className="text-4xl font-bold">+{xp} XP</div>
            {streak && streak > 1 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="text-sm font-medium bg-success-foreground/20 px-3 py-1 rounded-full"
              >
                🔥 {streak} Streak!
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
