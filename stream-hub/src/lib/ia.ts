import ky from 'ky'

export type IaSearchItem = {
  identifier: string
  title?: string
  description?: string
  year?: string
  creator?: string | string[]
  mediatype?: string
}

export type IaFile = {
  name: string
  format?: string
  size?: string
  length?: string
  // Some files include direct URLs, otherwise we build them
}

const IA_BASE = process.env.IA_BASE || 'https://archive.org'

// Simple helper to fetch JSON with CORS-friendly proxy for non-browser contexts
const http = ky.create({
  prefixUrl: IA_BASE,
  timeout: 20000,
  retry: { limit: 2 }
})

export async function searchIaMovies(query: string, opts?: { rows?: number; page?: number; collection?: string }) {
  const rows = opts?.rows ?? 50
  const page = opts?.page ?? 1
  const collection = opts?.collection
  const search = [
    'mediatype:(movies OR television OR animation)',
    'AND (licenseurl:* OR licenseurl:"Public Domain" OR licenseurl:"Creative Commons")'
  ]
  if (collection) search.push(`AND collection:${JSON.stringify(collection)}`)
  if (query) search.push(`AND (${JSON.stringify(query)})`)

  const url = `advancedsearch.php?q=${encodeURIComponent(search.join(' '))}&output=json&rows=${rows}&page=${page}&fl[]=identifier&fl[]=title&fl[]=description&fl[]=year&fl[]=mediatype`
  const res = await http.get(url).json<any>()
  const items: IaSearchItem[] = res?.response?.docs ?? []
  return items
}

export async function getItemFiles(identifier: string): Promise<IaFile[]> {
  // metadata/IDENTIFIER?output=json returns files array
  const url = `metadata/${encodeURIComponent(identifier)}?output=json`
  const res = await http.get(url).json<any>()
  const files: IaFile[] = res?.files ?? []
  return files
}

export function buildFileUrl(identifier: string, fileName: string): string {
  // Public files are at https://archive.org/download/<identifier>/<fileName>
  return `${IA_BASE}/download/${encodeURIComponent(identifier)}/${encodeURIComponent(fileName)}`
}

export function pickBestVideoFile(files: IaFile[]): IaFile | undefined {
  // Prefer H.264 MP4, fallback to OGG/WEBM
  const prioritizedFormats = ['MPEG4', 'h.264', 'H.264', 'MP4', 'Matroska', 'Ogg Video', 'WebM']
  const videos = files.filter(f => /\.(mp4|m4v|mkv|webm|ogv)$/i.test(f.name))
  if (videos.length === 0) return undefined
  // Sort by format preference, then by size
  videos.sort((a, b) => {
    const ai = prioritizedFormats.findIndex(p => (a.format || '').includes(p))
    const bi = prioritizedFormats.findIndex(p => (b.format || '').includes(p))
    const ap = ai === -1 ? 999 : ai
    const bp = bi === -1 ? 999 : bi
    if (ap !== bp) return ap - bp
    const as = Number(a.size || '0')
    const bs = Number(b.size || '0')
    return bs - as
  })
  return videos[0]
}

