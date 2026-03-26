# Power BI Assistant — vibe-coding-powerbi-app

A **natural language interface** for Power BI, built for non-technical users.  
Ask questions about your data in plain English and get instant answers — no SQL or DAX required.

The application is connected to the [Power BI MCP server](https://learn.microsoft.com/power-bi/) via the [Model Context Protocol (MCP)](https://modelcontextprotocol.io/), allowing an AI assistant to query your Power BI datasets on your behalf.

---

## ✨ Features

- 💬 **Chat-style UI** — simple, familiar interface for any skill level
- 📊 **Power BI integration** via MCP server
- ⚡ **Vite + React + TypeScript** — fast, modern web stack
- 🎨 Responsive design that works on desktop and tablet

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript |
| Build tool | Vite 6 |
| AI / data layer | Power BI MCP Server (`@microsoft/powerbi-mcp-server`) |
| Protocol | Model Context Protocol (MCP) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- An **Azure AD application** registered with Power BI permissions
  ([how to register →](https://learn.microsoft.com/power-bi/developer/embedded/register-app))

### 1 — Clone & install

```bash
git clone https://github.com/ljeanner/vibe-coding-powerbi-app.git
cd vibe-coding-powerbi-app
npm install
```

### 2 — Configure credentials

```bash
cp .env.example .env
```

Edit `.env` and fill in your Azure AD values:

```dotenv
POWERBI_CLIENT_ID=your-azure-app-client-id
POWERBI_CLIENT_SECRET=your-azure-app-client-secret
POWERBI_TENANT_ID=your-azure-tenant-id
```

### 3 — Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔌 MCP Server Configuration

The Power BI MCP server is declared in **`.mcp.json`** at the project root.  
AI coding assistants (e.g. GitHub Copilot, Cursor) that support MCP will automatically pick up this file and use it to answer Power BI–related questions.

```json
{
  "mcpServers": {
    "powerbi": {
      "command": "npx",
      "args": ["-y", "@microsoft/powerbi-mcp-server@latest"],
      "env": {
        "POWERBI_CLIENT_ID": "${POWERBI_CLIENT_ID}",
        "POWERBI_CLIENT_SECRET": "${POWERBI_CLIENT_SECRET}",
        "POWERBI_TENANT_ID": "${POWERBI_TENANT_ID}"
      }
    }
  }
}
```

---

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the local development server |
| `npm run build` | Build for production (output → `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint the source code with ESLint |

---

## 📁 Project Structure

```
vibe-coding-powerbi-app/
├── public/               # Static assets
├── src/
│   ├── components/
│   │   ├── Chat.tsx      # Main chat interface
│   │   └── Chat.css
│   ├── App.tsx           # Root application component
│   ├── App.css
│   ├── main.tsx          # React entry point
│   └── index.css         # Global styles
├── .env.example          # Environment variable template
├── .mcp.json             # MCP server configuration (Power BI)
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🤝 Contributing

This project is designed to be extended via **vibe coding** — describe what you want to build in natural language to your AI assistant, and let it write the code for you.

Ideas for next steps:
- Connect `Chat.tsx` to a real MCP client / API route
- Add authentication (MSAL) for end users
- Display query results as charts or tables
- Add a history sidebar

---

## 📄 License

MIT
