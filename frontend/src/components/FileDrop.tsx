import { FileText, Upload, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

const accepted = ['application/pdf', 'image/png', 'image/jpeg']

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`

export function FileDrop({ file, onChange }: { file: File | null; onChange: (file: File | null) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')
  const preview = useMemo(() => (file && file.type !== 'application/pdf' ? URL.createObjectURL(file) : ''), [file])
  useEffect(() => () => URL.revokeObjectURL(preview), [preview])

  const pick = (picked?: File) => {
    if (!picked) return
    if (!accepted.includes(picked.type)) return setError('Only PDF, PNG or JPG files are supported.')
    setError('')
    onChange(picked)
  }

  if (file) {
    return (
      <div className="overflow-hidden rounded-lg border border-stone-200">
        <div className="bg-grid flex h-56 items-center justify-center bg-stone-50 p-4">
          {preview ? (
            <img src={preview} alt={file.name} className="max-h-full max-w-full object-contain" />
          ) : (
            <FileText className="size-12 text-stone-400" strokeWidth={1.25} />
          )}
        </div>
        <div className="flex items-center gap-3 border-t border-stone-200 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{file.name}</p>
            <p className="text-xs text-stone-500">{formatSize(file.size)}</p>
          </div>
          <button type="button" onClick={() => onChange(null)} className="rounded-md p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700" aria-label="Remove file">
            <X className="size-4" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => input.current?.click()}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          pick(event.dataTransfer.files[0])
        }}
        className={`bg-grid flex h-56 w-full flex-col items-center justify-center rounded-lg border border-dashed text-center transition-colors ${dragging ? 'border-brick-600 bg-brick-50' : 'border-stone-300 bg-stone-50 hover:border-stone-400'}`}
      >
        <span className="flex size-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 shadow-xs">
          <Upload className="size-5" strokeWidth={1.75} />
        </span>
        <span className="mt-4 text-sm font-medium">Drop a floor plan or click to browse</span>
        <span className="mt-1 text-xs text-stone-500">CAD drawing as PDF, PNG or JPG</span>
      </button>
      <input ref={input} type="file" accept={accepted.join(',')} hidden onChange={(event) => pick(event.target.files?.[0])} />
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
    </div>
  )
}
