import React from 'react'
import styles from './MessageBubble.module.css'

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`${styles.row} ${isUser ? styles.userRow : styles.aiRow}`}>
      {!isUser && <div className={styles.aiAvatar}>✦</div>}

      <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.aiBubble}`}>
        <div className={styles.content}>{message.content}</div>
        <div className={styles.time}>{message.time}</div>
      </div>

      {isUser && <div className={styles.userAvatar}>U</div>}
    </div>
  )
}
