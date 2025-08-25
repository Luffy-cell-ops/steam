import { notFound } from 'next/navigation'
import { getItemFiles, pickBestVideoFile, buildFileUrl } from '@/lib/ia'
import { VideoPlayer } from '@/components/VideoPlayer'
import { recordPlay } from './actions'

interface Props {
  params: {
    id: string
  }
}

export default async function WatchPage({ params }: Props) {
  const id = decodeURIComponent(params.id)
  const files = await getItemFiles(id)
  if (!files || files.length === 0) notFound()
  const best = pickBestVideoFile(files)
  if (!best) notFound()
  const src = buildFileUrl(id, best.name)
  const subtitles = files.filter(f => /\.(srt|vtt)$/i.test(f.name))

  return (
    <main className="p-4">
      <h1 className="text-2xl font-semibold mb-4">{id}</h1>
      <div className="w-full max-w-5xl aspect-video bg-black">
        <VideoPlayer
          src={src}
          poster={`https://archive.org/services/img/${id}`}
          onFirstPlay={async () => {
            'use server'
            await recordPlay(id)
          }}
        />
      </div>
      <div className="mt-4 text-sm text-gray-300">
        If playback is slow, try downloading directly from the Internet Archive page.
      </div>
    </main>
  )
}