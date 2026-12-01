import { useState } from 'react'

// Shows a photo; if the file is missing or fails to load, shows the fallback
// (another image path, or any element such as an illustration).
export default function Photo({ src, fallback, alt, ...rest }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    if (typeof fallback === 'string') return <img src={fallback} alt={alt} {...rest} />
    return fallback ?? null
  }
  return <img src={src} alt={alt} onError={() => setFailed(true)} {...rest} />
}
