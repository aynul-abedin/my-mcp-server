import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import express from 'express';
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

// Set up Express server
const app = express();
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', server: 'my-mcp-server' });
});

// MCP endpoint
app.post('/mcp', async (req, res) => {
  // Create a new transport for each request
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });

  res.on('close', () => {
    transport.close();
  });

  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

// Start the server
const port = parseInt(process.env.PORT || '3000');
app.listen(port, () => {
  console.log(`✅ MCP Server running on http://localhost:${port}`);
  console.log(`📡 MCP endpoint: http://localhost:${port}/mcp`);
  console.log(`🏥 Health check: http://localhost:${port}/health`);
  console.log(`\nAvailable tools: calculate`);
  console.log(`Available resources: greeting://{name}`);
  console.log(`Available prompts: help`);
}).on('error', (error) => {
  console.error('❌ Server error:', error);
  process.exit(1);
});
