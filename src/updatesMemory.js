// Remembers in the visitor's browser when the email updates pop-up may appear next.
// It holds only a date or "never". It does not identify anyone and is never sent anywhere.
const key = 'better-bohol-updates'
const pause = 30 * 24 * 60 * 60 * 1000 // 30 days

// Browsers can block storage. sessionStorage, which lasts until the tab closes, is the second choice.
function firstWorking(action) {
  for (const name of ['localStorage', 'sessionStorage']) {
    try {
      return action(window[name])
    } catch {
      // Try the next one.
    }
  }
  return null
}

export function mayShow() {
  return firstWorking(storage => {
    const saved = storage.getItem(key)
    return saved !== 'never' && !(Number(saved) > Date.now())
  }) ?? false
}

const save = value => firstWorking(storage => {
  storage.setItem(key, value)
  return true
}) ?? false

// Both answer false when nothing could be saved.
export const pauseUpdates = () => save(String(Date.now() + pause))
export const stopUpdates = () => save('never')
