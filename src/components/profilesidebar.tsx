"use client";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { motion } from "framer-motion";

export default function ProfileSidebar() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-card border border-border rounded-xl p-6 shadow-lg flex flex-col items-center gap-6"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/40 overflow-hidden">
          <img src="/ai-avatar.png" alt="Profile" className="object-cover w-full h-full" />
        </div>
        <div className="text-lg font-bold text-primary">Jenny Adam</div>
        <div className="text-sm text-muted-foreground">Weight: 58kg • Height: 168cm • Age: 24</div>
      </div>
      <DayPicker mode="single" selected={new Date()} />
      <div className="w-full">
        <div className="font-semibold mb-2">Scheduled</div>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>
            <span className="text-primary font-bold">Running at Park</span> <span>20 Oct</span>
          </li>
          <li>
            <span className="text-blue-500 font-bold">Training - Swimming</span> <span>24 Oct</span>
          </li>
        </ul>
      </div>
    </motion.div>
  );
}