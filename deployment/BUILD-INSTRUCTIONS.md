# Build Instructions

## Prerequisites
- Node.js version 18 or higher
- npm (comes with Node.js)

## Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the application:**
   ```bash
   npm run build
   ```

3. **Start the production server:**
   ```bash
   npm start
   ```

## Development Mode

To run in development mode with hot reloading:
```bash
npm run dev
```

## Environment Variables

The application uses the following environment variables (optional):
- `OPENAI_API_KEY` - For AI assistant functionality
- `PORT` - Port to run the server on (default: 3000)

## Directory Structure

```
deployment/
├── components/          # React components
├── lib/                 # Utility functions and data
├── pages/               # Next.js pages
├── public/              # Static assets
├── styles/              # CSS styles
├── package.json         # Dependencies and scripts
├── next.config.mjs      # Next.js configuration
└── ...                  # Other configuration files
```

## Troubleshooting

1. **Missing dependencies:** Run `npm install` again
2. **Port conflicts:** Set PORT environment variable to a different port
3. **Build errors:** Check Node.js version compatibility

## Deployment

For production deployment, after building:
1. Ensure all dependencies are installed
2. Run `npm start` to start the production server
3. The application will be available at http://localhost:3000 (or your specified PORT)