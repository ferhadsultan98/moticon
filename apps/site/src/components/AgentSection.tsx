import { CodeBlock } from "@/components/CodeBlock";

const CONNECT = "claude mcp add moticon -- npx -y @moticon/mcp";

/** The MCP server, for people who let a coding agent pick and add icons. */
export function AgentSection() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-[1fr_minmax(0,1.1fr)] md:items-center">
        <div className="max-w-xl">
          <p className="eyebrow">For AI coding agents</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Let your agent find the icon.</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            moticon ships an{" "}
            <a
              href="https://modelcontextprotocol.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4"
            >
              MCP
            </a>{" "}
            server. Connect it once and Claude Code, Cursor or any MCP client can search the catalog by meaning and add the
            right icon to your project.
          </p>
        </div>
        <CodeBlock code={CONNECT} lang="bash" />
      </div>
    </section>
  );
}
