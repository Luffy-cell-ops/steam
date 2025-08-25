import { NextResponse } from 'next/server'
import { searchIaMovies } from '@/lib/ia'

export async function GET() {
  // Basic curated collections: feature_films, classic_tv
  const [features, classicTv, animation] = await Promise.all([
    searchIaMovies('', { rows: 30, collection: 'feature_films' }),
    searchIaMovies('', { rows: 30, collection: 'classic_tv' }),
    searchIaMovies('anime OR animation', { rows: 30 })
  ])

  return NextResponse.json({
    features,
    classicTv,
    animation
  })
}

