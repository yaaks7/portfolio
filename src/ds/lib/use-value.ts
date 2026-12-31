'use client'
import { useState } from 'react'

/** A field works both ways: `value` when the app holds the value, `defaultValue` when the form does. */
export function useValue<T>(value: T | undefined, start: T, onChange?: (v: T) => void) {
  const [own, setOwn] = useState(start)
  return [value === undefined ? own : value, (v: T) => { setOwn(() => v); onChange?.(v) }] as const
}
