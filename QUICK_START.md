# 🚀 Quick Start Guide - Chaos Demo Platform

## ⚡ 5-Minute Setup

### 1️⃣ Install & Run
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 2️⃣ Test Immediately
Open browser: [http://localhost:8000](http://localhost:8000)

Or use curl:
```bash
curl http://localhost:8000/health
```

Expected response:
```json
{"status": "ok"}
```

---

## 🎯 Core Features

### 7 Chaos Scenarios Ready to Use

1. **Database Timeout** - `POST /inject/db-timeout`
2. **Memory Leak** - `POST /inject/memory-leak`
3. **CPU Spike** - `POST /inject/cpu-spike`
4. **Missing Environment Variable** - `POST /inject/missing-env`
5. **Gateway Failure** - `POST /inject/gateway-failure`
6. **Null Pointer Exception** - `POST /inject/null-pointer`
7. **Slow Response** - `POST /inject/slow-response`

---

## 📋 Quick Test Commands

### Inject a Failure
```bash
curl -X POST http://localhost:8000/inject/db-timeout
```

### View Generated Logs
```bash
curl http://localhost:8000/logs
```

### Check System Status
```bash
curl http://localhost:8000/status
```

### View All Failures
```bash
curl http://localhost:8000/failures
```

---

## 🧪 Automated Testing

Run the complete test suite:
```bash
cd backend
python test_endpoints.py
```

This will test all 15 endpoints automatically.

---

## 🌐 Deploy to Production

### Option 1: One-Click Render Deployment

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Complete chaos platform"
   git push origin main
   ```

2. **Deploy on Render:**
   - Go to [render.com](https://render.com)
   - Connect your GitHub repo
   - Render auto-detects `render.yaml`
   - Click "Create Web Service"
   - Done! ✅

### Option 2: Manual Deployment

See detailed instructions in `DEPLOYMENT.md`

---

## 📊 API Overview

### For SmartOps Integration (Member 1)

**Three Key APIs:**
```
GET /logs       - Retrieve all runtime logs
GET /failures   - Get failure event history
GET /status     - Current system status
```

**Example Response from `/logs`:**
```json
[
  {
    "id": 1,
    "timestamp": "2026-06-09T10:30:00",
    "level": "ERROR",
    "message": "Database Timeout: Connection attempt exceeded maximum wait time",
    "source": "db-simulator"
  }
]
```

---

## 📁 Project Files

| File | Purpose |
|------|---------|
| `README.md` | Complete documentation |
| `DEPLOYMENT.md` | Deployment guide |
| `PROJECT_CHECKLIST.md` | Implementation status |
| `QUICK_START.md` | This file |
| `render.yaml` | Render configuration |
| `Chaos_Demo_Platform.postman_collection.json` | Postman tests |

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Use a different port
uvicorn main:app --reload --port 8001
```

### Module Not Found
```bash
# Reinstall dependencies
pip install -r requirements.txt
```

### Database Locked
```bash
# Delete and recreate
rm sqlite.db
# Restart server (auto-creates tables)
```

---

## ✅ Success Criteria

You're ready when:
- ✅ Server starts without errors
- ✅ `/health` returns `{"status": "ok"}`
- ✅ Test script passes all tests
- ✅ Logs are being generated and stored

---

## 🎓 Learn More

- **Full API Documentation:** `README.md`
- **Deployment Steps:** `DEPLOYMENT.md`
- **Project Status:** `PROJECT_CHECKLIST.md`

---

## 🤝 Integration with SmartOps

After deployment, share these URLs with Member 1:
```
https://your-app.onrender.com/logs
https://your-app.onrender.com/failures
https://your-app.onrender.com/status
```

SmartOps AI will:
1. Fetch logs automatically
2. Analyze error patterns
3. Diagnose root causes
4. Suggest fixes

---

## 💡 Pro Tips

1. **Test Locally First:** Always test endpoints locally before deploying
2. **Use Postman:** Import the included Postman collection for easy testing
3. **Monitor Logs:** Check `/logs` after injecting failures to see results
4. **Free Tier:** Render free tier sleeps after 15 min - first request takes ~30s
5. **Database:** SQLite is perfect for this demo - no external DB needed

---

## 📞 Need Help?

1. Check `README.md` for detailed documentation
2. Review `DEPLOYMENT.md` for deployment issues
3. Run `python test_endpoints.py` to verify setup
4. Check application logs in Render dashboard

---

**🎉 You're Ready! Start generating chaos and logs for SmartOps AI investigation!**
