"use client";
import { motion } from "framer-motion";

const total = 60 + 25 + 12;
const activities = [
  { name: "CrossFit", minutes: 60, color: "text-blue-500" },
  { name: "Stretching", minutes: 25, color: "text-orange-500" },
  { name: "Yoga", minutes: 12, color: "text-green-500" },
];

export default function TodaysActivity() {
  const percent = Math.round((total / 120) * 100); // out of 120 min
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="bg-card border border-border rounded-xl p-6 shadow-lg flex flex-col items-center"
    >
      <div className="text-lg font-semibold mb-2">Today's Activity</div>
      <div className="relative flex items-center justify-center mb-4">
        <svg width="90" height="90" viewBox="0 0 90 90">
          <circle
            cx="45"
            cy="45"
            r="38"
            stroke="#e5e7eb"
            strokeWidth="10"
            fill="none"
          />
          <motion.circle
            cx="45"
            cy="45"
            r="38"
            stroke="#6366f1"
            strokeWidth="10"
            fill="none"
            strokeDasharray={2 * Math.PI * 38}
            strokeDashoffset={2 * Math.PI * 38 * (1 - percent / 100)}
            initial={{ strokeDashoffset: 2 * Math.PI * 38 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 38 * (1 - percent / 100) }}
            transition={{ duration: 1.2 }}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-2xl font-bold text-primary">{percent}%</span>
      </div>
      <ul className="space-y-1 w-full">
        {activities.map((a) => (
          <li key={a.name} className="flex justify-between">
            <span className={a.color}>{a.name}</span>
            <span className="font-mono">{a.minutes} min</span>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}