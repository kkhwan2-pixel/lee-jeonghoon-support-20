# Quick Start Guide

## 🚀 Setup in 3 Steps

### 1. Install Node.js
Download and install from: **https://nodejs.org/**
- Choose the LTS (Long Term Support) version
- Windows installer will set up everything automatically

### 2. Install Dependencies
Open PowerShell or Command Prompt in the project folder:
```bash
cd "c:\Users\user\Desktop\kkh\후원회페이지2"
npm install
```
⏱️ This will take 2-3 minutes

### 3. Run Development Server
```bash
npm run dev
```

🌐 Open in browser: **http://localhost:3000**

---

## 🎯 What to Test First

1. **Particle Background** - Move your mouse, particles should avoid it
2. **Scroll Smoothly** - Use mouse wheel, should feel smooth and eased
3. **Click "후원하기"** - Should scroll to donation section
4. **Click Copy Button** - Account number should copy to clipboard
5. **Hover Over Profile Photo** - Should tilt in 3D
6. **Scroll Through All Sections** - Each should animate in

---

## 📋 Full Testing Guide

See [TESTING.md](./TESTING.md) for complete checklist

---

## ⚡ Quick Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Type checking
npm run type-check
```

---

## 🐛 Troubleshooting

### "npm is not recognized"
- Node.js is not installed. Download from nodejs.org

### Port 3000 already in use
```bash
# Use different port
npx next dev -p 3001
```

### Animations not working
- Make sure all dependencies installed: `npm install`
- Clear browser cache and reload

---

## 📞 Need Help?

Check these in order:
1. Read error message in terminal
2. Check [TESTING.md](./TESTING.md)
3. Check [README.md](./README.md)
