import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getOrSetUserId } from '@/lib/user'

export async function POST(request: Request) {
  const userId = getOrSetUserId()
  const body = await request.json().catch(() => ({} as any))
  const { identifier, title } = body as { identifier: string; title?: string }
  if (!identifier) return NextResponse.json({ error: 'identifier required' }, { status: 400 })

  const slug = identifier
  const media = await prisma.media.upsert({
    where: { slug },
    update: {},
    create: {
      slug,
      source: 'INTERNET_ARCHIVE',
      sourceId: identifier,
      title: title || identifier,
      type: 'SERIES'
    }
  })

  await prisma.favorite.upsert({
    where: { userId_mediaId: { userId, mediaId: media.id } },
    update: {},
    create: { userId, mediaId: media.id }
  })
  return NextResponse.json({ ok: true })
}

export async function DELETE(request: Request) {
  const userId = getOrSetUserId()
  const { searchParams } = new URL(request.url)
  const identifier = searchParams.get('identifier')
  if (!identifier) return NextResponse.json({ error: 'identifier required' }, { status: 400 })

  const media = await prisma.media.findUnique({ where: { slug: identifier } })
  if (media) {
    await prisma.favorite.deleteMany({ where: { userId, mediaId: media.id } })
  }
  return NextResponse.json({ ok: true })
}

