import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
    name: "hello-mcp",
    version: "1.0.0",
});

server.tool(
    "hello",
    {
        name: z.string().describe("Name to greet"),
    },
    async ({ name }) => {
        return {
            content: [
                {
                    type: "text",
                    text: `Hello ${name}, MCP is working!`,
                },
            ],
        };
    }
);

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

main();