'use client'

import { useCallback, useRef, useState } from 'react'

// ── ImageUpload ───────────────────────────────────────────────────────────────
// Drag-and-drop image uploader with preview, webcam capture, and upload progress.
// Camera equivalent for the Web — no native dependencies required.

interface UploadedFile {
  id: string
  file: File
  preview: string
  progress: number
  status: 'pending' | 'uploading' | 'done' | 'error'
  url?: string
}

interface ImageUploadProps {
  /** POST endpoint for file upload. If omitted, files are kept client-side only. */
  uploadUrl?: string
  /** Extra headers (e.g. Authorization: Bearer token) */
  headers?: Record<string, string>
  /** Max files. Default: 5 */
  maxFiles?: number
  /** Max size per file in bytes. Default: 10 MB */
  maxSize?: number
  /** Accepted MIME types. Default: image/* */
  accept?: string
  /** Called when a file upload completes */
  onUpload?: (url: string, file: File) => void
  /** Called when all uploads are done */
  onComplete?: (urls: string[]) => void
  className?: string
}

function generateId() {
  return Math.random().toString(36).slice(2)
}

export function ImageUpload({
  uploadUrl,
  headers = {},
  maxFiles = 5,
  maxSize = 10 * 1024 * 1024,
  accept = 'image/*',
  onUpload,
  onComplete,
  className = '',
}: ImageUploadProps) {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [dragging, setDragging] = useState(false)
  const [webcamActive, setWebcamActive] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const addFiles = useCallback(async (incoming: File[]) => {
    const allowed = incoming
      .filter(f => f.size <= maxSize)
      .slice(0, maxFiles - files.length)

    const entries: UploadedFile[] = allowed.map(file => ({
      id: generateId(),
      file,
      preview: URL.createObjectURL(file),
      progress: 0,
      status: 'pending',
    }))

    setFiles(prev => [...prev, ...entries])

    if (!uploadUrl) return

    for (const entry of entries) {
      setFiles(prev => prev.map(f => f.id === entry.id ? { ...f, status: 'uploading' } : f))

      const formData = new FormData()
      formData.append('file', entry.file)

      try {
        const xhr = new XMLHttpRequest()
        xhr.open('POST', uploadUrl)
        Object.entries(headers).forEach(([k, v]) => xhr.setRequestHeader(k, v))

        xhr.upload.onprogress = e => {
          if (!e.lengthComputable) return
          const pct = Math.round((e.loaded / e.total) * 100)
          setFiles(prev => prev.map(f => f.id === entry.id ? { ...f, progress: pct } : f))
        }

        const url = await new Promise<string>((resolve, reject) => {
          xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
              try { resolve(JSON.parse(xhr.responseText).url ?? uploadUrl) } catch { resolve(uploadUrl!) }
            } else reject(new Error(`HTTP ${xhr.status}`))
          }
          xhr.onerror = () => reject(new Error('Network error'))
          xhr.send(formData)
        })

        setFiles(prev => prev.map(f => f.id === entry.id ? { ...f, status: 'done', progress: 100, url } : f))
        onUpload?.(url, entry.file)
      } catch {
        setFiles(prev => prev.map(f => f.id === entry.id ? { ...f, status: 'error' } : f))
      }
    }

    const doneUrls = files.filter(f => f.status === 'done' && f.url).map(f => f.url!)
    if (doneUrls.length > 0) onComplete?.(doneUrls)
  }, [files, maxFiles, maxSize, uploadUrl, headers, onUpload, onComplete])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    addFiles(Array.from(e.dataTransfer.files))
  }, [addFiles])

  const openWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      streamRef.current = stream
      setWebcamActive(true)
      if (videoRef.current) videoRef.current.srcObject = stream
    } catch { /* permission denied */ }
  }

  const capturePhoto = () => {
    const video = videoRef.current
    if (!video) return
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext('2d')?.drawImage(video, 0, 0)
    canvas.toBlob(blob => {
      if (!blob) return
      const file = new File([blob], `capture-${Date.now()}.jpg`, { type: 'image/jpeg' })
      addFiles([file])
    }, 'image/jpeg', 0.9)
    stopWebcam()
  }

  const stopWebcam = () => {
    streamRef.current?.getTracks().forEach(t => t.stop())
    streamRef.current = null
    setWebcamActive(false)
  }

  const removeFile = (id: string) => {
    setFiles(prev => {
      const f = prev.find(f => f.id === id)
      if (f) URL.revokeObjectURL(f.preview)
      return prev.filter(f => f.id !== id)
    })
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Drop zone */}
      {!webcamActive && (
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors ${
            dragging ? 'border-white/40 bg-white/5' : 'border-white/15 hover:border-white/30 hover:bg-white/3'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple={maxFiles > 1}
            className="sr-only"
            onChange={e => addFiles(Array.from(e.target.files ?? []))}
          />
          <div className="text-4xl mb-3">📁</div>
          <p className="text-sm text-white font-medium">Drop images here or click to browse</p>
          <p className="text-xs text-gray-500 mt-1">
            Up to {maxFiles} file{maxFiles > 1 ? 's' : ''} · max {Math.round(maxSize / 1024 / 1024)} MB each
          </p>
        </div>
      )}

      {/* Webcam */}
      {webcamActive && (
        <div className="rounded-2xl overflow-hidden border border-white/10 relative">
          <video ref={videoRef} autoPlay playsInline className="w-full" />
          <div className="absolute bottom-4 inset-x-0 flex justify-center gap-3">
            <button onClick={capturePhoto} className="px-5 py-2 bg-white text-black rounded-full text-sm font-bold">
              Capture
            </button>
            <button onClick={stopWebcam} className="px-5 py-2 bg-black/60 text-white rounded-full text-sm">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Camera button */}
      {!webcamActive && (
        <button
          onClick={openWebcam}
          className="w-full py-2.5 rounded-xl border border-white/15 text-sm text-gray-400 hover:text-white hover:border-white/30 transition-colors"
        >
          📷 Use camera
        </button>
      )}

      {/* Preview grid */}
      {files.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {files.map(f => (
            <div key={f.id} className="relative aspect-square rounded-xl overflow-hidden border border-white/10 group">
              <img src={f.preview} alt="" className="w-full h-full object-cover" />

              {/* Progress overlay */}
              {f.status === 'uploading' && (
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2">
                  <div className="w-2/3 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full transition-all" style={{ width: `${f.progress}%` }} />
                  </div>
                  <span className="text-xs text-white">{f.progress}%</span>
                </div>
              )}

              {/* Status badges */}
              {f.status === 'done' && (
                <div className="absolute top-2 right-2 bg-green-500 rounded-full w-5 h-5 flex items-center justify-center text-xs">✓</div>
              )}
              {f.status === 'error' && (
                <div className="absolute top-2 right-2 bg-red-500 rounded-full w-5 h-5 flex items-center justify-center text-xs">!</div>
              )}

              {/* Remove button */}
              <button
                onClick={() => removeFile(f.id)}
                className="absolute top-2 left-2 bg-black/70 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ImageUpload
