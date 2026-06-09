# 🚀 Deployment Guide - Chaos Demo Platform

## Quick Local Testing

### Step 1: Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### Step 2: Start Server
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Step 3: Test Endpoints
Open another terminal and run:
```bash
cd backend
python test_endpoints.py
```

Or test manually:
```bash
# Health check
curl http://localhost:8000/health

# Create payment
curl -X POST "http://localhost:8000/payment?amount=100"

# Inject database timeout
curl -X POST http://localhost:8000/inject/db-timeout

# View logs
curl http://localhost:8000/logs

# Check status
curl http://localhost:8000/status
```

---

## 🌐 Render Deployment (Production)

### Option 1: Automatic Deployment (Recommended)

#### Step 1: Push to GitHub
```bash
git add .
git commit -m "Complete chaos demo platform"
git push origin main
```

#### Step 2: Deploy on Render
1. Go to [https://render.com](https://render.com)
2. Sign in with GitHub
3. Click **"New +"** → **"Web Service"**
4. Connect your repository: `chaos-demo-platform`
5. Render will auto-detect `render.yaml` configuration
6. Click **"Create Web Service"**

#### Step 3: Wait for Deployment
- Render will automatically build and deploy
- You'll get a URL like: `https://chaos-demo-platform.onrender.com`

#### Step 4: Verify Deployment
```bash
curl https://chaos-demo-platform.onrender.com/health
curl https://chaos-demo-platform.onrender.com/logs
curl https://chaos-demo-platform.onrender.com/status
```

---

### Option 2: Manual Configuration

If you prefer manual setup:

#### Step 1: Create Web Service
1. Go to [https://dashboard.render.com](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect GitHub repository

#### Step 2: Configure Service

**Basic Settings:**
- **Name:** `chaos-demo-platform`
- **Region:** Oregon (US West) or closest to you
- **Branch:** `main`
- **Root Directory:** `backend`
- **Runtime:** Python 3

**Build & Deploy:**
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`

**Environment Variables:**
```
DATABASE_URL=sqlite:///./sqlite.db
ENV=production
PYTHON_VERSION=3.11.0
```

#### Step 3: Deploy
Click **"Create Web Service"**

---

## 🔗 Post-Deployment

### Get Your URLs
Once deployed, you'll have:
```
https://your-app-name.onrender.com/health
https://your-app-name.onrender.com/logs
https://your-app-name.onrender.com/failures
https://your-app-name.onrender.com/status
```

### Share with SmartOps Team (Member 1)
Provide these three URLs:
```
https://your-app-name.onrender.com/logs
https://your-app-name.onrender.com/failures
https://your-app-name.onrender.com/status
```

---

## 🧪 Production Testing

### Test Chaos Scenarios

#### Scenario 1: Database Timeout
```bash
curl -X POST https://your-app-name.onrender.com/inject/db-timeout
curl https://your-app-name.onrender.com/logs | jq
```

#### Scenario 2: Memory Leak
```bash
curl -X POST https://your-app-name.onrender.com/inject/memory-leak
curl https://your-app-name.onrender.com/failures | jq
```

#### Scenario 3: CPU Spike
```bash
curl -X POST https://your-app-name.onrender.com/inject/cpu-spike
curl https://your-app-name.onrender.com/status | jq
```

#### Scenario 4: Missing Environment Variable
```bash
curl -X POST https://your-app-name.onrender.com/inject/missing-env
curl https://your-app-name.onrender.com/logs | jq
```

#### Scenario 5: Gateway Failure
```bash
curl -X POST https://your-app-name.onrender.com/inject/gateway-failure
curl https://your-app-name.onrender.com/logs | jq
```

---

## 🔧 Troubleshooting

### Server Won't Start
- Check Python version (3.8+)
- Verify all dependencies installed
- Check for port conflicts (default: 8000)

### Database Errors
- Delete `sqlite.db` and restart
- Check write permissions in backend directory

### API Returns Empty Data
- Inject some failures first using `/inject/*` endpoints
- Run test script: `python test_endpoints.py`

### Render Deployment Issues
- Check build logs in Render dashboard
- Verify `render.yaml` is in root directory
- Ensure `backend/` folder structure is correct

---

## 📊 Monitoring

### Check Service Health
```bash
curl https://your-app-name.onrender.com/health
```

### View Recent Logs
```bash
curl https://your-app-name.onrender.com/logs?limit=10
```

### Check Active Failures
```bash
curl https://your-app-name.onrender.com/status
```

---

## 🎯 Success Checklist

- [ ] Local server starts successfully
- [ ] All endpoints return valid responses
- [ ] Test script passes all tests
- [ ] Code pushed to GitHub
- [ ] Render service created and deployed
- [ ] Production URLs accessible
- [ ] Chaos injection APIs working
- [ ] Logs are being generated and stored
- [ ] URLs shared with SmartOps team

---

## 💡 Tips

1. **Free Tier Limitation:** Render free tier sleeps after 15 minutes of inactivity
2. **First Request:** May take 30-60 seconds after sleep (cold start)
3. **Database:** SQLite works fine for demo purposes
4. **Logs:** Check Render dashboard for application logs
5. **Updates:** Push to `main` branch triggers auto-redeploy

---

## 📞 Support

For issues or questions:
1. Check application logs in Render dashboard
2. Review README.md for API documentation
3. Test locally first before debugging production
4. Ensure all environment variables are set

---

**Ready for SmartOps AI Integration! 🎉**
