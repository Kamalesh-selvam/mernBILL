# Setup & Troubleshooting Guide

## Quick Start (5 minutes)

### Prerequisites Check
```bash
# Check Node.js version (need v14+)
node --version

# Check NPM version
npm --version

# Check MongoDB (if running locally)
mongod --version
```

### Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Configure environment (edit .env)
cat .env

# Start MongoDB (if local)
mongod

# Run backend server
npm run dev

# Expected output:
# ✓ MongoDB connected successfully
# 🚀 Server running on http://localhost:5000
```

### Frontend Setup (New Terminal)
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Expected output:
# Compiled successfully!
# You can now view mern-billing-frontend in the browser.
# Local:            http://localhost:3000
```

### Test with Demo Credentials
1. Open http://localhost:3000
2. Click "Login"
3. Use:
   - Email: `admin@example.com`
   - Password: `cd C:\mern-billing-acd C:\mern-billing-acd C:\mern-billing-app\backend
node seed.js`
4. Or create new account via Signup

---

## Installation & Configuration

### Step 1: Clone/Download Project
```bash
cd mern-billing-app
ls -la
# Should see: backend, frontend, README.md
```

### Step 2: MongoDB Setup

#### Option A: Local MongoDB
```bash
# Windows
# Download from https://www.mongodb.com/try/download/community
# Run installer, MongoDB will start as service

# Mac
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Linux
# See official MongoDB docs

# Verify
mongosh
# Should see: mongosh 1.x.x
# Press Ctrl+C to exit
```

#### Option B: MongoDB Atlas (Cloud)
```bash
# 1. Go to https://www.mongodb.com/cloud/atlas
# 2. Create free account
# 3. Create cluster
# 4. Get connection string
# 5. Format: mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority

# Update .env:
# MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/mern-billing
```

### Step 3: Environment Configuration

**Backend (.env)**
```env
# Required
MONGO_URI=mongodb://localhost:27017/mern-billing
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Frontend (package.json proxy)**
- Already configured: `"proxy": "http://localhost:5000"`

### Step 4: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 5: Start Services

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

**Terminal 3 - MongoDB (if local):**
```bash
mongod
```

---

## Common Issues & Solutions

### Issue 1: MongoDB Connection Error

**Error Message:**
```
✗ MongoDB connection failed: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**
1. **Start MongoDB**
   ```bash
   # Check if running
   mongosh
   
   # If not running, start it
   mongod
   ```

2. **Check Connection String**
   ```bash
   # Test connection
   mongosh "mongodb://localhost:27017"
   ```

3. **For MongoDB Atlas**
   ```bash
   # Verify connection string format
   mongodb+srv://username:password@cluster.mongodb.net/dbname
   
   # Check username/password (no special chars, or URL-encode them)
   ```

4. **Check Firewall**
   - Windows: Allow MongoDB through firewall
   - Mac: `sudo lsof -i :27017` to verify port usage

---

### Issue 2: Port Already in Use

**Error Message:**
```
Error: listen EADDRINUSE :::5000
```

**Solutions:**
```bash
# Windows - Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux - Find and kill process
lsof -i :5000
kill -9 <PID>

# Or change port in .env
PORT=5001
```

---

### Issue 3: JWT Token Errors

**Error Message:**
```
Invalid or expired token
```

**Solutions:**
1. **Clear Browser Storage**
   - Open DevTools (F12)
   - Application → Local Storage
   - Delete `token` and `user`
   - Refresh page and login again

2. **Check Token Expiration** (7 days)
   - Tokens expire after 7 days
   - Need to login again

3. **Verify JWT_SECRET**
   ```bash
   # In .env - must be same when server restarts
   JWT_SECRET=billing-app-secret-key-change-in-production
   ```

---

### Issue 4: CORS Error

**Error Message:**
```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Solutions:**
1. **Check Backend CORS Config**
   ```javascript
   // In server.js - verify:
   app.use(cors({
     origin: 'http://localhost:3000',
     credentials: true
   }));
   ```

2. **Restart Backend**
   ```bash
   # Stop: Ctrl+C
   npm run dev
   ```

3. **Check Frontend Proxy** (package.json)
   ```json
   "proxy": "http://localhost:5000"
   ```

---

### Issue 5: Dependencies Won't Install

**Error Message:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Use legacy dependency resolution (Node 16+)
npm install --legacy-peer-deps

# Or upgrade Node.js to latest LTS
node --version
# If < 16, upgrade from nodejs.org
```

---

### Issue 6: Database Queries Slow

**Solutions:**
1. **Add Indexes**
   ```javascript
   // In MongoDB
   db.users.createIndex({ email: 1 }, { unique: true })
   db.products.createIndex({ name: 1 })
   db.sales.createIndex({ saleDate: 1 })
   ```

2. **Check Database Size**
   ```bash
   mongosh
   > use mern-billing
   > db.stats()
   ```

3. **Monitor Network**
   - Open DevTools (F12) → Network tab
   - Check API response times

---

### Issue 7: Frontend Won't Compile

**Error Message:**
```
Failed to compile
Module not found: Can't resolve 'recharts'
```

**Solutions:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Or install specific package
npm install recharts

