"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

const data = [
  { name: "Mon", speed: 10 },
  { name: "Tue", speed: 12 },
  { name: "Wed", speed: 11 },
  { name: "Thu", speed: 15 },
  { name: "Fri", speed: 18 },
  { name: "Sat", speed: 20 },
  { name: "Sun", speed: 16 },
];

export default function TrackingHistory() {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className="bg-card border border-border rounded-xl p-6 shadow-lg"
    >
      <div className="text-lg font-semibold mb-2">Tracking History</div>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="speed" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="text-muted-foreground text-sm mt-2">Your average speed is 18 km/h</div>
    </motion.section>
  );
}