"use client";
import { motion } from "framer-motion";

const goals = [
  { title: "Lose Weight to 55kg", progress: 75, color: "bg-red-500" },
  { title: "Running Challenge", progress: 60, color: "bg-yellow-500" },
  { title: "Do 150 workouts in a year", progress: 33, color: "bg-blue-500" },
];

export default function Goals() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="bg-card border border-border rounded-xl p-6 shadow-lg"
    >
      <div className="text-lg font-semibold mb-2">Your Goals</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {goals.map((g) => (
          <div key={g.title} className="bg-background rounded-lg p-4 shadow flex flex-col gap-2">
            <div className="font-semibold">{g.title}</div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div
                className={`${g.color} h-3 rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${g.progress}%` }}
                transition={{ duration: 1 }}
                style={{ width: `${g.progress}%` }}
              />
            </div>
            <div className="text-xs text-muted-foreground">{g.progress}%</div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}