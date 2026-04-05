import React, { useState, useRef, useEffect } from 'react'
import Header from './components/Header'
import MessageBubble from './components/MessageBubble'
import TypingIndicator from './components/TypingIndicator'
import EmptyState from './components/EmptyState'
import ErrorBanner from './components/ErrorBanner'
import ChatInput from './components/ChatInput'
import ChatHistory from './components/ChatHistory'
import { sendMessage } from './services/api'
import {
  loadHistory,
  saveHistory,
  clearHistory,
  getAllSessions,
  startNewSession,
  switchToSession,
  deleteSession,
} from './services/storage'
import './App.css'

export default function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showHistory, setShowHistory] = useState(false)
  const [sessions, setSessions] = useState([])
  const chatEndRef = useRef(null)

  useEffect(() => {
    const saved = loadHistory()
    if (saved.length > 0) {
      setMessages(saved)
    }
    setSessions(getAllSessions())
  }, [])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const getTimestamp = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  const handleSubmit = async (text) => {
    const prompt = (text || input).trim()
    if (!prompt || loading) return

    setError(null)

    const userMsg = { role: 'user', content: prompt, time: getTimestamp() }
    const updatedMessages = [...messages, userMsg]
    setMessages(updatedMessages)
    saveHistory(updatedMessages)
    setSessions(getAllSessions())
    setInput('')
    setLoading(true)

    try {
      const aiResponse = await sendMessage(updatedMessages)
      const aiMsg = { role: 'assistant', content: aiResponse, time: getTimestamp() }
      const withResponse = [...updatedMessages, aiMsg]
      setMessages(withResponse)
      saveHistory(withResponse)
      setSessions(getAllSessions())
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setMessages([])
    setError(null)
    clearHistory()
    setSessions(getAllSessions())
  }

  const handleNewChat = () => {
    startNewSession()
    setMessages([])
    setError(null)
    setSessions(getAllSessions())
  }

  const handleSelectSession = (sessionId) => {
    const sessionMessages = switchToSession(sessionId)
    setMessages(sessionMessages)
    setError(null)
    setShowHistory(false)
  }

  const handleDeleteSession = (sessionId) => {
    deleteSession(sessionId)
    setSessions(getAllSessions())
  }

  return (
    <div className="app">
      <Header
        loading={loading}
        messageCount={messages.length}
        onClear={handleClear}
        onShowHistory={() => setShowHistory(true)}
        onNewChat={handleNewChat}
      />

      <div className="chat-area">
        {messages.length === 0 && !loading ? (
          <EmptyState onSuggestionClick={(text) => handleSubmit(text)} />
        ) : (
          <>
            <div className="chat-history-label">💬 Chat History (saved locally)</div>
            {messages.map((msg, i) => (
              <MessageBubble key={i} message={msg} />
            ))}
            {loading && <TypingIndicator />}
          </>
        )}
        <div ref={chatEndRef} />
      </div>

      <ErrorBanner error={error} onDismiss={() => setError(null)} />

      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={() => handleSubmit()}
        disabled={loading}
      />

      {showHistory && (
        <ChatHistory
          sessions={sessions}
          activeSessionId={null}
          onSelectSession={handleSelectSession}
          onDeleteSession={handleDeleteSession}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  )
}