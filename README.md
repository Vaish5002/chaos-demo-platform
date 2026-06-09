# Chaos Demo Platform

**A Comprehensive Error Generation & Runtime Log Producer for SmartOps AI Integration**

## 🎯 Purpose

The Chaos Demo Platform generates real runtime failures and exposes comprehensive logging APIs that enable SmartOps AI to investigate and diagnose system issues. This platform simulates various production failures including database timeouts, memory leaks, CPU spikes, configuration errors, gateway failures, and runtime exceptions.

---

## 📁 Project Structure

```
chaos-demo-platform/
├── backend/
│   ├── main.py                 # FastAPI application entry point
│   ├── requirements.txt        # Python dependencies
│   ├── .env                    # Environment configuration
│   │
│   ├── routes/                 # API endpoints
│   │   ├── health.py          # Health check endpoint
│   │   ├── payment.py         # Payment demo endpoints
│   │   ├── logs.py            # Log retrieval APIs
│   │   ├── inject.py          # DB timeout & config failures
│   │   ├── inject_memory.py   # Memory leak injection
│   │   ├── inject_cpu.py      # CPU spike injection
│   │   └── inject_gateway.py  # Gateway failure injection
│   │
│   ├── simulators/             # Failure simulation logic
│   │   ├── db_timeout.py      # Database timeout simulator
│   │   ├── memory_leak.py     # Memory leak simulator
│   │   ├── cpu_spike.py       # CPU spike simulator
│   │   ├── missing_env.py     # Config error simulator
│   │   ├── gateway_failure.py # Gateway failure simulator
│   │   ├── null_pointer.py    # Runtime exception simulator
│   │   └── slow_response.py   # Performance degradation simulator
│   │
│   ├── database/               # Database layer
│   │   ├── db.py              # SQLite connection
│   │   └── models.py          # SQLAlchemy models
│   │
│   └── services/               # Business logic
│       ├── log_service.py     # Log management
│       └── failure_service.py # Failure event tracking
│
└── README.md                   # This file
```

---

## 🗄️ Database Schema

### **Tables**

#### **users**
| Column     | Type     | Description          |
|------------|----------|----------------------|
| id         | Integer  | Primary key          |
| username   | String   | Unique username      |
| email      | String   | User email           |
| created_at | DateTime | Account creation time|

#### **payments**
| Column     | Type     | Description          |
|------------|----------|----------------------|
| id         | Integer  | Primary key          |
| user_id    | Integer  | Foreign key to users |
| amount     | Integer  | Payment amount       |
| status     | String   | Payment status       |
| created_at | DateTime | Payment timestamp    |

#### **transactions**
| Column           | Type     | Description              |
|------------------|----------|--------------------------|
| id               | Integer  | Primary key              |
| payment_id       | Integer  | Foreign key to payments  |
| user_id          | Integer  | Foreign key to users     |
| transaction_type | String   | Type of transaction      |
| amount           | Integer  | Transaction amount       |
| status           | String   | Transaction status       |
| created_at       | DateTime | Transaction timestamp    |

#### **runtime_logs**
| Column    | Type     | Description            |
|-----------|----------|------------------------|
| id        | Integer  | Primary key            |
| timestamp | DateTime | Log creation time      |
| level     | String   | Log level (INFO/ERROR) |
| message   | String   | Log message            |
| source    | String   | Log source/component   |

#### **failure_events**
| Column       | Type     | Description          |
|--------------|----------|----------------------|
| id           | Integer  | Primary key          |
| failure_type | String   | Type of failure      |
| created_at   | DateTime | Failure timestamp    |
| status       | String   | Event status         |

#### **active_failures**
| Column       | Type    | Description           |
|--------------|---------|-----------------------|
| id           | Integer | Primary key           |
| failure_type | String  | Type of failure       |
| status       | String  | ACTIVE or RESOLVED    |

---

## 🚀 API Endpoints

### **Core Endpoints**

#### `GET /health`
Health check endpoint
```json
{
  "status": "ok"
}
```

#### `GET /`
Root endpoint
```json
{
  "message": "Chaos Demo Platform Running"
}
```

---

### **Log & Status APIs (SmartOps Integration)**

