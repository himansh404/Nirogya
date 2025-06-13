import { NextRequest, NextResponse } from 'next/server';

const EXERCISE_DB_URL = 'https://exercisedb.p.rapidapi.com/exercises';

export async function GET(req: NextRequest) {
  try {
    const page = parseInt(req.nextUrl.searchParams.get('page') || '1', 10);
    const limit = parseInt(req.nextUrl.searchParams.get('limit') || '10', 10);
    const offset = (page - 1) * limit;

    // You can add more query params for filtering if needed
    const url = `${EXERCISE_DB_URL}?limit=${limit}&offset=${offset}`;

    const response = await fetch(url, {
      headers: {
        'X-RapidAPI-Key': process.env.EXERCISEDB_API_KEY || '',
        'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch exercises');
    }

    const data = await response.json();

    // If the API does not return total count, you can't know total pages without fetching all
    // So, just return the data and let the frontend handle "Next" until data.length < limit
    return NextResponse.json({
      data,
      page,
      limit,
      isLastPage: data.length < limit,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch exercises' }, { status: 500 });
  }
}