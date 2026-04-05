import React from 'react'
import styles from './TypingIndicator.module.css'

export default function TypingIndicator() {
  return (
    <div className={styles.row}>
      <div className={styles.avatar}>✦</div>
      <div className={styles.bubble}>
      <div className={styles.loadingLabel}>AI is thinking...</div>
        <div className={styles.dots}>
          <span className={styles.dot} style={{ animationDelay: '0s' }} />
          <span className={styles.dot} style={{ animationDelay: '0.15s' }} />
          <span className={styles.dot} style={{ animationDelay: '0.3s' }} />
        </div>
      </div>
    </div>
  )
}
