# 🚀 Quick Start Guide

Get your portfolio running in 5 minutes!

## Step 1: Install Dependencies

```bash
cd "/Users/vishalkumar/Desktop/Vishal's Portfolio"
npm install
```

## Step 2: Add Your Resume

Place your resume PDF in the public folder:
```bash
cp /path/to/your/resume.pdf public/resume.pdf
```

## Step 3: Start Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

## Step 4: Customize Content

### Update Personal Info
Open these files and update with your information:
- `src/components/Hero.jsx` - Name, title, stats
- `src/components/About.jsx` - Your story, achievements
- `src/components/Experience.jsx` - Work history
- `src/components/Contact.jsx` - Contact details

### Update Colors (Optional)
Edit `tailwind.config.js` to change color scheme

## Step 5: Deploy to GitHub Pages

### Quick Deploy
```bash
# Initialize git
git init
git add .
git commit -m "Initial commit: Portfolio website"

# Create GitHub repo and push
git branch -M main
git remote add origin https://github.com/VishalKumarLearner/Vishal-Portfolio.git
git push -u origin main
```

### Enable GitHub Pages
1. Go to repo Settings → Pages
2. Select "GitHub Actions" as source
3. Wait for deployment (2-3 minutes)

Your site will be live at:
```
https://vishalkumarlearner.github.io/Vishal-Portfolio/
```

## 🎉 That's It!

Your portfolio is now live!

### Next Steps
- ✅ Update meta tags in `index.html`
- ✅ Add profile image to `public/profile.jpg`
- ✅ Add OG image to `public/og-image.jpg`
- ✅ Test on mobile devices
- ✅ Share with the world!

## Need Help?

Check:
- [README.md](./README.md) - Full documentation
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Detailed deployment guide
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Development guide

---

**Happy Coding! 🚀**
