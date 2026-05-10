# 🚀 Quick Start Guide — NewsGuard AI

Get the fake news detector running in **5 minutes**.

## Prerequisites

- Browser (Chrome, Firefox, Safari, Edge)
- Python 3.8+ (for backend)
- Git (optional)

## Option 1: Frontend Only (2 minutes)

### 1. Open the Site
```bash
# Navigate to the project folder
cd fake-news-detector

# Open in your browser
# Windows: start index.html
# Mac: open index.html
# Linux: xdg-open index.html
```

**Done!** The site works locally without a backend.

---

## Option 2: With Flask Backend (5 minutes)

### 1. Install Python Dependencies
```bash
cd fake-news-detector/backend
pip install -r requirements.txt
```

### 2. Get NewsAPI Key
1. Visit https://newsapi.org
2. Sign up (free)
3. Copy your API key

### 3. Configure Keys
Edit `script.js` (line 2):
```javascript
const newsApiKey = 'YOUR_NEWSAPI_KEY'; // Replace with your key
```

Edit `backend/app.py` (line 9):
```python
NEWSAPI_KEY = 'YOUR_NEWSAPI_KEY' # Replace with your key
```

### 4. Run Backend
```bash
cd fake-news-detector/backend
python app.py
```

You'll see:
```
 * Running on http://localhost:5000
```

### 5. Open Frontend
Open `fake-news-detector/index.html` in your browser

**Done!** Full app is running.

---

## Usage Examples

### Test Text Detection
1. Go to **Detector** page
2. Select "Text" input type
3. Paste news text:
   ```
   Breaking: Scientists confirm new medical breakthrough in cancer research
   ```
4. Click "Verify Now"
5. View results with confidence score

### Test Link Detection
1. Select "Article URL" input type
2. Paste a news URL:
   ```
   https://www.bbc.com/news/world-12345678
   ```
3. Click "Verify Now"

### View History
1. Go to **History** page
2. See all your verification searches
3. Filter by "True News" or "Fake News"
4. Delete individual entries or all history

### Download Report
1. After verification
2. Click "Download PDF Report"
3. Report saves to your Downloads folder

### Change Language
1. Click dropdown at top right
2. Select: English, Hindi, French, Spanish, German, or Arabic
3. Interface updates instantly

### Toggle Dark Mode
1. Click "Dark" button at top right
2. Switches to dark theme

---

## API Endpoints

### Health Check
```bash
curl http://localhost:5000/health
```

### Verify Content
```bash
curl -X POST http://localhost:5000/verify \
  -H "Content-Type: application/json" \
  -d '{"content": "Your news text here"}'
```

### Search News
```bash
curl -X POST http://localhost:5000/search-news \
  -H "Content-Type: application/json" \
  -d '{"query": "climate change"}'
```

---

## Troubleshooting

### "NewsAPI is not configured"
- Check you added your API key to `script.js`
- Verify key is active at newsapi.org

### Backend not found
- Ensure Flask is running: `python app.py`
- Check port 5000 is available
- Try: `netstat -an | grep 5000`

### History not saving
- Ensure localStorage is enabled in browser
- Check browser console for errors
- Clear cache and try again

### Dark mode not switching
- Hard refresh: `Ctrl+F5` or `Cmd+Shift+R`
- Clear browser cache

---

## File Structure

```
fake-news-detector/
├── index.html           ← Home page
├── detector.html        ← Main detection interface
├── dashboard.html       ← Analytics dashboard
├── history.html         ← Search history
├── style.css            ← All styling
├── script.js            ← Main JavaScript (includes frontend logic)
├── firebase.js          ← Firebase integration (optional)
├── backend/
│   ├── app.py           ← Flask server
│   └── requirements.txt  ← Python dependencies
└── README.md            ← Full documentation
```

---

## Next Steps

1. **Customize UI** — Edit `style.css` for your branding
2. **Add Firebase** — Follow README.md for authentication
3. **Deploy** — See DEPLOYMENT.md for hosting options
4. **Enhance Detection** — Add TensorFlow.js models
5. **Connect Database** — Use Firestore or MongoDB

---

## Features Checklist

- ✅ Multi-language support (6 languages)
- ✅ Dark/light mode
- ✅ Text analysis
- ✅ URL verification
- ✅ Image upload support
- ✅ Video upload support
- ✅ Search history with filtering
- ✅ PDF report generation
- ✅ Real-time analytics dashboard
- ✅ NewsAPI integration
- ✅ Flask backend
- ✅ Firebase ready

---

## Support

- **Backend not starting?** Check Python version: `python --version`
- **Port in use?** Change PORT in `app.py`
- **CORS errors?** Backend CORS is enabled automatically
- **API key issues?** Verify at newsapi.org/account/api-keys

---

## Environment Variables (Optional)

Create `.env` file in `fake-news-detector/`:
```
NEWSAPI_KEY=your_key_here
FLASK_ENV=development
```

---

**Ready to detect fake news!** 🎯
