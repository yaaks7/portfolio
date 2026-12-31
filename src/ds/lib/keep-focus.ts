import { toMain } from './to-main'

/** `ref` of a block that can go away with the button people just pressed. The keyboard then goes to the content, not to the top of the page. A dialog keeps its own focus. */
export const keepFocus = (e: HTMLElement | null) => {
  if (!e) return
  return () => {
    if (!e.contains(document.activeElement) || e.closest('[role="dialog"]')) return
    toMain()
    setTimeout(() => { if (document.activeElement === document.body) toMain() }) // The page may come back with another shell around it.
  }
}
