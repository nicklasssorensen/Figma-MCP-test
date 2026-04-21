# Figma MCP Prototypes

Build app prototypes with AI agents (Cursor, VS Code Copilot, Claude Code) connected to your Design System through the [Figma MCP server](https://github.com/figma/mcp-server-guide).

## What this project does

This is a **Next.js + React + Tailwind CSS** starter that gives AI coding agents a ready-to-run prototype environment. The Figma MCP server lets the agent read your Figma Design System (components, variables, styles, layouts) and generate matching code automatically.

**Core workflow:**
1. Open a Figma frame or component you want to implement.
2. Copy its URL from Figma (`Share → Copy link`).
3. Paste the URL into your AI agent chat and ask it to implement the design.
4. The agent uses the Figma MCP to extract design context and writes React + Tailwind code into this project.
5. Run `npm run dev` to preview the result.

---

## Prerequisites

- **Node.js 18+** and **npm**
- A **Figma account** (Starter plan works; Dev or Full seat on a paid plan removes rate limits)
- One of the supported AI coding tools:
  - [Cursor](https://cursor.sh)
  - [VS Code](https://code.visualstudio.com) with GitHub Copilot or another MCP-capable extension
  - [Claude Code](https://claude.ai/code)

---

## Setup

### 1. Clone and install dependencies

```bash
git clone https://github.com/nicklasssorensen/Figma-MCP-test.git
cd Figma-MCP-test
npm install
```

### 2. Connect the Figma MCP server in your editor

The MCP configuration files are already included in this repo — just authenticate once in your editor.

#### Cursor

The `.cursor/mcp.json` file is already configured. On first use Cursor will prompt you to sign in to Figma via OAuth.

Alternatively, install the official Figma plugin for Cursor (includes MCP + agent skills):
```
/add-plugin figma
```

#### VS Code

The `.vscode/mcp.json` file is already configured. To activate:
1. Open the Command Palette (`⌘⇧P` / `Ctrl⇧P`) and run **MCP: List Servers**.
2. Select `figma` and authenticate with Figma.

Or add it manually via **MCP: Add Server → HTTP → `https://mcp.figma.com/mcp`**.

#### Claude Code

Run this once in your terminal:
```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

Or install the official Figma plugin (includes MCP + agent skills):
```bash
claude plugin install figma@claude-plugins-official
```

#### Other editors

Any editor that supports **Streamable HTTP** can connect using:
```json
{
  "mcpServers": {
    "figma": {
      "url": "https://mcp.figma.com/mcp"
    }
  }
}
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the project.

---

## Using the Figma MCP with your agent

### Implement a design from Figma

1. In Figma, select the frame or component you want to implement.
2. Copy the link: `Share → Copy link`.
3. In your agent chat, paste the link and describe what you want:

```
Implement this Figma design as a React component: https://www.figma.com/design/...
```

The agent will use `get_design_context` to extract the design and generate code.

### Extract design tokens / variables

```
Get all color and spacing variables from this Figma frame: https://www.figma.com/design/...
```

The agent will call `get_variable_defs` and return your design tokens.

### Generate design system rules

Ask your agent to create a rules file that teaches it about your design system:

```
Use the Figma MCP create_design_system_rules tool on my Figma file and save the output as .cursor/rules/design-system.mdc
```

This improves code quality on all future generations.

### Connect existing components (Code Connect)

If you already have a component library, link it to Figma using Code Connect:

```
Suggest Code Connect mappings between my Figma components and the components in src/components/
```

---

## Project structure

```
├── src/
│   └── app/
│       ├── layout.tsx        # Root layout — update fonts/metadata here
│       ├── page.tsx          # Home page — replace with your prototype
│       └── globals.css       # Global styles (Tailwind base)
├── public/                   # Static assets
├── .cursor/
│   └── mcp.json              # Figma MCP config for Cursor
├── .vscode/
│   └── mcp.json              # Figma MCP config for VS Code
├── .env.example              # Environment variable reference
├── next.config.ts
├── tailwind.config (auto)    # Tailwind v4 — configured via PostCSS
└── tsconfig.json
```

---

## Available scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the dev server at [http://localhost:3000](http://localhost:3000) |
| `npm run build` | Build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Lint with ESLint |

---

## Learn more

- [Figma MCP server guide](https://github.com/figma/mcp-server-guide)
- [Figma MCP developer docs](https://developers.figma.com/docs/figma-mcp-server/)
- [Figma Code Connect](https://help.figma.com/hc/en-us/articles/23920389749655-Code-Connect)
- [Next.js documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
