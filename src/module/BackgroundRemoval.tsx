'use client'

import { useCallback, useRef, useState } from 'react'

// ── BackgroundRemoval ─────────────────────────────────────────────────────────
// Remove background from images using remove.bg API or a local Canvas/ML approach.
// Provides drag-and-drop upload, processing state, before/after comparison,
// and PNG download of the result.
// Web equivalent of ShipSwift's SWSubjectLifting (VisionKit ImageAnalysis).
//
// > PRO recipe — requires VINANCE_API_KEY
//
// Backend route: POST /api/remove-bg (proxies to remove.bg with your key)

interface BackgroundRemovalProps {
  /** POST endpoint that proxies to remove.bg. Receives FormData { image_file } */
  apiUrl?: string
  /** Extra request headers */
  headers?: Record<string, string>
  /** Called when processing completes with the result PNG URL */
  onResult?: (url: string, originalUrl: string) => void
  className?: string
}

type Stage = 'idle' | 'dragging' | 'uploading' | 'done' | 'error'

export function BackgroundRemoval({
  apiUrl = '/api/remove-bg',
  headers = {},
  onResult,
  className = '',
}: BackgroundRemovalProps) {
  const [stage, setStage] = useState<Stage>('idle')
  const [originalUrl, setOriginalUrl] = useState<string | null>(null)
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [sliderPos, setSliderPos] = useState(50)
  const inputRef = useRef<HTMLInputElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

  const processFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file.'); return
    }
    setOriginalUrl(URL.createObjectURL(file))
    setResultUrl(null)
    setStage('uploading')
    setProgress(0)
    setError(null)

    const formData = new FormData()
    formData.append('image_file', file)
    formData.append('size', 'auto')

    try {
      const xhr = new XMLHttpRequest()
      xhr.open('POST', apiUrl)
      Object.entries(headers).forEach(([k, v]) => xhr.setRequestHeader(k, v))
      xhr.upload.onprogress = e => { if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 80)) }
      const blob = await new Promise<Blob>((resolve, reject) => {
        xhr.onload = () => {
          setProgress(100)
          if (xhr.status === 200) resolve(new Blob([xhr.response], { type: 'image/png' }))
          else {
            try { const j = JSON.parse(xhr.responseText); reject(new Error(j.errors?.[0]?.title ?? `HTTP ${xhr.status}`)) }
            catch { reject(new Error(`HTTP ${xhr.status}`)) }
          }
        }
        xhr.onerror = () => reject(new Error('Network error'))
        xhr.responseType = 'arraybuffer'
        xhr.send(formData)
      })
      const url = URL.createObjectURL(blob)
      setResultUrl(url)
      setStage('done')
      onResult?.(url, originalUrl!)
    } catch (e: unknown) {
      setError((e as Error).message)
      setStage('error')
    }
  }, [apiUrl, headers, originalUrl, onResult])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setStage('idle')
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }

  const download = () => {
    if (!resultUrl) return
    const a = document.createElement('a')
    a.href = resultUrl; a.download = 'background-removed.png'; a.click()
  }

  const reset = () => {
    setStage('idle'); setOriginalUrl(null); setResultUrl(null)
    setProgress(0); setError(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  // Slider drag for before/after comparison
  const handleSliderDrag = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = sliderRef.current?.getBoundingClientRect()
    if (!rect) return
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    setSliderPos(pct)
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Upload zone */}
      {stage === 'idle' || stage === 'dragging' ? (
        <div
          onDragOver={e => { e.preventDefault(); setStage('dragging') }}
          onDragLeave={() => setStage('idle')}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-colors ${stage === 'dragging' ? 'border-white/40 bg-white/5' : 'border-white/15 hover:border-white/30'}`}
        >
          <input ref={inputRef} type="file" accept="image/*" className="sr-only"
            onChange={e => { const f = e.target.files?.[0]; if (f) processFile(f) }} />
          <div className="text-5xl mb-3">✂️</div>
          <p className="text-sm font-medium text-white">Drop image or click to upload</p>
          <p className="text-xs text-gray-500 mt-1">Supports JPG, PNG, WebP · Powered by remove.bg</p>
        </div>
      ) : null}

      {/* Processing state */}
      {stage === 'uploading' && (
        <div className="rounded-2xl border border-white/10 p-8 text-center space-y-4">
          {originalUrl && <img src={originalUrl} alt="" className="w-32 h-32 object-cover rounded-xl mx-auto opacity-60" />}
          <div className="space-y-2">
            <p className="text-sm text-white">Removing background…</p>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-xs text-gray-500">{progress}%</p>
          </div>
        </div>
      )}

      {/* Error state */}
      {stage === 'error' && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/8 p-6 text-center space-y-3">
          <p className="text-2xl">⚠️</p>
          <p className="text-sm text-red-400">{error}</p>
          <button onClick={reset} className="px-4 py-2 text-sm bg-white/8 hover:bg-white/12 rounded-xl text-white transition-colors">Try Again</button>
        </div>
      )}

      {/* Result: before/after slider */}
      {stage === 'done' && originalUrl && resultUrl && (
        <div className="space-y-4">
          <div
            ref={sliderRef}
            className="relative rounded-2xl overflow-hidden cursor-ew-resize select-none"
            style={{ aspectRatio: '4/3' }}
            onMouseMove={e => { if (e.buttons === 1) handleSliderDrag(e) }}
            onTouchMove={handleSliderDrag}
          >
            {/* Original (behind) */}
            <img src={originalUrl} alt="Original" className="absolute inset-0 w-full h-full object-cover" />
            {/* Result (clipped) */}
            <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
              <img src={resultUrl} alt="Result" className="absolute inset-0 w-full h-full object-cover"
                style={{ width: `${100 / (sliderPos / 100)}%`, maxWidth: 'none' }} />
            </div>
            {/* Divider */}
            <div className="absolute top-0 bottom-0 w-0.5 bg-white" style={{ left: `${sliderPos}%` }}>
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 bg-white rounded-full shadow-lg flex items-center justify-center text-black text-xs font-bold">
                ◀▶
              </div>
            </div>
            {/* Labels */}
            <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded-lg">Before</div>
            <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-lg">After</div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button onClick={download} className="flex-1 py-3 bg-white text-black rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors">
              ↓ Download PNG
            </button>
            <button onClick={reset} className="px-5 py-3 border border-white/15 text-white rounded-xl text-sm hover:bg-white/5 transition-colors">
              New Image
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default BackgroundRemoval
