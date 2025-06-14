"use client";
import { motion } from "framer-motion";
import ProfileSidebar from "./profilesidebar";
import Greeting from "./Greeting";
import TrackingHistory from "./Tracking";
import TodaysActivity from "./Activity";
import WeeklyChallenge from "./weeklyChallange";
import Goals from "./Goals";
import SyncMapRow from "./maps";


export default function DashboardMain() {
  return (
    <div className="min-h-screen bg-background/90 py-10 px-2 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <motion.aside
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1, type: "spring" }}
          className="lg:col-span-3 space-y-6"
        >
          <ProfileSidebar />
        </motion.aside>
        <main className="lg:col-span-9 space-y-8">
          <Greeting />
          <TrackingHistory />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TodaysActivity />
            <WeeklyChallenge />
          </div>
          <Goals />
          <SyncMapRow />
        </main>
      </div>
    </div>
  );
}