'use client'
import { useCallback, useEffect, useRef } from 'react'

const outputs = new WeakMap<HTMLMediaElement, AudioNode>() // A media element can be connected only once.
let audio: AudioContext | null = null

/**
 * Loudness of a microphone or of a sound being played, from 0 to 1. Give the result to `level`.
 * It returns a function, so the page is not drawn again sixty times per second.
 */
export function useLevel(source: MediaStream | HTMLMediaElement | null) {
  const meter = useRef<AnalyserNode | null>(null), data = useRef(new Float32Array(1024))
  useEffect(() => {
    if (!source) return
    audio ??= new AudioContext()
    void audio.resume()
    const m = audio.createAnalyser()
    m.fftSize = 1024
    let from: AudioNode
    if (source instanceof HTMLMediaElement) {
      from = outputs.get(source) ?? audio.createMediaElementSource(source)
      if (!outputs.has(source)) { outputs.set(source, from); from.connect(audio.destination) }
    } else from = audio.createMediaStreamSource(source)
    from.connect(m); meter.current = m
    return () => { from.disconnect(m); meter.current = null }
  }, [source])
  return useCallback(() => {
    if (!meter.current) return 0
    meter.current.getFloatTimeDomainData(data.current)
    let sum = 0
    for (const v of data.current) sum += v * v
    // A voice sits around 0.02 to 0.2. The root opens the quiet part.
    return Math.min(1, Math.sqrt(Math.sqrt(sum / data.current.length) * 3.2))
  }, [])
}
