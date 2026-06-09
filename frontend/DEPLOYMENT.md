# 🚀 Frontend Deployment Guide

## ✅ **What's Complete**

- ✅ React + Vite setup
- ✅ Tailwind CSS configured
- ✅ All 7 chaos injection buttons
- ✅ Real-time status monitoring
- ✅ Logs table with auto-refresh
- ✅ Failure history tracking
- ✅ Responsive design

---

## 🧪 **Local Testing**

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
```
http://localhost:5173
```

### 4. Test Features
- Click "Inject DB Timeout"
- Watch logs appear
- Status updates automatically
- Failure history shows

---

## 🌐 **Deploy to Vercel (Recommended)**

### Method 1: Automatic (Easiest)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Complete chaos demo frontend"
   git push origin main
   ```

2. **Go to Vercel**
   - Visit: https://vercel.com
   - Click "New Project"
   - Import your GitHub repository

3. **Configure Project**
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

4. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes
   - Done! ✅

### Method 2: Vercel CLI

```bash
cd frontend
npm install -g vercel
vercel
```

Follow the prompts, and it will deploy!

---

## 🔷 **Deploy to Netlify (Alternative)**

### Method 1: Drag & Drop

1. **Build the project**
   ```bash
   cd frontend
   npm run build
   ```

2. **Go to Netlify**
   - Visit: https://app.netlify.com
   - Drag the `dist` folder to Netlify

3. **Done!** ✅

### Method 2: GitHub Integration

1. Push to GitHub
2. Import repository on Netlify
3. Configure:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy!

---

## 📊 **After Deployment**

### Your URLs
```
Backend:  https://chaos-demo-platform.onrender.com
Frontend: https://your-app.vercel.app
```

### Test the Live App
1. Open your frontend URL
2. Click "Inject DB Timeout"
3. Watch logs populate
4. Status shows "DEGRADED"
5. All auto-refresh works

---

## 🔧 **Configuration**

### Change Backend URL

If you need to point to a different backend:

**Edit `src/services/api.js`:**
```javascript
const API_BASE_URL = 'https://your-backend-url.com';
```

Then rebuild:
```bash
npm run build
```

---

## ✅ **Verification Checklist**

After deployment, verify:

- [ ] Frontend loads successfully
- [ ] All 7 buttons are visible
- [ ] Clicking buttons triggers API calls
- [ ] Logs appear after injection
- [ ] Status card updates
- [ ] Failure history populates
- [ ] Auto-refresh works (every 5 seconds)
- [ ] No console errors

---

## 🎯 **Complete System**

```
┌─────────────────────────────────────┐
│   Frontend (Vercel/Netlify)         │
│   React Dashboard                   │
│   - Failure Injection               │
│   - Status Monitoring               │
│   - Logs Viewer                     │
└──────────────┬──────────────────────┘
               │ HTTPS API Calls
               ↓
┌─────────────────────────────────────┐
│   Backend (Render)                  │
│   FastAPI + SQLite                  │
│   - Chaos Simulators                │
│   - Log Generation                  │
│   - Failure Tracking                │
└──────────────┬──────────────────────┘
               │ Data APIs
               ↓
┌─────────────────────────────────────┐
│   SmartOps AI (Member 1)            │
│   - Fetches Logs                    │
│   - Analyzes Errors                 │
│   - Diagnoses Issues                │
└─────────────────────────────────────┘
```

---

## 🐛 **Troubleshooting**

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### API Calls Fail
- Check backend is running
- Verify API URL in `src/services/api.js`
- Check browser console for CORS errors

### Blank Page After Deploy
- Check browser console for errors
- Verify `vercel.json` or `netlify.toml` exists
- Check build logs on hosting platform

---

## 📝 **Environment Variables**

None needed! API URL is hardcoded.

If you want to use environment variables:

**Create `.env`:**
```
VITE_API_URL=https://chaos-demo-platform.onrender.com
```

**Update `api.js`:**
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL;
```

**Add in Vercel/Netlify dashboard:**
- Key: `VITE_API_URL`
- Value: `https://chaos-demo-platform.onrender.com`

---

## 🎉 **Success!**

Your Chaos Demo Platform frontend is now:
- ✅ Built and tested
- ✅ Deployed to production
- ✅ Connected to backend
- ✅ Ready for demos

---

**Share Your URLs:**
```
Frontend: https://your-app.vercel.app
Backend:  https://chaos-demo-platform.onrender.com

Integration APIs for SmartOps:
- /logs
- /failures
- /status
```

🎯 **Project Complete!**
