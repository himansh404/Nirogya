"use client";
import MacroSummary from "./MacroSummary";

interface RecipeCardProps {
  name: string;
  image?: string;
  ingredients: string[];
  steps: string[];
  macros: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
}

export default function RecipeCard({
  name,
  image,
  ingredients,
  steps,
  macros,
}: RecipeCardProps) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-lg shadow-lg p-6 mt-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">{name}</h2>
      {image && (
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover rounded mb-4"
        />
      )}
      <MacroSummary {...macros} />
      <div className="mb-4">
        <h3 className="font-semibold mb-1">Ingredients</h3>
        <ul className="list-disc list-inside text-sm">
          {ingredients.map((ing, idx) => (
            <li key={ing + idx}>{ing}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-semibold mb-1">Steps</h3>
        <ol className="list-decimal list-inside text-sm space-y-1">
          {steps.map((step, idx) => (
            <li key={step + idx}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}