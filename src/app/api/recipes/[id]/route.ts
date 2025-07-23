import { NextRequest, NextResponse } from 'next/server';

const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;

export async function GET(req: NextRequest) {
  const { id } = req.nextUrl.pathname.match(/\/recipes\/([^/]+)/)?.groups || {};
  // If your Next.js version doesn't support .groups, use:
  // const id = req.nextUrl.pathname.split('/').pop();

  const recipeId = id || req.nextUrl.pathname.split('/').pop();
  const url = `https://api.spoonacular.com/recipes/${recipeId}/information?includeNutrition=true&apiKey=${SPOONACULAR_API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) {
    return NextResponse.json({ error: 'Failed to fetch recipe details' }, { status: 500 });
  }
  const data = await res.json();
  return NextResponse.json(data);
}