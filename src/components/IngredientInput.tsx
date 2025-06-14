"use client";
import { useState } from "react";
import { X } from "lucide-react";

interface IngredientInputProps {
  ingredients: string[];
  setIngredients: (ings: string[]) => void;
}

export default function IngredientInput({ ingredients, setIngredients }: IngredientInputProps) {
  const [input, setInput] = useState("");

  const addIngredient = () => {
    const trimmed = input.trim();
    if (trimmed && !ingredients.includes(trimmed.toLowerCase())) {
      setIngredients([...ingredients, trimmed.toLowerCase()]);
      setInput("");
    }
  };

  const removeIngredient = (idx: number) => {
    setIngredients(ingredients.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <label className="block mb-2 font-medium">Ingredients:</label>
      <div className="flex flex-wrap gap-2 mb-2">
        {ingredients.map((ing, idx) => (
          <span
            key={ing + idx}
            className="flex items-center bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
          >
            {ing}
            <button
              type="button"
              className="ml-1 text-primary hover:text-red-500"
              onClick={() => removeIngredient(idx)}
              aria-label="Remove ingredient"
            >
              <X size={16} />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 border rounded px-3 py-2"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") addIngredient();
          }}
          placeholder="Add ingredient and press Enter"
        />
        <button
          type="button"
          className="bg-primary text-white px-4 py-2 rounded font-semibold"
          onClick={addIngredient}
        >
          Add
        </button>
      </div>
    </div>
  );
}