"use client";
import React, { useState } from "react";
import HealthMoto from "./HealthMoto";
import IngredientInput from "./IngredientInput";
import RecipeCard from "./RecipeCard";
import { Button } from "@/components/ui/button";

export default function RecipeGenerator() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recipe, setRecipe] = useState<any>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setRecipe(null);

    try {
      // Call your API route (replace with real AI/backend logic)
      const res = await fetch("/api/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients }),
      });
      if (!res.ok) throw new Error("Failed to generate recipe");
      const data = await res.json();
      setRecipe(data.recipe);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <HealthMoto />
      <IngredientInput ingredients={ingredients} setIngredients={setIngredients} />
      <Button
        className="mt-4"
        onClick={handleGenerate}
        disabled={loading || ingredients.length === 0}
      >
        {loading ? "Generating..." : "Generate Recipe"}
      </Button>
      {error && <div className="text-red-500 mt-4">{error}</div>}
      {recipe && (
        <RecipeCard
          name={recipe.name}
          image={recipe.image}
          ingredients={recipe.ingredients}
          steps={recipe.steps}
          macros={recipe.macros}
        />
      )}
    </div>
  );
}