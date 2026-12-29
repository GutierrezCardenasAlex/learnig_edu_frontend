export const getStoredValue = (key, fallback = null) => {
  const value = localStorage.getItem(key)

  if (value === null) {
    return fallback
  }

  try {
    return JSON.parse(value)
  } catch {
    return value
  }
}
