import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams.get('q');
  if (!search) {
    return NextResponse.json({ error: 'Missing search query' }, { status: 400 });
  }

  const response = await fetch(
    `https://youtube-search-and-download.p.rapidapi.com/search?query=${encodeURIComponent(search)}&type=v&sort=r`,
    {
      headers: {
        'X-RapidAPI-Key': process.env.YOUTUBE_RAPIDAPI_KEY || '',
        'X-RapidAPI-Host': 'youtube-search-and-download.p.rapidapi.com',
      },
    }
  );

  const data = await response.json();
  return NextResponse.json(data);
}