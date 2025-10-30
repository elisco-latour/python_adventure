# 🚀 Deployment Guide

**Version:** 1.0
**Status:** ✅ Production Ready
**Last Updated:** October 31, 2025

---

## 🎯 Overview

This guide explains how to deploy the gamified Python course to the web so students can access it anywhere.

**Deployment Options:**
1. ⚡ **Vercel** (Recommended - easiest)
2. 🌐 **Netlify** (Alternative - also easy)
3. 🐳 **Docker** (Advanced - maximum control)
4. ☁️ **Azure App Service** (Enterprise - for organizations)

---

## 📚 Table of Contents

1. [Before You Deploy](#before-you-deploy)
2. [Vercel Deployment (Recommended)](#vercel-deployment-recommended)
3. [Netlify Deployment](#netlify-deployment)
4. [Docker Deployment](#docker-deployment)
5. [Custom Domain](#custom-domain)
6. [Monitoring & Maintenance](#monitoring--maintenance)
7. [Troubleshooting](#troubleshooting)

---

## ✅ Before You Deploy

### Pre-Deployment Checklist

- [ ] App builds without errors: `npm run build`
- [ ] App runs locally: `npm run dev`
- [ ] All features tested:
  - [ ] 3D scene renders
  - [ ] Chapters clickable
  - [ ] Lessons open
  - [ ] Quizzes work
  - [ ] Stats panel works
  - [ ] Progress saves
- [ ] Ready to share with the world!

### Final Testing

```bash
# Clean build
rm -rf dist
npm run build

# Check build output
ls -lh dist/

# Should show:
# index.html (< 5 KB)
# assets/index-*.js (~ 140 KB gzipped)
# assets/index-*.css (< 1 KB)
```

### Environment Variables (Optional)

Create a `.env.production` file (if needed):

```env
VITE_API_URL=https://your-api-endpoint.com
VITE_COURSE_TITLE=Python Mastery
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

---

## ⚡ Vercel Deployment (Recommended)

### Why Vercel?

✅ **Pros:**
- Easiest setup (3 steps)
- Free tier generous
- GitHub integration
- Automatic deployments
- No config needed
- Custom domains easy

❌ **Cons:**
- Limited to free tier for small projects
- Some advanced features paid

### Step 1: Prepare GitHub Repository

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Gamified Python course"

# Create GitHub repository at github.com
# Then:
git remote add origin https://github.com/YOUR_USERNAME/python-course.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Vercel

1. **Visit:** https://vercel.com
2. **Click:** "New Project"
3. **Select:** Your GitHub repository
4. **Framework:** Vite
5. **Build Command:** `npm run build`
6. **Output Directory:** `dist`
7. **Install Command:** `npm install`
8. **Click:** "Deploy"

**Done!** Your app is now live at:
```
https://your-project-name.vercel.app
```

### Step 3: Configure Vercel (Optional)

#### Enable analytics:
- Go to Vercel dashboard
- Settings → Analytics
- View insights

#### Set environment variables:
- Settings → Environment Variables
- Add any needed vars
- Redeploy to apply

#### Configure caching:
- Settings → Cache Control
- Usually fine with defaults

### Auto-Deploy from GitHub

```bash
# Push to GitHub
git push

# Vercel automatically builds & deploys!
# Watch: https://vercel.com/dashboard
```

### Deployment Cost

**Free tier includes:**
- ✅ Unlimited deployments
- ✅ Custom domains
- ✅ 100 GB bandwidth/month
- ✅ SSL included
- ✅ Automatic HTTPS

**Paid tier (Pro):**
- $20/month
- Advanced analytics
- Higher limits
- Support

For a course platform, **free tier is usually sufficient**.

---

## 🌐 Netlify Deployment

### Why Netlify?

✅ **Pros:**
- Very similar to Vercel
- Free tier generous
- Excellent support
- Good for static sites
- Environmental initiatives

❌ **Cons:**
- Slightly steeper learning curve
- Some features less polished

### Step 1: Prepare

Same as Vercel - push to GitHub

### Step 2: Connect Netlify

1. **Visit:** https://netlify.com
2. **Click:** "New site from Git"
3. **Choose:** GitHub (authorize)
4. **Select:** Your repository
5. **Branch:** main
6. **Build Command:** `npm run build`
7. **Publish Directory:** `dist`
8. **Click:** "Deploy"

**Live at:**
```
https://your-site-name.netlify.app
```

### Step 3: Connect Domain (Optional)

1. Settings → Domain Management
2. Add custom domain
3. Update DNS records
4. Auto HTTPS via Let's Encrypt

### Deploy Status Badge (Cool!)

Add to your README:

```markdown
[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR_BADGE_ID/deploy-status)](https://app.netlify.com/sites/your-site/deploys)
```

---

## 🐳 Docker Deployment

### Why Docker?

✅ **Pros:**
- Full control
- Deploy anywhere
- Reproducible
- Scalable

❌ **Cons:**
- More complex
- Requires server
- More maintenance

### Step 1: Create Dockerfile

Create `Dockerfile` in project root:

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Runtime stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Step 2: Create Docker Ignore

Create `.dockerignore`:

```
node_modules
npm-debug.log
dist
.git
.gitignore
README.md
.env
```

### Step 3: Build Docker Image

```bash
# Build
docker build -t python-course:1.0 .

# Verify
docker images | grep python-course
```

### Step 4: Run Locally (Test)

```bash
# Run on port 3000
docker run -p 3000:3000 python-course:1.0

# Visit: http://localhost:3000
```

### Step 5: Push to Docker Hub

```bash
# Login
docker login

# Tag
docker tag python-course:1.0 USERNAME/python-course:latest

# Push
docker push USERNAME/python-course:latest
```

### Step 6: Deploy to Server

**Using Docker Compose (Recommended):**

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  app:
    image: USERNAME/python-course:latest
    ports:
      - "80:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

**Deploy:**

```bash
# On your server
docker-compose up -d

# View logs
docker-compose logs -f
```

---

## 🌍 Custom Domain

### Option 1: Vercel + Custom Domain

1. Go to Vercel Project Settings
2. Domains → Add Domain
3. Point your domain registrar DNS to Vercel
4. DNS records to add:
   ```
   CNAME: your-project-name.vercel.app
   ```

### Option 2: Netlify + Custom Domain

1. Settings → Domain Management
2. Add Custom Domain
3. Update registrar DNS

### Option 3: DIY with Own Server

```bash
# Point domain to server IP
# On server, set up reverse proxy (nginx)

# /etc/nginx/sites-available/default
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
    }
}

# Enable SSL with certbot
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 📊 Monitoring & Maintenance

### Monitoring Deployment

**Vercel Dashboard:**
- View deployments
- Check build logs
- Monitor performance
- See bandwidth usage

**Netlify Dashboard:**
- Similar features
- Good analytics
- Deploy previews

### Check Performance

**Google PageSpeed Insights:**
```
https://pagespeed.web.dev/?url=YOUR_DEPLOYED_URL
```

**Expected Scores:**
- Performance: 90+ ⚡
- Accessibility: 90+ ♿
- Best Practices: 95+ ✅
- SEO: 90+ 🔍

### Monitor Errors

**Browser Console Errors:**
```javascript
// Add error tracking (optional)
window.addEventListener('error', (event) => {
  console.error('Error:', event.error)
  // Could send to monitoring service
})
```

### Automated Backups

**localStorage is local** - each browser has its own data:
```
No server-side database = no backups needed
Students' progress is safe in their browsers
```

To add cloud backup (advanced):
- Add backend server
- Sync progress to database
- See TECHNICAL_GUIDE.md

### Update/Redeploy

**Vercel (Automatic):**
```bash
git push  # Automatically deploys!
```

**Netlify (Automatic):**
```bash
git push  # Automatically deploys!
```

**Docker (Manual):**
```bash
# Build new image
docker build -t python-course:2.0 .

# Push
docker push USERNAME/python-course:2.0

# On server
docker pull USERNAME/python-course:2.0
docker-compose down
docker-compose up -d
```

---

## 🐛 Troubleshooting

### "Build Failed"

**Common Causes:**
```bash
# TypeScript errors
npm run build  # Check output

# Missing dependencies
npm install

# Cache issue
rm -rf node_modules dist
npm install
npm run build
```

### "Page Blank/White Screen"

**Check:**
1. Open browser console (F12)
2. Look for red errors
3. Check Network tab for failed requests
4. Try hard refresh (Ctrl+Shift+R)

### "3D Scene Not Rendering"

**Possible Issues:**
- WebGL not supported
- Try different browser
- Check GPU requirements
- Disable extensions/plugins

### "Progress Not Saving"

**Causes:**
- localStorage disabled in browser
- Private/Incognito mode
- Browser storage quota full
- Try a different browser

**Solution:**
1. Check browser console
2. Enable localStorage
3. Clear some data
4. Try regular (non-private) mode

### "Can't Connect to Deployed Site"

**Check:**
```bash
# Is deployment complete?
Vercel/Netlify dashboard → check build status

# DNS propagation?
# Wait 24 hours for DNS changes

# Is firewall blocking?
curl https://your-domain.com

# Check HTTPS certificate
# Should be valid and not expired
```

### "Slow Performance"

**Optimize:**
1. Check bundle size: `npm run build`
2. Enable compression (usually default)
3. Add caching headers
4. Use CDN (Vercel/Netlify do this)

---

## 📈 Advanced Deployment

### Environment-Specific Configs

```typescript
// src/config.ts
const config = {
  production: {
    storageKey: 'python-course-prod',
    analyticsEnabled: true
  },
  development: {
    storageKey: 'python-course-dev',
    analyticsEnabled: false
  }
}

export const getConfig = () => 
  config[import.meta.env.MODE as 'production' | 'development']
```

### Analytics Setup

```bash
# Add Vercel Analytics (free)
npm install @vercel/analytics

# In main.ts
import { inject } from '@vercel/analytics'
inject()
```

### Error Tracking

```bash
# Add Sentry for error monitoring
npm install @sentry/browser

# In main.ts
import * as Sentry from "@sentry/browser"
Sentry.init({
  dsn: "YOUR_SENTRY_URL",
  environment: "production"
})
```

### Performance Monitoring

```bash
# Add Web Vitals
npm install web-vitals

# Track Core Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

getCLS(console.log)
getFID(console.log)
getFCP(console.log)
getLCP(console.log)
getTTFB(console.log)
```

---

## ✅ Post-Deployment Checklist

After deploying:

- [ ] Site loads at your URL
- [ ] 3D scene renders correctly
- [ ] Can complete a chapter
- [ ] Progress saves (check localStorage)
- [ ] Stats panel works
- [ ] Achievements display
- [ ] Works on mobile
- [ ] Try different browsers
- [ ] Test on different devices
- [ ] Share link with first students!

---

## 🎓 What to Tell Your Students

```
Dear Students,

You now have access to the gamified Python course!

🌐 Visit: https://your-deployed-url.com
🔖 Bookmark this page for easy access

No login needed - your progress is saved locally in your browser.

Start with Chapter 1 and progress through the 10 chapters.
Complete quizzes, copy code examples, and earn achievements!

Good luck, and happy learning! 🚀

Questions? See the guides or ask your teacher.
```

---

## 💡 Scaling Up (Future)

**If you want to add:**
- User authentication
- Server-side progress storage
- Leaderboards
- Social features
- Mobile apps
- Multiple courses

See TECHNICAL_GUIDE.md for architecture notes.

---

## 📞 Support

### Vercel Help
- Docs: https://vercel.com/docs
- Status: https://www.vercel-status.com
- Support: https://vercel.com/support

### Netlify Help
- Docs: https://docs.netlify.com
- Community: https://community.netlify.com
- Support: https://netlify.com/support

### Docker Help
- Docs: https://docs.docker.com
- Hub: https://hub.docker.com

---

## 🎉 Congratulations!

You've deployed your course to the web! 🚀

Students can now:
- ✅ Access from anywhere
- ✅ Use on any device
- ✅ Learn at their own pace
- ✅ See their progress
- ✅ Earn achievements

**What's next?**
1. Share the link with students
2. Monitor their progress
3. Celebrate their achievements
4. Iterate based on feedback

---

**Created:** October 31, 2025
**Status:** ✅ Production Ready
**Questions?** See other guides
