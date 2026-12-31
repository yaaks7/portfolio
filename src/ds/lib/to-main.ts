/** Moves the focus to the content and leaves the address alone, for routers that use the hash. Also the place for the focus when the thing that had it goes away: nothing scrolls then. */
export function toMain(e?: { preventDefault: () => void }) {
  const main = document.getElementById('ds-main')
  if (!main) return
  e?.preventDefault(); main.focus({ preventScroll: true }); if (e) main.scrollIntoView()
}
