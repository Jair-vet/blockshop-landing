import { useEffect, useRef } from 'react'
import { animateParallaxLayer } from '../../animations/gsapTimelines'
import styles from './ParallaxDivider.module.css'

interface ParallaxDividerProps {
  text?: string
}

const DEFAULT_TEXT = 'ASSEMBLY · BUILD · PLAY · CREATE · EXPLORE · DESIGN'

export function ParallaxDivider({ text = DEFAULT_TEXT }: ParallaxDividerProps) {
  const track1Ref = useRef<HTMLDivElement>(null)
  const track2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (track1Ref.current) animateParallaxLayer(track1Ref.current, -0.15)
    if (track2Ref.current) animateParallaxLayer(track2Ref.current, 0.1)
  }, [])

  return (
    <div className={styles.divider} aria-hidden="true">
      <div className={styles.track} ref={track1Ref}>
        <span className={styles.text}>{text}</span>
        <span className={styles.text}>{text}</span>
      </div>
      <div className={`${styles.track} ${styles.trackReverse}`} ref={track2Ref}>
        <span className={`${styles.text} ${styles.textOutline}`}>{text}</span>
        <span className={`${styles.text} ${styles.textOutline}`}>{text}</span>
      </div>
    </div>
  )
}