# Clear cache and restart
npm start -- --reset-cache
```

---

### Issue 8: Logout Doesn't Work

**Solution:**
```javascript
// Check browser DevTools → Application → Local Storage
// Should show no 'token' or 'user' after logout
// If still showing, clear manually:
localStorage.clear()
```

---

### Issue 9: Products/Sales Not Showing

**Solutions:**
1. **Check Network Tab** (DevTools → Network)
   - Verify API calls are returning 200 status
   - Check response data

2. **Check Browser Console**
   - DevTools → Console
   - Look for red error messages

3. **Verify Admin Privileges**
   - Some endpoints need Admin role
   - Check user role in Navbar

4. **Check Database**
   ```bash
   mongosh
   > use mern-billing
   > db.products.find()
   > db.sales.find()
   ```

---

### Issue 10: Password Reset Issues

**Solutions:**
1. **Direct Database Update** (not recommended)
   ```javascript
   // In MongoDB shell
   const bcryptjs = require('bcryptjs');
   const salt = await bcryptjs.genSalt(10);
   const hashedPassword = await bcryptjs.hash('newpassword123', salt);
   
   db.users.updateOne(
     { email: "user@example.com" },
     { $set: { password: hashedPassword } }
   )
   ```

2. **Create New Account**
   - Signup with new email
   - Request admin to delete old account from database

---

## Development Workflows

### Add New Product Type
1. Update Product schema in `backend/models/index.js`
2. Update serializer in frontend if needed
3. Update routes if adding new validation
4. Restart backend

### Create New Report
1. Add controller method in `backend/controllers/reportController.js`
2. Add aggregation pipeline
3. Add route in `backend/routes/reportRoutes.js`
4. Add API call in `frontend/src/services/api.js`
5. Create React component in `frontend/src/pages/`

### Change Authentication
- Tokens: Modify `generateToken` in `backend/controllers/authController.js`
- Secret: Update `JWT_SECRET` in `.env`
- Duration: Change `expiresIn` in token generation

---

## Performance Tips

### Backend Optimization
1. **Add Caching**
   ```javascript
   // Use redis for frequently accessed data
   npm install redis
   ```

2. **Database Optimization**
   - Create indexes for frequently queried fields
   - Use aggregation pipelines for complex queries

3. **API Response**
   - Implement pagination for large datasets
   - Add response compression (gzip)

### Frontend Optimization
1. **Code Splitting**
   ```javascript
   const Dashboard = lazy(() => import('./pages/Dashboard'));
   <Suspense fallback={<div>Loading...</div>}>
     <Dashboard />
   </Suspense>
   ```

2. **Lazy Load Images**
   ```javascript
   <img loading="lazy" src="..." />
   ```

3. **Memoization**
   ```javascript
   const MemoComponent = memo(Component);
   ```

---

## Production Deployment

### Backend Deployment (Heroku Example)
```bash
# Create Heroku app
heroku create mern-billing-app

# Set environment variables
heroku config:set JWT_SECRET=production-secret
heroku config:set MONGO_URI=mongodb+srv://...
heroku config:set FRONTEND_URL=https://myapp.com

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel/Netlify Example)
```bash
# Build production bundle
npm run build

# Deploy to Vercel
npm install -g vercel
vercel

# Or deploy to Netlify
netlify deploy --prod
```

### Environment Variables for Production
```env
NODE_ENV=production
JWT_SECRET=very-long-random-secret-key
MONGO_URI=mongodb+srv://production-user:password@cluster.mongodb.net/mern-billing
FRONTEND_URL=https://yourdomain.com
PORT=5000
```

---

## Testing

### API Testing with cURL
```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123"}'

# Get products (with token)
curl http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Using Postman
1. Download Postman
2. Create new collection
3. Add requests to each endpoint
4. Save tokens as variables
5. Test all functionality

---

## Debugging Tips

### Enable Verbose Logging
```javascript
// In server.js - add logging
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}
```

### Check Database Queries
```javascript
// Enable MongoDB query logging
mongoose.set('debug', true);
```

### React DevTools
- Install React DevTools browser extension
- Inspect component state and props

### Network Monitoring
1. Open DevTools (F12)
2. Go to Network tab
3. Perform actions
4. Check request/response details

---

## Getting Help

### Check Logs
```bash
# Backend logs - look in terminal output
npm run dev

# Frontend logs - DevTools Console (F12)
# Browser console errors and warnings

# MongoDB logs - if running locally
# Usually in: /data/db/mongod.log
```

### Verify Configuration
```bash
# Check backend environment
cat backend/.env

# Check if ports are available
# Port 5000 (backend)
# Port 3000 (frontend)
# Port 27017 (MongoDB)
```

### Next Steps if Still Stuck
1. Read error message carefully
2. Search error message in Google
3. Check GitHub issues
4. Post on Stack Overflow with error details
5. Contact support with:
   - Error message
   - Steps to reproduce
   - System info (OS, Node version, etc.)

---

## Reference Links

- Node.js: https://nodejs.org
- MongoDB: https://docs.mongodb.com
- Express.js: https://expressjs.com
- React: https://react.dev
- JWT: https://jwt.io
- bcryptjs: https://www.npmjs.com/package/bcryptjs
- Recharts: https://recharts.org
