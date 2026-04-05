import React from 'react'
import styles from './EmptyState.module.css'

const SUGGESTIONS = [
  'Explain React hooks',
  'Write a short poem',
  'Help me debug code',
]

export default function EmptyState({ onSuggestionClick }) {
  return (
    <div className={styles.container}>
      <div className={styles.icon}>✦</div>
      <h2 className={styles.title}>NexusAI Chat</h2>
      <p className={styles.subtitle}>
        Type a message below to start a conversation with AI.
        Your chat history is saved locally.
      </p>
      <div className={styles.suggestions}>
        {SUGGESTIONS.map((text) => (
          <button
            key={text}
            className={styles.chip}
            onClick={() => onSuggestionClick(text)}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  )
}
