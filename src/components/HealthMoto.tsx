"use client";
import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

const tips = [
  "Fuel your body, fuel your goals. Smart eating starts here!",
  "Balanced macros = better results. Plan your plate!",
  "Protein powers progress. Don’t skip it!",
  "Every meal is a step toward your best self.",
  "Healthy choices today, stronger tomorrow.",
];

export default function HealthMoto() {
  const [tip, setTip] = useState(tips[0]);

  useEffect(() => {
    // Rotate tip every 10 seconds (optional)
    const interval = setInterval(() => {
      setTip(tips[Math.floor(Math.random() * tips.length)]);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-3 bg-primary/10 border border-primary/20 rounded-lg px-4 py-3 mb-6 shadow-sm">
      <Sparkles className="text-primary" size={24} />
      <span className="font-semibold text-primary">{tip}</span>
    </div>
  );
}