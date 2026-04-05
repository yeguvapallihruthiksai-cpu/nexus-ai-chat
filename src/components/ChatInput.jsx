import React, { useRef } from 'react'
import styles from './ChatInput.module.css'

export default function ChatInput({ value, onChange, onSubmit, disabled }) {
  const textareaRef = useRef(null)

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSubmit()
    }
  }

  const handleInput = (e) => {
    // Auto-resize textarea
    e.target.style.height = 'auto'
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
  }

  const canSend = !disabled && value.trim().length > 0

  return (
    <div className={styles.container}>
      <div className={styles.inputRow}>
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          placeholder="Type your message..."
          rows={1}
          disabled={disabled}
        />
        <button
          className={`${styles.sendBtn} ${canSend ? styles.active : ''}`}
          onClick={onSubmit}
          disabled={!canSend}
          aria-label="Send message"
        >
          Submit ➤
        </button>
      </div>
      <div className={styles.hint}>
        Enter to send · Shift+Enter for new line
      </div>
    </div>
  )
}
