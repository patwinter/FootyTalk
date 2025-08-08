import express from 'express';
import cors from 'cors';
import path from 'path';

const app = express();
const PORT = parseInt(process.env.PORT || '5000');

// Basic middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Simple test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'AFL Wisdom Generator API is working!' });
});

if (process.env.NODE_ENV === 'production') {
  // Serve static files in production
  const publicPath = path.join(process.cwd(), 'dist/public');
  console.log('Serving static files from:', publicPath);
  
  app.use(express.static(publicPath));
  
  // Handle client-side routing - serve index.html for all other routes
  app.get('*', (req, res) => {
    const indexPath = path.join(publicPath, 'index.html');
    console.log('Serving index.html from:', indexPath);
    res.sendFile(indexPath);
  });
} else {
  // Development mode - just serve a simple HTML page with links
  app.get('/', (req, res) => {
    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>AFL Wisdom Generator - Development</title>
          <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
            .status { background: #e8f5e8; padding: 15px; border-radius: 5px; margin: 20px 0; }
            .error { background: #ffe8e8; padding: 15px; border-radius: 5px; margin: 20px 0; }
            .button { 
              background: #4CAF50; 
              color: white; 
              padding: 10px 20px; 
              text-decoration: none; 
              border-radius: 5px; 
              display: inline-block; 
              margin: 5px; 
            }
          </style>
        </head>
        <body>
          <h1>AFL Wisdom Generator</h1>
          <div class="status">
            <h3>Backend Status: ✅ Running</h3>
            <p>Express server is working correctly on port ${PORT}</p>
          </div>
          
          <h3>Available Endpoints:</h3>
          <ul>
            <li><a href="/api/health" class="button">Health Check</a></li>
            <li><a href="/api/test" class="button">API Test</a></li>
          </ul>

          <div class="error">
            <h3>Frontend Development Setup</h3>
            <p>The React frontend needs to be started separately in development mode.</p>
            <p>Run the following commands in a separate terminal:</p>
            <pre>cd client && npm run dev</pre>
            <p>Or build the production version:</p>
            <pre>npm run build && npm start</pre>
          </div>
        </body>
      </html>
    `);
  });
  
  // Fallback for other routes in development  
  app.use((req, res) => {
    res.redirect('/');
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 AFL Wisdom Generator server running on http://0.0.0.0:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  if (process.env.NODE_ENV === 'production') {
    console.log('📁 Serving static files from dist/public');
  } else {
    console.log('🔧 Development mode - backend only');
  }
});