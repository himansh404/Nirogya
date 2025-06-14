import { NextRequest, NextResponse } from "next/server";

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;

export async function POST(req: NextRequest) {
  const { ingredients } = await req.json();
  console.log("Received ingredients:", ingredients);

  if (!RAPIDAPI_KEY) {
    console.log("Missing RapidAPI key");
    return NextResponse.json({ error: "Missing RapidAPI key" }, { status: 500 });
  }

  // Join ingredients as a single string, as required by the API
  const ingrString = ingredients.join(", ");

  // Build the query string
  const params = new URLSearchParams({
    'nutrition-type': 'cooking',
    ingr: ingrString,
  });

  try {
    const edamamRes = await fetch(
      `https://edamam-edamam-nutrition-analysis.p.rapidapi.com/api/nutrition-data?${params.toString()}`,
      {
        method: "GET",
        headers: {
          "x-rapidapi-key": RAPIDAPI_KEY!,
          "x-rapidapi-host": "edamam-edamam-nutrition-analysis.p.rapidapi.com",
        },
      }
    );

    if (!edamamRes.ok) {
      const errText = await edamamRes.text();
      console.log("Edamam API error:", errText);
      return NextResponse.json({ error: errText }, { status: 500 });
    }

    const data = await edamamRes.json();
    console.log("Edamam API success:", data);

    const macros = {
      calories: Math.round(data.calories || 0),
      protein: Math.round(data.totalNutrients?.PROCNT?.quantity || 0),
      carbs: Math.round(data.totalNutrients?.CHOCDF?.quantity || 0),
      fats: Math.round(data.totalNutrients?.FAT?.quantity || 0),
    };

    const recipe = {
      name: `Custom Recipe with ${ingredients.join(", ")}`,
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
      ingredients: ingredients,
      steps: [
        `Prepare the following: ${ingredients.join(", ")}.`,
        "Mix all ingredients together.",
        "Cook as desired and enjoy your healthy meal!"
      ],
      macros,
    };

    return NextResponse.json({ recipe });
  } catch (err: any) {
    console.log("Server error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to fetch nutrition data" },
      { status: 500 }
    );
  }
}