#### `GET /logs?limit=100`
Retrieve runtime logs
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

#### `GET /failures`
Retrieve all failure events
```json
[
  {
    "id": 1,
    "failure_type": "DB_TIMEOUT",
    "created_at": "2026-06-09T10:30:00",
    "status": "ACTIVE"
  }
]
```

#### `GET /status`
Get current system status
```json
{
  "status": "DEGRADED",
  "active_failures": [
    {
      "failure_type": "DB_TIMEOUT",
      "status": "ACTIVE"
    }
  ],
  "count": 1
}
```

---

### **Payment Demo APIs**

#### `POST /payment`
Create a payment
```bash
POST /payment?amount=100
```
Response:
```json
{
  "id": 1,
  "amount": 100,
  "status": "SUCCESS"
}
```

#### `GET /payments`
Retrieve all payments
```json
[
  {
    "id": 1,
    "amount": 100,
    "status": "SUCCESS",
    "created_at": "2026-06-09T10:00:00"
  }
]
```

---

### **Chaos Injection APIs**

#### `POST /inject/db-timeout`
Simulate database timeout
```json
{
  "failure_type": "DB_TIMEOUT",
  "status": "ACTIVE",
  "logs_generated": 3
}
```
**Generated Logs:**
- ERROR: Database Timeout: Connection attempt exceeded maximum wait time
- ERROR: Connection Pool Exhausted: All connections in use
- WARNING: Query execution time exceeded threshold (5000ms)

---

#### `POST /inject/memory-leak`
Simulate memory exhaustion
```json
{
  "failure_type": "MEMORY_LEAK",
  "status": "ACTIVE",
  "memory_usage": "95%",
  "logs_generated": 4
}
```
**Generated Logs:**
- WARNING: Memory usage at 95%
- ERROR: Out Of Memory: Unable to allocate memory for operation
- ERROR: Container Restarted: Memory limit exceeded
- INFO: Recovery: Container restarted successfully

---

#### `POST /inject/cpu-spike`
Simulate CPU overload
```json
{
  "failure_type": "CPU_SPIKE",
  "status": "ACTIVE",
  "cpu_usage": "98%",
  "logs_generated": 3
}
```
**Generated Logs:**
- WARNING: CPU Usage at 98%
- ERROR: Application Unresponsive: High CPU load detected
- WARNING: Request timeout: Processing delayed due to CPU saturation

---

#### `POST /inject/missing-env`
Simulate missing environment variable
```json
{
  "failure_type": "MISSING_ENV",
  "status": "ACTIVE",
  "missing_variable": "DATABASE_URL",
  "logs_generated": 3
}
```
**Generated Logs:**
- ERROR: Environment Variable Missing: DATABASE_URL not found
- ERROR: Authentication Failed: Unable to load credentials
- ERROR: Application Startup Failed: Required configuration missing

---

#### `POST /inject/gateway-failure`
Simulate payment gateway failure
```json
{
  "failure_type": "GATEWAY_FAILURE",
  "status": "ACTIVE",
  "error": "503 Service Unavailable",
  "logs_generated": 3
}
```
**Generated Logs:**
- ERROR: Gateway Failure: 503 Service Unavailable
- ERROR: Payment Gateway Unreachable: Unable to process transaction
- WARNING: Retrying connection to upstream service (attempt 1/3)

---

#### `POST /inject/null-pointer`
Simulate runtime exception
```json
{
  "failure_type": "NULL_POINTER",
  "status": "ACTIVE",
  "exception": "AttributeError",
  "message": "NoneType object has no attribute 'id'",
  "logs_generated": 4
}
```
**Generated Logs:**
- ERROR: AttributeError: NoneType object has no attribute 'id'
- ERROR: Unhandled Exception: Application crash detected
- ERROR: Null Reference: Attempted to access property of null object
- WARNING: Application recovering from crash

---

#### `POST /inject/slow-response`
Simulate performance degradation
```json
{
  "failure_type": "SLOW_RESPONSE",
  "status": "ACTIVE",
  "response_time": "3.45s",
  "logs_generated": 3
}
```
**Generated Logs:**
- WARNING: Slow Response Detected: Request took 3.45 seconds
- WARNING: API Response Time Exceeded SLA: Expected < 1s, Actual > 2s
- ERROR: Request Timeout: Client disconnected due to slow response

