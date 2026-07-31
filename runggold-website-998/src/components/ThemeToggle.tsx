import * as React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button
      onClick={toggleTheme}
      className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all group overflow-hidden relative w-11 h-11 flex items-center justify-center cursor-pointer"
      aria-label="Toggle theme"
    >
      {mounted ? (
        <AnimatePresence mode="wait" initial={false}>
          {theme === 'light' ? (
            <motion.div
              key="sun"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Sun size={18} className="text-gold" />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Moon size={18} className="text-gold" />
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        <div style={{ width: 18, height: 18 }}>
          <Moon size={18} className="text-gold/20" />
        </div>
      )}
    </button>
  );
};
