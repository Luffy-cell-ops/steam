import Link from 'next/link'
import Image from 'next/image'
import { Carousel } from '@/components/Carousel'

async function fetchDiscovery() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/discovery`, {
    // ensure dynamic fetch during build/dev
    cache: 'no-store'
  })
  return res.json()
}

export default async function HomePage() {
  const { features, classicTv, animation } = await fetchDiscovery()
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">Stream Hub</h1>
      <p className="mt-2 text-gray-300">Public domain and Creative Commons streaming</p>

      <Carousel
        title="Trending Feature Films"
        items={features}
        renderItem={(item: any) => (
          <Link href={`/watch/${encodeURIComponent(item.identifier)}`} className="block">
            <div className="relative aspect-[2/3] w-full bg-black/40 rounded">
              <Image
                src={`https://archive.org/services/img/${item.identifier}`}
                alt={item.title || item.identifier}
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="mt-2 text-sm line-clamp-2">{item.title || item.identifier}</div>
          </Link>
        )}
      />

      <Carousel
        title="Classic TV"
        items={classicTv}
        renderItem={(item: any) => (
          <Link href={`/watch/${encodeURIComponent(item.identifier)}`} className="block">
            <div className="relative aspect-[2/3] w-full bg-black/40 rounded">
              <Image
                src={`https://archive.org/services/img/${item.identifier}`}
                alt={item.title || item.identifier}
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="mt-2 text-sm line-clamp-2">{item.title || item.identifier}</div>
          </Link>
        )}
      />

      <Carousel
        title="Animation & Anime"
        items={animation}
        renderItem={(item: any) => (
          <Link href={`/watch/${encodeURIComponent(item.identifier)}`} className="block">
            <div className="relative aspect-[2/3] w-full bg-black/40 rounded">
              <Image
                src={`https://archive.org/services/img/${item.identifier}`}
                alt={item.title || item.identifier}
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="mt-2 text-sm line-clamp-2">{item.title || item.identifier}</div>
          </Link>
        )}
      />
    </main>
  )
}

