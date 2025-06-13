"use client";
import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import Fuse, { FuseResult } from "fuse.js";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FaMicrophone, FaSpinner } from "react-icons/fa";
import { X } from "lucide-react";

// --- Types ---
type Exercise = {
  id: string;
  name: string;
  bodyPart: string;
  target: string;
  equipment: string;
  gifUrl: string;
};

// --- Helper: Highlight matched text ---
function highlightMatch(text: string, matches: readonly [number, number][]) {
  if (!matches || matches.length === 0) return text;
  let lastIndex = 0;
  const parts: React.ReactNode[] = [];
  matches.forEach(([start, end], i) => {
    if (lastIndex < start) parts.push(text.slice(lastIndex, start));
    parts.push(
      <span key={i} className="bg-primary/20 font-bold rounded px-0.5">
        {text.slice(start, end + 1)}
      </span>
    );
    lastIndex = end + 1;
  });
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

export default function ExerciseSearch() {
  // --- State ---
  const [query, setQuery] = useState("");
  const [allExercises, setAllExercises] = useState<Exercise[]>([]);
  const [results, setResults] = useState<FuseResult<Exercise>[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // --- Fetch all exercises for searching ---
  useEffect(() => {
    setLoading(true);
    fetch("/api/exercises?page=1&limit=300")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.data)) setAllExercises(data.data);
        setLoading(false);
      });
  }, []);

  // --- Memoize Fuse instance for performance ---
  const fuse = useMemo(() => {
    return new Fuse(allExercises, {
      keys: ["name", "bodyPart", "target", "equipment"],
      threshold: 0.3,
      includeMatches: true,
    });
  }, [allExercises]);

  // --- Debounced Search ---
  useEffect(() => {
    if (!query) {
      setResults([]);
      setActiveIndex(0);
      return;
    }
    setSearching(true);
    const handler = setTimeout(() => {
      // Only show exercises (not categories/filters)
      const found = fuse.search(query).filter(r => r.item && r.item.name && r.item.id);
      setResults(found);
      setActiveIndex(0);
      setSearching(false);

      // Save to recent searches
      if (query.trim()) {
        setRecentSearches((prev) => {
          const updated = [query, ...prev.filter((q) => q !== query)].slice(0, 5);
          localStorage.setItem("recentExerciseSearches", JSON.stringify(updated));
          return updated;
        });
      }
    }, 200);
    return () => clearTimeout(handler);
  }, [query, fuse]);

  // --- Load recent searches from localStorage ---
  useEffect(() => {
    const stored = localStorage.getItem("recentExerciseSearches");
    if (stored) setRecentSearches(JSON.parse(stored));
  }, []);

  // --- Keyboard Navigation ---
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!results.length) return;
      if (e.key === "ArrowDown") {
        setActiveIndex((i) => Math.min(i + 1, results.length - 1));
        e.preventDefault();
      } else if (e.key === "ArrowUp") {
        setActiveIndex((i) => Math.max(i - 1, 0));
        e.preventDefault();
      } else if (e.key === "Enter") {
        const exercise = results[activeIndex]?.item;
        if (exercise) window.location.href = `/exercises/${exercise.id}`;
      }
    },
    [results, activeIndex]
  );

  // --- Voice Search ---
  const handleVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Voice search not supported in this browser.");
      return;
    }
    setVoiceActive(true);
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event: any) => {
      setQuery(event.results[0][0].transcript);
      setVoiceActive(false);
      inputRef.current?.focus();
    };
    recognition.onerror = () => setVoiceActive(false);
    recognition.onend = () => setVoiceActive(false);
    recognition.start();
  };

  // --- Accessibility: focus trap and ARIA roles ---
  useEffect(() => {
    if (results.length && inputRef.current) {
      inputRef.current.setAttribute("aria-controls", "exercise-search-list");
      inputRef.current.setAttribute("aria-activedescendant", `exercise-search-item-${activeIndex}`);
    }
  }, [results, activeIndex]);

  return (
    <div className="w-full max-w-2xl mx-auto my-8">
      <div className="relative w-full">
        <Input
          ref={inputRef}
          placeholder="Search exercises by name, muscle, equipment..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="text-lg px-4 py-3 border-primary shadow-lg pr-12"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-expanded={!!results.length}
          aria-label="Search exercises"
        />
        {query && (
          <button
            className="absolute right-12 top-1/2 -translate-y-1/2 text-primary"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            tabIndex={-1}
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          className={`absolute right-3 top-1/2 -translate-y-1/2 text-primary ${voiceActive ? "animate-pulse" : ""}`}
          onClick={handleVoiceSearch}
          aria-label="Voice search"
          tabIndex={-1}
        >
          <FaMicrophone />
        </button>

        {/* Results dropdown */}
        <AnimatePresence>
          {query && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 mt-2 z-50"
            >
              <Card
                className="max-h-[400px] overflow-auto border-primary shadow-2xl bg-background"
                id="exercise-search-list"
                role="listbox"
                aria-label="Search results"
              >
                {searching && (
                  <div className="flex justify-center items-center py-8">
                    <FaSpinner className="animate-spin text-2xl text-primary" />
                  </div>
                )}
                {!searching && results.length === 0 && (
                  <div className="p-6 text-center text-muted-foreground">No results found.</div>
                )}
                {!searching && results.length > 0 && (
                  <div>
                    {results.map((result, idx) => {
                      const exercise = result.item;
                      const matches = result.matches?.find((m) => m.key === "name")?.indices ?? [];
                      return (
                        <Link
                          key={exercise.id}
                          href={`/exercises/${exercise.id}`}
                          id={`exercise-search-item-${idx}`}
                          role="option"
                          aria-selected={activeIndex === idx}
                          tabIndex={-1}
                          className={`block transition rounded ${
                            activeIndex === idx
                              ? "bg-primary/20 ring-2 ring-primary"
                              : "hover:bg-primary/10"
                          }`}
                          onMouseEnter={() => setActiveIndex(idx)}
                        >
                          <div className="flex items-center gap-4 p-3">
                            <img
                              src={exercise.gifUrl}
                              alt={exercise.name}
                              className="w-16 h-16 object-contain rounded bg-white border"
                            />
                            <div>
                              <div className="font-semibold text-primary">
                                {highlightMatch(exercise.name, matches)}
                              </div>
                              <div className="text-sm text-muted-foreground capitalize">
                                {exercise.bodyPart} &bull; {exercise.equipment}
                              </div>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* Loading indicator */}
      {loading && (
        <div className="flex justify-center items-center py-8">
          <FaSpinner className="animate-spin text-2xl text-primary" />
        </div>
      )}
      {/* Recent searches */}
      {!query && recentSearches.length > 0 && (
        <Card className="mt-4 p-4 border-primary shadow-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-primary">Recent Searches</span>
            <button
              className="text-red-500 hover:text-red-700 text-lg px-2"
              onClick={() => {
                setRecentSearches([]);
                localStorage.removeItem("recentExerciseSearches");
              }}
              aria-label="Clear recent searches"
              title="Clear recent searches"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((s, i) => (
              <button
                key={i}
                className="px-3 py-1 rounded bg-primary/10 hover:bg-primary/20 transition text-primary"
                onClick={() => setQuery(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}