const SESSIONS_KEY = 'nexus-ai-chat-sessions'
const ACTIVE_KEY = 'nexus-ai-chat-active-session'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

export function getAllSessions() {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveSessions(sessions) {
  try {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions))
  } catch (err) {
    console.warn('Failed to save sessions:', err)
  }
}

export function getActiveSessionId() {
  try {
    return localStorage.getItem(ACTIVE_KEY) || null
  } catch {
    return null
  }
}

export function setActiveSessionId(id) {
  try {
    localStorage.setItem(ACTIVE_KEY, id)
  } catch (err) {
    console.warn('Failed to set active session:', err)
  }
}

export function loadHistory() {
  const activeId = getActiveSessionId()
  if (!activeId) return []
  const sessions = getAllSessions()
  const session = sessions.find((s) => s.id === activeId)
  return session ? session.messages : []
}

export function saveHistory(messages) {
  let activeId = getActiveSessionId()
  const sessions = getAllSessions()

  if (!activeId) {
    activeId = generateId()
    setActiveSessionId(activeId)
  }

  const existingIndex = sessions.findIndex((s) => s.id === activeId)

  const firstUserMsg = messages.find((m) => m.role === 'user')
  const title = firstUserMsg
    ? firstUserMsg.content.slice(0, 40) + (firstUserMsg.content.length > 40 ? '...' : '')
    : 'New Chat'

  const sessionData = {
    id: activeId,
    title,
    messages,
    createdAt: existingIndex >= 0 ? sessions[existingIndex].createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  if (existingIndex >= 0) {
    sessions[existingIndex] = sessionData
  } else {
    sessions.unshift(sessionData)
  }

  saveSessions(sessions)
}

export function startNewSession() {
  const newId = generateId()
  setActiveSessionId(newId)
  return newId
}

export function switchToSession(sessionId) {
  setActiveSessionId(sessionId)
  const sessions = getAllSessions()
  const session = sessions.find((s) => s.id === sessionId)
  return session ? session.messages : []
}

export function deleteSession(sessionId) {
  const sessions = getAllSessions().filter((s) => s.id !== sessionId)
  saveSessions(sessions)
  if (getActiveSessionId() === sessionId) {
    setActiveSessionId('')
  }
}

export function clearHistory() {
  const activeId = getActiveSessionId()
  if (!activeId) return
  const sessions = getAllSessions().filter((s) => s.id !== activeId)
  saveSessions(sessions)
  setActiveSessionId('')
}