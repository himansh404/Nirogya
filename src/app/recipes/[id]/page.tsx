"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import { motion } from "framer-motion";
Chart.register(ArcElement, Tooltip, Legend);

export default function RecipeDetailPage() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecipe() {
      const res = await fetch(`/api/recipes/${id}`);
      const data = await res.json();
      setRecipe(data);
      setLoading(false);
    }
    fetchRecipe();
  }, [id]);

  if (loading) return <div className="text-lg">Loading recipe...</div>;
  if (!recipe) return <div className="text-lg text-destructive">Recipe not found.</div>;

  // Extract macros
  const nutrients = recipe.nutrition?.nutrients || [];
  const calories = Math.round(nutrients.find((n: any) => n.name === "Calories")?.amount || 0);
  const protein = Math.round(nutrients.find((n: any) => n.name === "Protein")?.amount || 0);
  const carbs = Math.round(nutrients.find((n: any) => n.name === "Carbohydrates")?.amount || 0);
  const fat = Math.round(nutrients.find((n: any) => n.name === "Fat")?.amount || 0);

  const pieData = {
    labels: ["Protein", "Carbs", "Fat"],
    datasets: [
      {
        data: [protein, carbs, fat],
        backgroundColor: ["#34d399", "#60a5fa", "#fbbf24"],
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background px-2 py-8 flex flex-col items-center">
      <motion.div
        className="w-full max-w-3xl rounded-2xl shadow-2xl p-8 bg-background border border-border flex flex-col md:flex-row gap-10 items-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full max-w-xs h-72 object-cover rounded-xl border shadow-lg bg-background"
        />
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-primary mb-2">{recipe.title}</h1>
          <div className="mb-2 text-muted-foreground">
            <span className="font-semibold">Calories:</span> {calories} kcal
          </div>
          <div className="mb-4">
            <Pie data={pieData} options={{
              plugins: {
                legend: { display: true, position: "bottom" }
              },
              animation: { animateScale: true }
            }} />
          </div>
          <div className="mb-2">
            <span className="font-semibold">Health Tags:</span>{" "}
            {recipe.vegetarian && <span className="tag">Vegetarian</span>}
            {recipe.vegan && <span className="tag">Vegan</span>}
            {recipe.glutenFree && <span className="tag">Gluten Free</span>}
            {recipe.dairyFree && <span className="tag">Dairy Free</span>}
          </div>
          <div>
            <span className="font-semibold">Ingredients:</span>
            <ul className="list-disc ml-6">
              {recipe.extendedIngredients?.map((ing: any) => (
                <li key={ing.id}>{ing.original}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
      <motion.div
        className="w-full max-w-3xl mt-8 p-8 rounded-2xl shadow bg-background border border-border"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-bold mb-4 text-primary">Instructions</h2>
        <ol className="list-decimal ml-6 space-y-2">
          {recipe.analyzedInstructions?.[0]?.steps?.map((step: any) => (
            <li key={step.number}>{step.step}</li>
          ))}
        </ol>
      </motion.div>
    </div>
  );
}