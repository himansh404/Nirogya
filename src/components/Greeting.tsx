"use client";
import { motion } from "framer-motion";

export default function Greeting() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-card border border-border rounded-xl p-6 shadow-lg"
    >
      <h2 className="text-xl font-bold">It's a Sunny Day today ☀️</h2>
      <p className="text-gray-500">Don't forget to take your water bottle with you.</p>
    </motion.div>
  );
}