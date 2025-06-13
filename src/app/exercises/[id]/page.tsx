"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaVolumeUp } from "react-icons/fa";

function speakInstructions(instructions: string[]) {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(instructions.join(". "));
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }
}
function stopInstructions() {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export default function ExerciseDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [exercise, setExercise] = useState<any>(null);
  const [ytLoading, setYtLoading] = useState(false);
  const [youtubeVideos, setYoutubeVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/exercises?page=1&limit=100`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.data)) {
          const found = data.data.find((e: any) => e.id === id);
          setExercise(found);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!exercise) return;
    setYtLoading(true);
    fetch(`/api/youtube?q=${encodeURIComponent(exercise.name + " exercise tutorial")}`)
      .then((res) => res.json())
      .then((data) => {
        setYoutubeVideos(data.contents || []);
        setYtLoading(false);
      })
      .catch(() => setYtLoading(false));
    return stopInstructions;
  }, [exercise]);

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div>Loading...</div>
        <button onClick={() => router.back()} className="mt-4 underline text-primary">Go Back</button>
      </div>
    );

  if (!exercise)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div>Exercise not found.</div>
        <button onClick={() => router.back()} className="mt-4 underline text-primary">Go Back</button>
      </div>
    );

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-2 py-8">
      <div className="w-full max-w-5xl rounded-2xl shadow-2xl p-8 flex flex-col md:flex-row gap-10 items-center bg-background border border-border">
        <motion.img
          src={exercise.gifUrl}
          alt={exercise.name}
          className="w-full max-w-md h-[400px] object-contain rounded-xl border shadow-lg bg-background"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
        />
        <div className="flex-1 flex flex-col gap-6">
          <motion.h1
            className="text-4xl font-bold text-primary"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {exercise.name}
          </motion.h1>
          <motion.div
            className="space-y-2 text-lg text-foreground"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div>
              <b className="text-primary">Body Part:</b> {exercise.bodyPart}
            </div>
            <div>
              <b className="text-primary">Target:</b> {exercise.target}
            </div>
            <div>
              <b className="text-primary">Equipment:</b> {exercise.equipment}
            </div>
          </motion.div>
          <motion.div
            className="mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <b className="text-primary">Instructions:</b>
            <ul className="list-decimal pl-6 mt-2 space-y-1 text-base text-foreground">
              {exercise.instructions?.length
                ? exercise.instructions.map((ins: string, i: number) => (
                    <motion.li
                      key={i}
                      initial={{ x: 30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      {ins}
                    </motion.li>
                  ))
                : <li>No instructions available.</li>
              }
            </ul>
            {exercise.instructions?.length > 0 && (
              <div className="flex gap-2 mt-4">
                <button
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded shadow hover:bg-primary/90 transition"
                  onClick={() => speakInstructions(exercise.instructions!)}
                >
                  <FaVolumeUp />
                  Narrate Instructions
                </button>
                <button
                  className="px-4 py-2 bg-destructive text-white rounded shadow hover:bg-destructive/90 transition"
                  onClick={stopInstructions}
                >
                  Stop Narration
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
      <div className="w-full max-w-5xl mt-12">
        <h2 className="text-2xl font-bold mb-4 text-primary">YouTube Tutorials</h2>
        {ytLoading && <div>Loading videos...</div>}
        {!ytLoading && youtubeVideos.length === 0 && <div>No videos found.</div>}
        <div className="flex flex-col md:flex-row gap-8">
          {youtubeVideos.slice(0, 3).map((video: any) => (
            <a
              key={video.video.videoId}
              href={`https://www.youtube.com/watch?v=${video.video.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-1/3 group"
            >
              <motion.div
                className="rounded-xl overflow-hidden shadow-lg border hover:scale-105 transition-transform bg-background text-foreground"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <img
                  src={
                    video.video.thumbnails?.[1]?.url ||
                    video.video.thumbnails?.[0]?.url ||
                    ""
                  }
                  alt={video.video.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-3 text-base font-medium group-hover:text-primary transition-colors">
                  {video.video.title}
                </div>
              </motion.div>
            </a>
          ))}
        </div>
      </div>
      <Link href="/exercises" className="mt-10 text-lg underline text-primary hover:text-secondary transition-colors">
        ← Back to all exercises
      </Link>
    </div>
  );
}