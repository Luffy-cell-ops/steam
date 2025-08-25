import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const since = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7)
  const [mostWatched, mostFavorited] = await Promise.all([
    prisma.play.groupBy({
      by: ['mediaId'],
      where: { startedAt: { gte: since } },
      _count: { mediaId: true },
      orderBy: { _count: { mediaId: 'desc' } },
      take: 20
    }),
    prisma.favorite.groupBy({
      by: ['mediaId'],
      _count: { mediaId: true },
      orderBy: { _count: { mediaId: 'desc' } },
      take: 20
    })
  ])

  const mediaIds = Array.from(new Set([...mostWatched.map(m => m.mediaId), ...mostFavorited.map(m => m.mediaId)]))
  const media = await prisma.media.findMany({ where: { id: { in: mediaIds } } })
  const idToSlug = Object.fromEntries(media.map(m => [m.id, m.slug]))

  return NextResponse.json({
    mostWatched: mostWatched.map(m => ({ identifier: idToSlug[m.mediaId], count: m._count.mediaId })),
    mostFavorited: mostFavorited.map(m => ({ identifier: idToSlug[m.mediaId], count: m._count.mediaId }))
  })
}

