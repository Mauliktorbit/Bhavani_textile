import { useState } from 'react'
import styles from './LazyImage.module.scss'

export default function LazyImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  zoom = false,
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`${styles.wrap} ${wrapperClassName} ${zoom ? styles.zoom : ''}`}>
      {!loaded && <div className={styles.skeleton} aria-hidden />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`${styles.img} ${loaded ? styles.loaded : ''} ${className}`}
        onLoad={() => setLoaded(true)}
      />
    </div>
  )
}
