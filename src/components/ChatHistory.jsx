import React from 'react'
import styles from './ChatHistory.module.css'

export default function ChatHistory({ sessions, activeSessionId, onSelectSession, onDeleteSession, onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.sidebar} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>📋 Chat History</h2>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {sessions.length === 0 ? (
          <div className={styles.empty}>
            <p>No saved chats yet.</p>
            <p className={styles.emptyHint}>Start a conversation and it will appear here.</p>
          </div>
        ) : (
          <div className={styles.list}>
            {sessions.map((session) => (
              <div
                key={session.id}
                className={`${styles.item} ${session.id === activeSessionId ? styles.active : ''}`}
                onClick={() => onSelectSession(session.id)}
              >
                <div className={styles.itemContent}>
                  <div className={styles.itemTitle}>{session.title}</div>
                  <div className={styles.itemMeta}>
                    {session.messages.length} messages · {new Date(session.updatedAt || session.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <button
                  className={styles.deleteBtn}
                  onClick={(e) => {
                    e.stopPropagation()
                    onDeleteSession(session.id)
                  }}
                  title="Delete chat"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}