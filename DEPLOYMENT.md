# Deployment Guide for NewsGuard AI

## Option 1: Frontend-Only (Recommended for Beginners)

### Deploy to Netlify

1. Push your project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. Visit https://netlify.com and log in with GitHub

3. Click "Add new site" → "Import an existing project"

4. Select your repository and branch

5. Build settings:
   - Build command: (leave blank for static site)
   - Publish directory: `fake-news-detector`

6. Deploy!

### Deploy to Vercel

1. Visit https://vercel.com and log in with GitHub

2. Click "New Project"

3. Import your repository

4. Set root directory to `fake-news-detector`

5. Deploy!

## Option 2: Full Stack (Frontend + Backend)

### Deploy Frontend + Backend to Railway.app

#### Step 1: Frontend Setup

1. Create a `public` folder at root
2. Copy all frontend files to `public/`
3. Create `server.js`:
   ```javascript
   const express = require('express');
   const path = require('path');
   const app = express();

   app.use(express.static(path.join(__dirname, 'public')));
   app.get('*', (req, res) => {
     res.sendFile(path.join(__dirname, 'public', 'index.html'));
   });

   app.listen(3000, () => console.log('Server running on port 3000'));
   ```

4. Create `package.json`:
   ```json
   {
     "name": "newsguard-ai",
     "version": "1.0.0",
     "main": "server.js",
     "scripts": {
       "start": "node server.js"
     },
     "dependencies": {
       "express": "^4.18.2"
     }
   }
   ```

#### Step 2: Deploy to Railway

1. Visit https://railway.app

2. Click "New Project" → "Deploy from GitHub"

3. Select your repository

4. Railway auto-detects Node.js setup

5. Set environment variables:
   - `PORT=3000`

6. Deploy!

### Deploy Backend to Render.com

1. Visit https://render.com

2. Click "New+" → "Web Service"

3. Connect your GitHub repository

4. Configure:
   - Name: `newsguard-backend`
   - Runtime: `Python 3.11`
   - Build Command: `pip install -r backend/requirements.txt`
   - Start Command: `cd backend && python app.py`
   - Environment: Add `PORT=5000`

5. Add environment variables:
   ```
   NEWSAPI_KEY=your_key_here
   ```

6. Deploy!

### Connect Frontend to Backend

In `script.js`, add before `fetchNewsFromAPI`:

```javascript
const backendUrl = 'https://your-backend-url.onrender.com';

async function fetchNewsFromAPI(query) {
  const newsApiKey = 'YOUR_NEWSAPI_KEY';
  // ... existing code ...
}

async function verifyWithBackend(data) {
  const response = await fetch(`${backendUrl}/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return await response.json();
}
```

## Option 3: Serverless (AWS Lambda / Google Cloud Functions)

### AWS Lambda

1. Package backend:
   ```bash
   zip -r lambda.zip backend/app.py backend/requirements.txt
   ```

2. Upload to AWS Lambda
3. Set runtime to Python 3.11
4. Handler: `app.app`
5. Add API Gateway for HTTP access

### Google Cloud Functions

1. Upload `backend/app.py`
2. Set runtime to Python 3.11
3. Entry point: `app`
4. Deploy via gcloud CLI

## Environment Variables

Create `.env` file (don't commit):

```
NEWSAPI_KEY=your_key_here
FIREBASE_CONFIG=your_firebase_config
FLASK_ENV=production
```

## Database Setup (Optional)

### Firebase Firestore

1. Create Firebase project
2. Enable Firestore
3. Update Firebase config in `firebase.js`
4. Collections to create:
   - `searchHistory` — Store user searches
   - `users` — Store user profiles
   - `reports` — Store generated reports

### MongoDB Atlas

1. Create account at mongodb.com
2. Create cluster
3. Get connection string
4. Update Flask `app.py`:
   ```python
   from pymongo import MongoClient
   client = MongoClient('YOUR_MONGODB_URL')
   db = client['newsguard']
   ```

## Custom Domain

### Netlify
1. Settings → Domain Management
2. Add custom domain
3. Update DNS records

### Render
1. Dashboard → Environment
2. Add custom domain
3. Update DNS records

## SSL/TLS Certificates

- Netlify: Automatic
- Render: Automatic
- Railway: Automatic
- Vercel: Automatic

All major platforms provide free HTTPS.

## Monitoring & Analytics

### Google Analytics
```html
<!-- Add to your HTML -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Sentry (Error Tracking)
```javascript
import * as Sentry from "@sentry/browser";
Sentry.init({ dsn: "YOUR_SENTRY_DSN" });
```

## Performance Tips

1. **Enable Gzip Compression** in web server
2. **Minify CSS/JS** using tools like UglifyJS
3. **Use CDN** for static assets
4. **Enable Caching** headers
5. **Optimize Images** before upload
6. **Lazy Load** images and videos

## Security Checklist

- ✅ Hide API keys in environment variables
- ✅ Enable CORS only for trusted domains
- ✅ Use HTTPS everywhere
- ✅ Implement rate limiting
- ✅ Validate all user inputs
- ✅ Use secure headers (CSP, X-Frame-Options)
- ✅ Keep dependencies updated
- ✅ Enable auth for sensitive endpoints

## Troubleshooting Deployment

**Frontend not loading:**
- Check build directory is correct
- Verify all file paths use relative URLs

**Backend not connecting:**
- Check CORS is enabled
- Verify backend URL in frontend code
- Check network in browser DevTools

**API key not working:**
- Verify key is active in provider dashboard
- Check for typos
- Ensure you haven't exceeded rate limits

**Database connection failed:**
- Check connection string
- Verify IP whitelist (for MongoDB Atlas)
- Check credentials

## Scaling Tips

1. **Add caching** with Redis
2. **Use message queues** for heavy processing
3. **Implement pagination** for large result sets
4. **Use CDN** for static content
5. **Add load balancing** for high traffic

## Monitoring

- **Uptime**: Pingdom, UptimeRobot
- **Performance**: New Relic, Datadog
- **Errors**: Sentry, Rollbar
- **Analytics**: Google Analytics, Mixpanel

This completes the deployment setup!
