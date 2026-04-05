import React from 'react'
import styles from './Header.module.css'

export default function Header({ loading, messageCount, onClear, onShowHistory, onNewChat }) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.historyBtn} onClick={onShowHistory} title="Chat History">
          📋 History
        </button>
        <div className={styles.logoSection}>
          <div className={styles.logo}>✦</div>
          <div>
            <div className={styles.title}>NexusAI</div>
            <div className={`${styles.status} ${loading ? styles.loading : styles.online}`}>
              <span className={`${styles.dot} ${loading ? styles.dotLoading : ''}`} />
              {loading ? 'thinking...' : 'online'}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <span className={styles.count}>{messageCount} msgs</span>
        <button className={styles.newChatBtn} onClick={onNewChat}>
          + New Chat
        </button>
        {messageCount > 0 && (
          <button className={styles.clearBtn} onClick={onClear}>
            Clear ↻
          </button>
        )}
      </div>
    </header>
  )
}