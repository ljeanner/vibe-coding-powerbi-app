import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from 'react'
import './Chat.css'

/** Shape of a single chat message */
interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

/** Suggested starter questions shown to new users */
const SUGGESTED_QUESTIONS = [
  'What are my top 5 best-selling products this month?',
  'Show me the sales trend for the last 6 months.',
  'Which region has the highest revenue?',
  'What is the current inventory level for product X?',
]

let nextId = 1

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  /* Scroll to the latest message whenever messages change */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function addMessage(role: Message['role'], content: string) {
    setMessages((prev) => [
      ...prev,
      { id: nextId++, role, content, timestamp: new Date() },
    ])
  }

  async function sendMessage(question: string) {
    const trimmed = question.trim()
    if (!trimmed || isLoading) return

    setInput('')
    addMessage('user', trimmed)
    setIsLoading(true)

    try {
      /*
       * TODO: Replace this placeholder with a real call to your AI / MCP layer.
       *
       * The MCP server for Power BI is configured in `.mcp.json`.
       * Your AI agent (e.g. GitHub Copilot, Claude, GPT-4) will use that
       * server to answer natural-language questions about your Power BI data.
       *
       * Example integration points:
       *   - A serverless function / API route that proxies to the MCP server
       *   - Direct SDK usage (e.g. @modelcontextprotocol/sdk)
       */
      await new Promise((resolve) => setTimeout(resolve, 800))
      addMessage(
        'assistant',
        `🚧 **Not yet connected.**\n\nYour question was: *"${trimmed}"*\n\nOnce the Power BI MCP server is wired up, the assistant will answer here using your live data.`,
      )
    } catch (err) {
      console.error('MCP request failed:', err)
      addMessage(
        'assistant',
        '❌ Sorry, something went wrong. Please try again.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    void sendMessage(input)
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void sendMessage(input)
    }
  }

  return (
    <div className="chat">
      {/* ── Message list ── */}
      <div className="chat-messages" role="log" aria-live="polite" aria-label="Conversation">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <p className="chat-empty-heading">👋 Welcome!</p>
            <p className="chat-empty-body">
              Ask any question about your Power BI data in plain language.
              <br />
              Here are a few ideas to get you started:
            </p>
            <ul className="chat-suggestions">
              {SUGGESTED_QUESTIONS.map((q) => (
                <li key={q}>
                  <button
                    className="chat-suggestion-btn"
                    onClick={() => void sendMessage(q)}
                  >
                    {q}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`chat-message chat-message--${msg.role}`}
            >
              <span className="chat-message-avatar" aria-hidden="true">
                {msg.role === 'user' ? '🧑' : '🤖'}
              </span>
              <div className="chat-message-bubble">
                <p className="chat-message-text">{msg.content}</p>
                <time
                  className="chat-message-time"
                  dateTime={msg.timestamp.toISOString()}
                >
                  {msg.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </time>
              </div>
            </div>
          ))
        )}

        {isLoading && (
          <div className="chat-message chat-message--assistant">
            <span className="chat-message-avatar" aria-hidden="true">🤖</span>
            <div className="chat-message-bubble chat-message-bubble--loading">
              <span className="chat-typing-dot" />
              <span className="chat-typing-dot" />
              <span className="chat-typing-dot" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Input form ── */}
      <form className="chat-form" onSubmit={handleSubmit} aria-label="Send a message">
        <textarea
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about your data…"
          rows={1}
          aria-label="Your question"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="chat-send-btn"
          disabled={!input.trim() || isLoading}
          aria-label="Send"
        >
          ➤
        </button>
      </form>
      <p className="chat-hint">Press Enter to send · Shift+Enter for a new line</p>
    </div>
  )
}