---

## 🛠️ Local Setup

### **Prerequisites**
- Python 3.8+
- pip

### **Installation**

1. **Clone the repository**
```bash
git clone <repository-url>
cd chaos-demo-platform
```

2. **Install dependencies**
```bash
cd backend
pip install -r requirements.txt
```

3. **Run the server**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

4. **Test the health endpoint**
```bash
curl http://localhost:8000/health
```

Expected response:
```json
{"status": "ok"}
```

---

## 🌐 Render Deployment

### **Step 1: Push to GitHub**
```bash
git add .
git commit -m "Complete chaos demo platform"
git push origin main
```

### **Step 2: Create Render Account**
Visit [https://render.com](https://render.com) and sign up

### **Step 3: Create Web Service**
1. Click **New +**
2. Select **Web Service**
3. Connect your GitHub repository
4. Select `chaos-demo-platform`

### **Step 4: Configure Service**

| Setting          | Value                                        |
|------------------|----------------------------------------------|
| Name             | chaos-demo-platform                          |
| Root Directory   | backend                                      |
| Build Command    | `pip install -r requirements.txt`            |
| Start Command    | `uvicorn main:app --host 0.0.0.0 --port $PORT` |

### **Step 5: Environment Variables**
Add these in Render dashboard:
```
DATABASE_URL=sqlite:///./sqlite.db
ENV=production
```

### **Step 6: Deploy**
Click **Create Web Service** and wait for deployment

### **Step 7: Verify Deployment**
Your service will be available at:
```
https://chaos-demo-platform.onrender.com
```

Test endpoints:
```bash
# Health check
curl https://chaos-demo-platform.onrender.com/health

# Get logs
curl https://chaos-demo-platform.onrender.com/logs

# Get status
curl https://chaos-demo-platform.onrender.com/status

# Inject failure
curl -X POST https://chaos-demo-platform.onrender.com/inject/db-timeout
```

---

## 🔗 SmartOps AI Integration

### **URLs for Member 1 (SmartOps)**

Once deployed, provide these URLs to the SmartOps AI team:

```
https://chaos-demo-platform.onrender.com/logs
https://chaos-demo-platform.onrender.com/failures
https://chaos-demo-platform.onrender.com/status
```

The SmartOps Log Agent will automatically:
1. Fetch logs from `/logs`
2. Retrieve failure events from `/failures`
3. Check system status via `/status`
4. Pass data to the investigation engine
5. Diagnose root causes and suggest fixes

---

## ✅ Testing Scenarios

### **Scenario 1: Database Timeout**
```bash
# Inject failure
curl -X POST http://localhost:8000/inject/db-timeout

# Verify logs
curl http://localhost:8000/logs

# Check status
curl http://localhost:8000/status
```

### **Scenario 2: Memory Leak**
```bash
curl -X POST http://localhost:8000/inject/memory-leak
curl http://localhost:8000/failures
```

### **Scenario 3: Missing Environment Variable**
```bash
curl -X POST http://localhost:8000/inject/missing-env
curl http://localhost:8000/logs
```

---

## 📊 Success Criteria

✅ FastAPI backend running  
✅ SQLite database connected  
✅ All database tables created  
✅ Payment demo app functional  
✅ All 7 chaos injection APIs working  
✅ Runtime logs generated and stored  
✅ Failure events tracked  
✅ `/logs` API returns data  
✅ `/failures` API returns data  
✅ `/status` API returns system status  
✅ Deployment-ready for Render  
✅ SmartOps integration APIs ready  

---

## 📝 Development Notes

- SQLite database file: `sqlite.db` (auto-created)
- Logs are stored in `runtime_logs` table
- Failure events tracked in `failure_events` and `active_failures`
- All simulators generate realistic error patterns
- APIs are production-ready and SmartOps-compatible

---

## 🤝 Contributing

This is a demo platform for SmartOps AI integration. For questions or issues, contact the development team.

---

## 📄 License

MIT License - Free to use for demonstration and educational purposes.
