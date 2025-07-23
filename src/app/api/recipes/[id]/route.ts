import { NextRequest, NextResponse } from 'next/server';

const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  const url = `https://api.spoonacular.com/recipes/${id}/information?includeNutrition=true&apiKey=${SPOONACULAR_API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) {
    return NextResponse.json({ error: 'Failed to fetch recipe details' }, { status: 500 });
  }
  const data = await res.json();
  return NextResponse.json(data);
}