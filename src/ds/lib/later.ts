import { lazy, type ComponentType } from 'react'

/** A part that is downloaded when it is needed. Without a connection, `without` takes its place, or nothing: the page stays. */
export function later<P extends object>(load: () => Promise<ComponentType<P>>, without: ComponentType<P> = () => null) {
  return lazy(() => load().then((c) => ({ default: c }), () => ({ default: without })))
}
