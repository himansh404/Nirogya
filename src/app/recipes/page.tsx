"use client";
import React, { useState } from "react";
import RecipeSearch from "@/components/RecipeSearch";
import RecipeCard from "@/components/RecipeCard";
import { motion } from "framer-motion";

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (q: string, byIngredients = false) => {
    setLoading(true);
    setRecipes([]);
    const url = byIngredients
      ? `/api/recipes?ingredients=${encodeURIComponent(q)}`
      : `/api/recipes?search=${encodeURIComponent(q)}`;
    const res = await fetch(url);
    const data = await res.json();
    setRecipes(data.results || data || []);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background px-2 py-8 flex flex-col items-center">
      <motion.h1
        className="text-4xl font-bold mb-8 text-primary"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🍲 Recipe Generator & Analyzer
      </motion.h1>
      <RecipeSearch onSearch={handleSearch} />
      {loading && <div className="text-lg">Loading recipes...</div>}
      {!loading && recipes.length === 0 && (
        <div className="text-muted-foreground">No recipes found. Try searching!</div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 w-full max-w-6xl">
        {recipes.map((recipe: any) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}