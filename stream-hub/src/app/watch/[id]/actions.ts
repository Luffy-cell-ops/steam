"use server"
import { prisma } from '@/lib/db'

export async function recordPlay(identifier: string) {
  await prisma.play.create({ data: {
    media: { connectOrCreate: {
      where: { slug: identifier },
      create: { slug: identifier, source: 'INTERNET_ARCHIVE', sourceId: identifier, title: identifier, type: 'SERIES' }
    } }
  } })
}

