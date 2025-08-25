"use client"
import { useEffect, useRef } from 'react'

type Props = {
  src: string
  poster?: string
  onFirstPlay?: () => Promise<void> | void
}

export function VideoPlayer({ src, poster, onFirstPlay }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video) return

    let hasPlayed = false
    const handlePlay = () => {
      if (!hasPlayed) {
        hasPlayed = true
        Promise.resolve(onFirstPlay?.()).catch(() => {})
      }
    }
    video.addEventListener('play', handlePlay)
    return () => video.removeEventListener('play', handlePlay)
  }, [onFirstPlay])

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (src.endsWith('.m3u8')) {
      import('hls.js').then(({ default: Hls }) => {
        if (Hls.isSupported()) {
          const hls = new Hls()
          hls.loadSource(src)
          hls.attachMedia(video)
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = src
        }
      })
    } else {
      video.src = src
    }
  }, [src])

  return (
    <video ref={ref} className="w-full h-full" controls preload="metadata" poster={poster} />
  )
}

