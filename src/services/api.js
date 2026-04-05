// ─────────────────────────────────────────────
// AI API Service  
// Uses OpenRouter free API (browser-compatible)
// ─────────────────────────────────────────────

/**
 * Sends a conversation to OpenRouter's free API
 *
 * @param {Array<{role: string, content: string}>} messages - Conversation history
 * @returns {Promise<string>} The AI response text
 * @throws {Error} If the API request fails
 */
export async function sendMessage(messages) {
  const apiKey = import.meta.env.VITE_API_KEY || ''

  // Format messages for the API
  const apiMessages = messages.map((m) => ({
    role: m.role === 'user' ? 'user' : 'assistant',
    content: m.content,
  }))

  // Add a system message for better responses
  const fullMessages = [
    { role: 'system', content: 'You are a helpful AI assistant. Keep responses concise and friendly.' },
    ...apiMessages,
  ]

  const headers = {
    'Content-Type': 'application/json',
    'HTTP-Referer': window.location.origin,
  }

  // Add API key if available
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`
  }

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model: 'openrouter/free',
      messages: fullMessages,
      max_tokens: 512,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)
    const errorMessage =
      errorData?.error?.message || `API request failed (${response.status})`
    throw new Error(errorMessage)
  }

  const data = await response.json()

  // OpenRouter uses the same format as OpenAI
  const text = data?.choices?.[0]?.message?.content?.trim()

  if (!text) {
    throw new Error('No response received from the AI.')
  }

  return text
}