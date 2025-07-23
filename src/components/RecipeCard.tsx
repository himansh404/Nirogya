import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function RecipeCard({ recipe }: { recipe: any }) {
  return (
    <motion.div
      className="rounded-xl overflow-hidden shadow-lg border bg-background text-foreground hover:scale-105 transition-transform"
      whileHover={{ scale: 1.05 }}
    >
      <Link href={`/recipes/${recipe.id}`}>
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2">{recipe.title}</h3>
          {recipe.nutrition && (
            <div className="text-sm text-muted-foreground mb-2">
              Calories: {Math.round(recipe.nutrition.nutrients.find((n: any) => n.name === "Calories")?.amount || 0)}
            </div>
          )}
          {recipe.usedIngredientCount !== undefined && (
            <div className="text-xs text-muted-foreground">
              Uses {recipe.usedIngredientCount} of your ingredients
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}