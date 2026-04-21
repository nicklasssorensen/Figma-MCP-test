export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center gap-10 py-24 px-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-white">
            Figma MCP Prototypes
          </h1>
          <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
            Build app prototypes with AI agents connected to your Design System
            through the{" "}
            <a
              href="https://github.com/figma/mcp-server-guide"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-black underline underline-offset-4 dark:text-white"
            >
              Figma MCP
            </a>
            .
          </p>
        </div>

        <div className="grid gap-4 w-full max-w-lg">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 text-left">
            <h2 className="font-semibold text-black dark:text-white mb-2">
              🎨 Design System Connected
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Your AI agent reads components, variables, and styles directly from
              Figma. Copy a frame URL and paste it into your agent chat to get
              started.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 text-left">
            <h2 className="font-semibold text-black dark:text-white mb-2">
              ⚡ React + Tailwind CSS
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Prototypes are built with Next.js, React and Tailwind CSS — the
              default output format of the Figma MCP{" "}
              <code className="font-mono text-xs bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
                get_design_context
              </code>{" "}
              tool.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 text-left">
            <h2 className="font-semibold text-black dark:text-white mb-2">
              🤖 AI-Powered Workflows
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Use Cursor, VS Code, or Claude Code with the Figma MCP configured.
              Ask your agent to implement any screen from your Figma file and
              watch it appear here.
            </p>
          </div>
        </div>

        <p className="text-sm text-zinc-400 dark:text-zinc-600">
          Edit <code className="font-mono text-xs">src/app/page.tsx</code> to
          start building your prototype, or ask your AI agent to do it for you.
        </p>
      </main>
    </div>
  );
}
