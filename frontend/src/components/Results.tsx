import { LayoutGrid, TriangleAlert } from 'lucide-react'
import type { Analysis } from '../lib/api'
import { EmptyState, Stat } from './ui'

const format = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 2 })

export function Results({ analysis }: { analysis: Analysis | null }) {
  const results = analysis?.results
  return (
    <>
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Rooms" value={results ? String(results.rooms.length) : '—'} />
        <Stat label="Total area" value={results ? format(results.total_sqft) : '—'} unit="sq ft" />
        <Stat label="Total area" value={results ? format(results.total_marla) : '—'} unit="marla" />
        {results?.doors != null && <Stat label="Doors" value={String(results.doors)} />}
        {results?.windows != null && <Stat label="Windows" value={String(results.windows)} />}
        {results && <Stat label="Method" value={results.method === 'unet' ? 'U-Net' : 'Classic CV'} />}
      </div>
      <div className="mt-5">
        {!analysis && <EmptyState icon={LayoutGrid} title="No plan analyzed yet" text="Segmented walls, rooms and a room-by-room area table will appear here." />}
        {analysis?.status === 'failed' && <EmptyState icon={TriangleAlert} title="Analysis failed" text="No walls could be found in this drawing. Try a cleaner CAD export." />}
        {analysis?.overlay_url && results && (
          <div className="space-y-5">
            <a href={analysis.overlay_url} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg border border-stone-200 bg-stone-50">
              <img src={analysis.overlay_url} alt={`Segmented ${analysis.filename}`} className="max-h-[28rem] w-full object-contain" />
            </a>
            {results.rooms.length === 0 ? (
              <p className="text-sm text-stone-500">Walls were found, but no closed rooms. Check that the plan width is right.</p>
            ) : (
              <table className="w-full text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-stone-200 text-left text-xs text-stone-500">
                    <th className="py-2 font-medium">Room</th>
                    <th className="py-2 text-right font-medium">sq ft</th>
                    <th className="py-2 text-right font-medium">marla</th>
                  </tr>
                </thead>
                <tbody>
                  {results.rooms.map((room) => (
                    <tr key={room.name} className="border-b border-stone-100 last:border-0">
                      <td className="py-2 font-medium">{room.name}</td>
                      <td className="py-2 text-right">{format(room.area_sqft)}</td>
                      <td className="py-2 text-right">{format(room.area_marla)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </>
  )
}
