# Chaos Demo Platform - Frontend

React dashboard for the Chaos Demo Platform that allows you to inject failures and monitor system status in real-time.

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
src/
├── pages/
│   └── Dashboard.jsx          # Main dashboard page
├── components/
│   ├── FailureButtons.jsx     # Failure injection buttons
│   ├── StatusCard.jsx         # System status display
│   ├── ActiveFailure.jsx      # Failure history component
│   └── LogsTable.jsx          # Runtime logs table
├── services/
│   └── api.js                 # API client (Axios)
├── App.jsx                    # Root component
├── main.jsx                   # Entry point
└── index.css                  # Global styles (Tailwind)
```

## 🎨 Features

- ✅ **7 Failure Injection Buttons** - Trigger different chaos scenarios
- ✅ **Real-time System Status** - Monitor current failures
- ✅ **Runtime Logs Table** - View detailed error logs
- ✅ **Failure History** - Track all injected failures
- ✅ **Auto-refresh** - Updates every 5 seconds
- ✅ **Responsive Design** - Works on all screen sizes

## 🔗 Backend API

The frontend connects to:
- **Production:** `https://chaos-demo-platform.onrender.com`
- **Local:** `http://localhost:8000` (update in `src/services/api.js`)

## 🧪 Testing

1. Start the dev server: `npm run dev`
2. Open browser: `http://localhost:5173`
3. Click "Inject DB Timeout"
4. Watch logs appear in real-time
5. Check status updates automatically

## 📊 API Endpoints Used

- `POST /inject/db-timeout`
- `POST /inject/memory-leak`
- `POST /inject/cpu-spike`
- `POST /inject/missing-env`
- `POST /inject/gateway-failure`
- `POST /inject/null-pointer`
- `POST /inject/slow-response`
- `GET /logs`
- `GET /failures`
- `GET /status`

## 🎨 Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Auto-refresh** - 5-second intervals

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project on Vercel
3. Set root directory to `frontend`
4. Deploy!

### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Deploy!

## 📝 Environment Variables

No environment variables needed! API URL is hardcoded in `src/services/api.js`

To change backend URL:
```javascript
// src/services/api.js
const API_BASE_URL = 'http://your-backend-url.com';
```

## 💡 Tips

- Auto-refresh happens every 5 seconds
- Click multiple failures to see them stack up
- Check browser console for API responses
- Logs table shows most recent 50 entries

---

**Built for SmartOps AI Integration** 🎯
