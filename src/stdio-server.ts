#!/usr/bin/env node
import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

// Create the MCP server
const server = new McpServer({
  name: 'my-mcp-server',
  version: '1.0.0',
});

// Register a calculator tool
server.registerTool(
  'calculate',
  {
    title: 'Calculator',
    description: 'Perform basic arithmetic operations',
    inputSchema: {
      operation: z.enum(['add', 'subtract', 'multiply', 'divide']),
      a: z.number().describe('First number'),
      b: z.number().describe('Second number'),
    },
    outputSchema: {
      result: z.number(),
      operation: z.string(),
    },
  },
  async ({ operation, a, b }) => {
    let result: number;
    
    switch (operation) {
      case 'add':
        result = a + b;
        break;
      case 'subtract':
        result = a - b;
        break;
      case 'multiply':
        result = a * b;
        break;
      case 'divide':
        if (b === 0) {
          throw new Error('Cannot divide by zero');
        }
        result = a / b;
        break;
    }

    const output = { result, operation };
    return {
      content: [{ type: 'text', text: JSON.stringify(output) }],
      structuredContent: output,
    };
  }
);

// Register a greeting resource
server.registerResource(
  'greeting',
  new ResourceTemplate('greeting://{name}', { list: undefined }),
  {
    title: 'Personalized Greeting',
    description: 'Get a personalized greeting message',
  },
  async (uri, { name }) => ({
    contents: [
      {
        uri: uri.href,
        text: `Hello, ${name}! Welcome to my MCP server.`,
      },
    ],
  })
);

// Register a prompt
server.registerPrompt(
  'help',
  {
    title: 'Help Prompt',
    description: 'Get help using the MCP server',
    argsSchema: {
      topic: z.string().optional(),
    },
  },
  ({ topic }) => ({
    messages: [
      {
        role: 'user',
        content: {
          type: 'text',
          text: topic
            ? `Please provide help about: ${topic}`
            : 'Please provide general help about using this MCP server',
        },
      },
    ],
  })
);

// Use stdio transport for Claude Desktop
const transport = new StdioServerTransport();
await server.connect(transport);

// Log to stderr (not stdout, which is used for MCP protocol)
console.error('MCP Server running on stdio');
