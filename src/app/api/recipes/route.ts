import { NextRequest, NextResponse } from 'next/server';

const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com/recipes';

export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams.get('search');
  const ingredients = req.nextUrl.searchParams.get('ingredients');
  let url = '';

  if (ingredients) {
    // Search by ingredients
    url = `${BASE_URL}/findByIngredients?ingredients=${encodeURIComponent(
      ingredients
    )}&number=12&apiKey=${SPOONACULAR_API_KEY}`;
  } else if (search) {
    // Search by name
    url = `${BASE_URL}/complexSearch?query=${encodeURIComponent(
      search
    )}&number=12&addRecipeNutrition=true&apiKey=${SPOONACULAR_API_KEY}`;
  } else {
    return NextResponse.json({ error: 'Missing search or ingredients' }, { status: 400 });
  }

  const res = await fetch(url);
  if (!res.ok) {
    return NextResponse.json({ error: 'Failed to fetch recipes' }, { status: 500 });
  }
  const data = await res.json();
  return NextResponse.json(data);
}