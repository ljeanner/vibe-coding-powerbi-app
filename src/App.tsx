import Chat from './components/Chat'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-content">
          <span className="app-logo" aria-hidden="true">📊</span>
          <div>
            <h1 className="app-title">Power BI Assistant</h1>
            <p className="app-subtitle">Ask questions about your data in plain language</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <Chat />
      </main>
    </div>
  )
}

export default App
