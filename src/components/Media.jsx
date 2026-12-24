import { useState } from 'react'
export function Media({ src, alt, label }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return <div className="placeholder">{label}</div>
  return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
}
