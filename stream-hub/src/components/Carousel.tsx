"use client"
import { useRef } from 'react'

type Props<T> = {
  title: string
  items: T[]
  renderItem: (item: T) => React.ReactNode
}

export function Carousel<T>({ title, items, renderItem }: Props<T>) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <section className="my-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold">{title}</h2>
        <div className="space-x-2">
          <button
            className="px-2 py-1 bg-card rounded"
            onClick={() => ref.current?.scrollBy({ left: -400, behavior: 'smooth' })}
          >
            ◀
          </button>
          <button
            className="px-2 py-1 bg-card rounded"
            onClick={() => ref.current?.scrollBy({ left: 400, behavior: 'smooth' })}
          >
            ▶
          </button>
        </div>
      </div>
      <div ref={ref} className="flex gap-3 overflow-x-auto pb-2">
        {items.map((it, i) => (
          <div key={i} className="min-w-[180px] bg-card rounded p-2">
            {renderItem(it)}
          </div>
        ))}
      </div>
    </section>
  )
}

