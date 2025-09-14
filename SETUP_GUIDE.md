# 🚀 Quick Setup Guide

## Step-by-Step Instructions

### 1. Prerequisites
Make sure you have installed:
- **Node.js** (v14 or higher) - Download from nodejs.org
- **MongoDB** - Either install locally or use MongoDB Atlas (cloud)

### 2. Extract Project
- Extract the zip file to your desired location
- You should see `backend` and `frontend` folders

### 3. Setup Backend
Open terminal/command prompt and run:

```bash
cd backend
npm install
npm run dev
```

**Success indicators:**
```
🎬 Movie Review Platform Backend
🚀 Server running on port 5000
✅ MongoDB Connected
🔍 Health: http://localhost:5000/api/health
```

### 4. Setup Frontend
Open a NEW terminal window and run:

```bash
cd frontend  
npm install
npm start
```

**Browser should automatically open:** http://localhost:3000

### 5. Test the Application
1. Visit http://localhost:3000
2. Click "Sign Up" to create an account
3. Fill in username, email, password
4. Click "Create Account"
5. You should be redirected to the homepage
6. Browse the featured movies section

## 🐛 Common Issues

### Issue: MongoDB Connection Failed
**Solutions:**
1. **Local MongoDB**: Download and install from mongodb.com
2. **MongoDB Atlas** (Recommended for beginners):
   - Go to https://cloud.mongodb.com
   - Create free account
   - Create a cluster
   - Get connection string
   - Update `MONGODB_URI` in `backend/.env`

### Issue: "npm install" fails
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and try again
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 5000 already in use
**Solution:**
```bash
# Check what's using port 5000
lsof -i :5000

# Kill the process or change port in backend/.env
PORT=5001
```

### Issue: Frontend shows connection errors
**Solution:**
- Make sure backend is running on port 5000
- Check backend terminal for errors
- Verify API health: http://localhost:5000/api/health

## ✅ Success Checklist

Your setup is complete when:
- [ ] Backend shows "Server running on port 5000"  
- [ ] Backend shows "MongoDB Connected"
- [ ] Frontend opens at http://localhost:3000
- [ ] You can create a new account
- [ ] You can login successfully
- [ ] Home page shows "Welcome to CineReview"

## 🎯 What's Next?

Once everything is running:
1. **Explore the interface** - Clean, professional design
2. **Test authentication** - Register and login functionality
3. **Check responsiveness** - Test on mobile/tablet view
4. **Browse code** - Well-organized, production-ready structure
5. **Extend features** - Add your own improvements

## 💡 Pro Tips

- Keep both terminal windows open while developing
- Use `Ctrl+C` to stop servers when done
- Check browser console for any JavaScript errors
- Backend API is accessible at http://localhost:5000/api

## 🆘 Still Need Help?

1. Check both terminal windows for error messages
2. Verify Node.js version: `node --version`
3. Ensure MongoDB is running
4. Try restarting both servers
5. Check firewall/antivirus isn't blocking ports

**Your movie review platform should now be running perfectly!** 🎬✨
