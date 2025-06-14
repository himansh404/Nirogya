"use client";
import { motion } from "framer-motion";

function Button({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="px-6 py-3 rounded-lg bg-primary text-white font-bold shadow-lg hover:bg-primary/80 transition"
    >
      {children}
    </button>
  );
}

export default function SyncMapRow() {
  return (
    <div className="flex gap-6">
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center"
      >
        <Button>
          Sync with Fitness App
        </Button>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="flex-1 bg-card border border-border rounded-xl p-6 shadow-lg flex items-center justify-center text-muted-foreground"
      >
        <span>[Map will appear here soon]</span>
      </motion.div>
    </div>
  );
}