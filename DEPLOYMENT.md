# Deployment Guide for Smithery

This guide walks you through deploying your MCP server to Smithery.

## Prerequisites

1. ✅ A GitHub account
2. ✅ Your MCP server code in a GitHub repository
3. ✅ A Smithery account (create one at https://smithery.ai)

## Step 1: Prepare Your Repository

Make sure your repository has these files:
- ✅ `package.json` - Dependencies and scripts
- ✅ `smithery.json` - Smithery configuration
- ✅ `src/index.ts` - Your server implementation
- ✅ `tsconfig.json` - TypeScript configuration
- ✅ `README.md` - Documentation

## Step 2: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial MCP server setup"

# Add your GitHub remote (replace with your repository URL)
git remote add origin https://github.com/yourusername/my-mcp-server.git

# Push to GitHub
git push -u origin main
```

## Step 3: Deploy to Smithery

### Option A: Using Smithery Web Interface

1. Go to https://smithery.ai
2. Sign in or create an account
3. Click "New Server" or "Deploy Server"
4. Select "Connect GitHub Repository"
5. Authorize Smithery to access your repositories
6. Select your MCP server repository
7. Smithery will automatically:
   - Detect your `smithery.json`
   - Install dependencies
   - Build your TypeScript code
   - Deploy the server
8. You'll receive a deployment URL (e.g., `https://your-server.smithery.ai/mcp`)

### Option B: Using Smithery CLI (if available)

```bash
# Install Smithery CLI
npm install -g smithery-cli

# Login to Smithery
smithery login

# Deploy your server
smithery deploy

# Follow the prompts to complete deployment
```

## Step 4: Test Your Deployment

Once deployed, test your server:

### Using MCP Inspector
```bash
npx @modelcontextprotocol/inspector https://your-server.smithery.ai/mcp
```

### Using VS Code
```bash
code --add-mcp '{"name":"my-smithery-server","type":"http","url":"https://your-server.smithery.ai/mcp"}'
```

### Using Claude Desktop
Add to your `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "my-smithery-server": {
      "url": "https://your-server.smithery.ai/mcp",
      "type": "http"
    }
  }
}
```

## Step 5: Configure Environment Variables (if needed)

If your server requires environment variables:

1. Go to your Smithery dashboard
2. Navigate to your server settings
3. Add environment variables under "Configuration"
4. Redeploy if necessary

## Troubleshooting

### Build Fails
- Check that `package.json` scripts are correct
- Ensure all dependencies are listed
- Verify TypeScript compiles locally: `npm run build`

### Server Won't Start
- Check the Smithery logs for error messages
- Verify the PORT environment variable is correctly used
- Test locally first: `npm start`

### Connection Issues
- Verify the URL is correct (includes `/mcp` endpoint)
- Check that your server is listening on the correct port
- Ensure health check endpoint works: `https://your-server.smithery.ai/health`

## Updating Your Server

To update your deployed server:

1. Make changes to your code
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update server"
   git push
   ```
3. Smithery will automatically detect changes and redeploy
4. Or manually trigger deployment from the Smithery dashboard

## Monitoring

- View logs in the Smithery dashboard
- Monitor server health via the `/health` endpoint
- Check usage statistics in Smithery analytics

## Support

- Smithery Documentation: https://smithery.ai/docs
- Smithery Support: https://smithery.ai/support
- MCP Documentation: https://modelcontextprotocol.io/

## Next Steps

- Add authentication if handling sensitive data
- Implement rate limiting for production use
- Add more tools, resources, and prompts
- Monitor usage and performance
- Share your server with the community!
