import React from 'react'
import styles from './ErrorBanner.module.css'

export default function ErrorBanner({ error, onDismiss }) {
  if (!error) return null

  return (
    <div className={styles.banner}>
      <span className={styles.message}>⚠ {error}</span>
      <button className={styles.dismiss} onClick={onDismiss}>
        ×
      </button>
    </div>
  )
}
