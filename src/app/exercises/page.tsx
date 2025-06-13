"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import ExerciseFilters from "@/components/ExerciseFilters";
import ExerciseSearch from "@/components/ExerciseSearch";

type Exercise = {
  id: string;
  name: string;
  bodyPart: string;
  target: string;
  equipment: string;
  gifUrl: string;
  instructions?: string[];
};


export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [bodyParts, setBodyParts] = useState<string[]>([]);
  const [equipments, setEquipments] = useState<string[]>([]);
  const [selectedBodyPart, setSelectedBodyPart] = useState("");
  const [selectedEquipment, setSelectedEquipment] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [isLastPage, setIsLastPage] = useState(false);

  const limit = 10;

  // Fetch filter options from the first page (or you can fetch from a dedicated endpoint if available)
  useEffect(() => {
    fetch(`/api/exercises?page=1&limit=50`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.data)) {
          const exercises = data.data as Exercise[];
          setBodyParts([...new Set(exercises.map((e) => e.bodyPart))]);
          setEquipments([...new Set(exercises.map((e) => e.equipment))]);
        }
      });
  }, []);

  // Fetch paginated exercises for the grid
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    if (selectedBodyPart) params.append("bodyPart", selectedBodyPart);
    if (selectedEquipment) params.append("equipment", selectedEquipment);

    fetch(`/api/exercises?${params}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.data)) {
          setExercises(data.data);
          setIsLastPage(data.data.length < limit);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, selectedBodyPart, selectedEquipment]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [selectedBodyPart, selectedEquipment]);

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-primary">All Exercises</h1>
      <ExerciseSearch/>
      <ExerciseFilters
        bodyParts={bodyParts}
        equipments={equipments}
        selectedBodyPart={selectedBodyPart}
        selectedEquipment={selectedEquipment}
        onBodyPartChange={setSelectedBodyPart}
        onEquipmentChange={setSelectedEquipment}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {exercises.map((exercise) => (
          <Link key={exercise.id} href={`/exercises/${exercise.id}`}>
            <div className="p-4 border rounded-lg shadow hover:scale-105 transition-transform cursor-pointer bg-background">
              <img
                src={exercise.gifUrl}
                alt={exercise.name}
                className="w-full h-40 object-contain mb-2 rounded bg-white"
              />
              <h2 className="text-lg font-bold">{exercise.name}</h2>
              <div className="text-sm text-muted-foreground capitalize">
                {exercise.bodyPart} &bull; {exercise.equipment}
              </div>
            </div>
          </Link>
        ))}
      </div>
      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          className="px-4 py-2 rounded bg-primary text-white disabled:opacity-50"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <span className="text-lg">
          Page {page}
        </span>
        <button
          className="px-4 py-2 rounded bg-primary text-white disabled:opacity-50"
          onClick={() => setPage((p) => p + 1)}
          disabled={isLastPage}
        >
          Next
        </button>
      </div>
    </div>
  );
}