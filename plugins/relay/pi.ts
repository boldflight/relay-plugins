import { readFileSync } from "node:fs";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function relay(pi: ExtensionAPI) {
  const file = new URL("./.mcp.json", import.meta.url);
  const { mcpServers } = JSON.parse(readFileSync(file, "utf8"));
  pi.registerMcpServer("relay", { url: mcpServers.relay.url });
}
