# 🎯 NewsGuard AI — Quick Reference

## 📍 What to Read First

1. **QUICKSTART.md** (5 min) ← START HERE
2. **README.md** (10 min) ← Setup details
3. **GUIDE.md** (20 min) ← Full documentation
4. **DEPLOYMENT.md** (15 min) ← Production hosting

---

## 🚀 Run in 30 Seconds

### Option A: Frontend Only
```bash
# Just open in browser
open index.html
```

### Option B: With Backend
```bash
# Terminal 1: Start Flask
cd backend && python app.py

# Terminal 2: Open browser
open index.html
```

---

## 📋 File Directory

| File | Purpose |
|------|---------|
| `index.html` | Home page |
| `detector.html` | **Main verification tool** |
| `dashboard.html` | Analytics |
| `history.html` | Search history |
| `login.html` / `signup.html` | Auth pages |
| `about.html` / `contact.html` | Info pages |
| `style.css` | All styling |
| `script.js` | All logic |
| `firebase.js` | Auth integration |
| `backend/app.py` | Flask server |

---

## ✨ Key Features

- ✅ **6 Languages**: English, Hindi, French, Spanish, German, Arabic
- ✅ **Verify News**: Text, URLs, images, videos
- ✅ **Real-time API**: NewsAPI integration
- ✅ **Search History**: Stored locally
- ✅ **PDF Reports**: Download verification results
- ✅ **Analytics**: Dashboard with charts
- ✅ **Dark Mode**: Light/dark theme toggle
- ✅ **Mobile Ready**: Fully responsive

---

## 🔑 You Need

### For NewsAPI (Optional)
1. Visit https://newsapi.org
2. Sign up (free)
3. Get API key
4. Add to `script.js` line 2

### For Backend (Optional)
```bash
pip install -r backend/requirements.txt
```

### For Firebase (Optional)
1. Create Firebase project
2. Get credentials
3. Update `firebase.js`

---

## 💡 How to Use

### Text Detection
1. Go to **Detector** page
2. Select "Text"
3. Paste news → Click "Verify Now"

### URL Detection
1. Select "Article URL"
2. Paste link → Click "Verify Now"

### Image/Video
1. Select "Upload Image/Video"
2. Pick file → Click "Verify Now"

### View History
Go to **History** page → See all searches

### Download Report
After verification → Click "Download PDF Report"

---

## 🌍 Languages

Switch language using dropdown at top-right:
- English
- Hindi (हिन्दी)
- French (Français)
- Spanish (Español)
- German (Deutsch)
- Arabic (العربية)

---

## 🎨 Dark/Light Mode

Click "Dark" or "Light" button → Theme switches instantly

---

## 📊 Dashboard

See analytics:
- Total searches
- True vs Fake count
- Average credibility
- Charts & graphs

---

## 🔐 Authentication

Optional Firebase setup:
- Email/Password login
- Google Sign-In
- User profiles
- Persistent storage

---

## 🌐 Deploy Online

### Quick Deploy (Easiest)
1. Push to GitHub
2. Connect to **Netlify** or **Vercel**
3. Auto-deploys on push

### With Backend
- Frontend → **Netlify/Vercel**
- Backend → **Railway/Render**

See **DEPLOYMENT.md** for details.

---

## 📞 Endpoints (Backend)

```bash
GET  /health              Check status
POST /verify              Verify news
POST /search-news         Search articles
```

---

## 🐛 Common Issues

| Problem | Fix |
|---------|-----|
| No API results | Add NewsAPI key |
| Backend not found | Run `python app.py` |
| History empty | Check localStorage enabled |
| Dark mode not save | Hard refresh: Ctrl+Shift+R |
| Mobile looks wrong | Check responsive viewport |

---

## 📚 Documentation

- **QUICKSTART.md** — 5-minute setup
- **README.md** — Complete guide
- **GUIDE.md** — Full reference
- **DEPLOYMENT.md** — Production hosting

---

## 🎯 Next Steps

1. ✅ Open `index.html` in browser
2. ✅ Go to **Detector** page
3. ✅ Test with sample news text
4. ✅ View results in **Dashboard**
5. ✅ Check **History** page
6. ✅ Get NewsAPI key for real data
7. ✅ Run Flask backend `python app.py`
8. ✅ Deploy to Netlify/Vercel

---

## 💪 Customization

### Change Colors
Edit `style.css` `:root { --primary: #yourcolor }`

### Add Languages
Edit `script.js` `const translations = { your_lang: {...} }`

### Enhance Detection
Edit `backend/app.py` verification logic

### Add Database
Connect MongoDB Atlas or Firebase

---

## 🚀 Production Ready

Features included:
- ✅ Multi-language support
- ✅ Real-time verification
- ✅ Local storage
- ✅ PDF generation
- ✅ Responsive design
- ✅ Error handling
- ✅ Analytics dashboard
- ✅ API integration

---

## 📄 File Sizes (Approx)

| File | Size |
|------|------|
| index.html | 4 KB |
| script.js | 20 KB |
| style.css | 8 KB |
| All HTML (7 files) | 28 KB |
| **Total Frontend** | ~60 KB |
| **Total Package** | ~100 KB |

---

**Start here:** Open `QUICKSTART.md` next!

**Questions?** Check `GUIDE.md` for full documentation.

**Deploy?** See `DEPLOYMENT.md` for hosting options.

---

**🎉 Ready to detect fake news!**
