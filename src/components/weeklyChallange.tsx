"use client";
import { motion } from "framer-motion";

const challenges = [
  { name: "Yoga", minutes: 60, kcal: 120, color: "bg-green-100 text-green-700" },
  { name: "Cardio", minutes: 30, kcal: 220, color: "bg-red-100 text-red-700" },
  { name: "CrossFit", minutes: 25, kcal: 480, color: "bg-blue-100 text-blue-700" },
];

function Button({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="px-3 py-1 rounded-lg bg-primary text-white font-semibold hover:bg-primary/80 transition"
    >
      {children}
    </button>
  );
}

export default function WeeklyChallenge() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-card border border-border rounded-xl p-6 shadow-lg"
    >
      <div className="flex justify-between items-center mb-2">
        <div className="text-lg font-semibold">Weekly Challenge</div>
        <Button>View more</Button>
      </div>
      <ul className="space-y-2">
        {challenges.map((c) => (
          <li key={c.name} className={`flex items-center justify-between rounded-lg px-3 py-2 ${c.color}`}>
            <span>{c.name} <span className="text-xs opacity-70">({c.minutes} min, {c.kcal} kcal)</span></span>
            <Button>Try It Now</Button>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}