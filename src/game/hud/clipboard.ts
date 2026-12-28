/** Copy text to the clipboard with a legacy fallback (iOS Safari/file://). */
export function copyText(text: string, done: () => void) {
  try {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done, () => legacyCopy(text, done))
      return
    }
  } catch { /* fall through */ }
  legacyCopy(text, done)
}

function legacyCopy(text: string, done: () => void) {
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.cssText = 'position:fixed;left:-999px;top:0;opacity:0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    if (ok) done()
  } catch { /* nothing else to try */ }
}
