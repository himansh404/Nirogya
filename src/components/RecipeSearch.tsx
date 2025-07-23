import React, { useState } from "react";
import { motion } from "framer-motion";

export default function RecipeSearch({ onSearch }: { onSearch: (q: string, byIngredients?: boolean) => void }) {
  const [query, setQuery] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [mode, setMode] = useState<"name" | "ingredients">("name");

  return (
    <motion.div
      className="flex flex-col md:flex-row gap-4 items-center justify-center mb-8"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex gap-2">
        <button
          className={`px-4 py-2 rounded ${mode === "name" ? "bg-primary text-white" : "bg-muted"}`}
          onClick={() => setMode("name")}
        >
          Search by Name
        </button>
        <button
          className={`px-4 py-2 rounded ${mode === "ingredients" ? "bg-primary text-white" : "bg-muted"}`}
          onClick={() => setMode("ingredients")}
        >
          By Ingredients
        </button>
      </div>
      {mode === "name" ? (
        <input
          className="border rounded px-4 py-2 w-64"
          placeholder="e.g. Chicken Curry"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === "Enter" && onSearch(query)}
        />
      ) : (
        <input
          className="border rounded px-4 py-2 w-64"
          placeholder="e.g. chicken, rice, tomato"
          value={ingredients}
          onChange={e => setIngredients(e.target.value)}
          onKeyDown={e => e.key === "Enter" && onSearch(ingredients, true)}
        />
      )}
      <button
        className="px-4 py-2 bg-primary text-white rounded shadow hover:bg-primary/90 transition"
        onClick={() => mode === "name" ? onSearch(query) : onSearch(ingredients, true)}
      >
        Search
      </button>
    </motion.div>
  );
}