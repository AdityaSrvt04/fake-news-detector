# NewsGuard AI — Fake News Detection Website

A modern, responsive AI-powered fake news detection website built with HTML, CSS, JavaScript, optional Flask backend, and Firebase integration placeholders.

## Features

- Multilingual support: English, Hindi, French, Spanish, German, Arabic
- Current date/time display and search timestamp recording
- Fake news verification for text, article links, image upload, image URL, and video upload
- Real-time NewsAPI integration for article verification
- Search history storage with filtering and delete options
- Dashboard analytics with charts using Chart.js
- Downloadable PDF verification reports via jsPDF
- Dark/light mode toggle
- Authentication UI placeholders for email/password and Google Sign-In
- Responsive modern UI with animated interactive cards
- Flask backend with enhanced verification logic
- CORS enabled for frontend-backend communication

## Quick Start

### 1. Get NewsAPI Key (Free)

1. Visit https://newsapi.org/
2. Sign up and get your free API key
3. In `script.js` line ~2, replace:
   ```javascript
   const newsApiKey = 'YOUR_NEWSAPI_KEY';
   ```
   With your actual NewsAPI key

### 2. Run Flask Backend (Optional but Recommended)

```bash
cd fake-news-detector/backend
pip install Flask Flask-CORS requests
python app.py
```

Backend will run on `http://localhost:5000`

### 3. Open Frontend

- Open `index.html` in your browser or serve with a local static server
- Use the detector page to verify news from text, links, images, or videos

## Folder Structure

```
fake-news-detector/
├── about.html
├── contact.html
├── dashboard.html
├── detector.html
├── firebase.js
├── history.html
├── index.html
├── login.html
├── signup.html
├── style.css
├── script.js
├── README.md
├── assets/
│   ├── images/
│   └── videos/
├── backend/
│   ├── app.py
│   └── model.pkl
└── reports/
```

## Setup and Configuration

### Frontend

1. Open `fake-news-detector` in your editor.
2. Open any HTML file in your browser or serve with a local static server.

### NewsAPI Integration

1. Sign up at https://newsapi.org/ (free tier available)
2. Copy your API key
3. Update `script.js`:
   ```javascript
   const newsApiKey = 'YOUR_NEWSAPI_KEY'; // Replace with your key
   ```
4. Update `backend/app.py`:
   ```python
   NEWSAPI_KEY = 'YOUR_NEWSAPI_KEY' # Replace with your key
   ```

### Optional Firebase Integration

1. Create a Firebase project at https://console.firebase.google.com
2. Add a web app and copy the Firebase config
3. Replace the placeholder values in `firebase.js`:
   ```javascript
   const firebaseConfig = {
     apiKey: 'YOUR_API_KEY',
     authDomain: 'YOUR_AUTH_DOMAIN',
     projectId: 'YOUR_PROJECT_ID',
     storageBucket: 'YOUR_STORAGE_BUCKET',
     messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
     appId: 'YOUR_APP_ID',
   };
   ```
4. Add Firebase SDK scripts to your HTML pages:
   ```html
   <script src="https://www.gstatic.com/firebasejs/9.24.0/firebase-app.js"></script>
   <script src="https://www.gstatic.com/firebasejs/9.24.0/firebase-auth.js"></script>
   <script src="https://www.gstatic.com/firebasejs/9.24.0/firebase-firestore.js"></script>
   <script src="firebase.js"></script>
   ```

### Flask Backend Setup

1. Install dependencies:
   ```bash
   pip install Flask Flask-CORS requests
   ```

2. Update `backend/app.py` with your NewsAPI key:
   ```python
   NEWSAPI_KEY = 'YOUR_NEWSAPI_KEY'
   ```

3. Run the server:
   ```bash
   python app.py
   ```

4. Backend endpoints available:
   - `GET /health` — Check backend status
   - `POST /verify` — Verify news content
   - `POST /search-news` — Search articles from NewsAPI

## Features Breakdown

### Verification Methods
- **Text Analysis**: Analyzes keyword patterns and content structure
- **URL Verification**: Checks domain reputation and article metadata
- **Image/Video Upload**: Validates file metadata and related content
- **Real-time NewsAPI**: Cross-references against major news sources

### Scoring Logic
- Scores range from 0-100%
- Suspicious keywords reduce score
- Trusted domains increase score
- Content length and structure matter
- Word patterns indicate credibility

### History & Reports
- All searches stored in browser localStorage
- Filter by true/fake news results
- Download verification reports as PDF
- View timestamp of each search
- Delete individual or all history

### Dashboard
- Total searches counter
- True vs Fake news breakdown
- Average credibility score
- Charts using Chart.js
- Recent activity visualization

## Deployment

### Netlify / Vercel / Firebase Hosting

Deploy the frontend as a static site:
1. Push `fake-news-detector` to GitHub
2. Connect to Netlify/Vercel
3. Set build command to skip (static site)
4. Deploy

### Backend Deployment

Deploy Flask backend on:
- **Render.com** (free tier available)
- **Railway.app**
- **Heroku**
- **AWS/Google Cloud/Azure**

Example Render.com deployment:
1. Create account at render.com
2. Connect GitHub repo
3. Create new Web Service
4. Set start command: `pip install -r requirements.txt && python backend/app.py`
5. Deploy

### Full-Stack Example

Frontend: Netlify (`https://newsguard-ai.netlify.app`)
Backend: Render (`https://newsguard-backend.onrender.com`)

Update frontend API calls:
```javascript
const backendUrl = 'https://newsguard-backend.onrender.com';
```

## API Endpoints (Backend)

### Health Check
```bash
curl http://localhost:5000/health
```

### Verify News
```bash
curl -X POST http://localhost:5000/verify \
  -H "Content-Type: application/json" \
  -d '{"content": "News text here", "url": "optional-url", "file_name": "optional.jpg"}'
```

### Search News
```bash
curl -X POST http://localhost:5000/search-news \
  -H "Content-Type: application/json" \
  -d '{"query": "climate change"}'
```

## Customization

- **Real ML Models**: Integrate TensorFlow.js for deeper analysis
- **Fact-checking APIs**: Add ChecksAPI, ClaimBuster, or similar
- **Custom Training**: Train models on fake news datasets
- **Enhanced UI**: Add animations, progress bars, real-time verification
- **User Profiles**: Firebase Auth for personalized history
- **Social Sharing**: Share verification results on social media

## Notes

- Free NewsAPI tier: 500 requests/day
- LocalStorage history: ~5-10MB limit
- Firebase free tier: 50K reads/day, 20K writes/day
- Flask backend auto-reloads in development mode

## Troubleshooting

**NewsAPI not working?**
- Verify API key is correct and active
- Check if you've exceeded free tier limits
- Wait 5-10 seconds for API rate limit reset

**Firebase not loading?**
- Ensure script tags are in correct order
- Check Firebase config is accurate
- Verify web app is enabled in Firebase console

**Flask backend connection fails?**
- Ensure Flask is running on port 5000
- Check CORS is enabled
- Verify frontend is using correct backend URL

## License

This project is provided as a starter template for building a fake news detection website.

