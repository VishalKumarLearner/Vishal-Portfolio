# Deployment Guide

This guide will walk you through deploying your portfolio website to GitHub Pages.

## Prerequisites

- Git installed on your machine
- A GitHub account
- Node.js and npm installed

## Step 1: Initialize Git Repository

```bash
cd "/Users/vishalkumar/Desktop/Vishal's Portfolio"
git init
```

## Step 2: Create GitHub Repository

1. Go to https://github.com
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name it: `Vishal-Portfolio`
5. DO NOT initialize with README (we already have files)
6. Click "Create repository"

## Step 3: Update vite.config.js

Make sure the `base` property in `vite.config.js` matches your repository name:

```javascript
base: '/Vishal-Portfolio/',
```

## Step 4: Add Files to Git

```bash
git add .
git commit -m "Initial commit: Complete portfolio website"
```

## Step 5: Link to GitHub and Push

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git branch -M main
git remote add origin https://github.com/VishalKumarLearner/Vishal-Portfolio.git
git push -u origin main
```

## Step 6: Configure GitHub Pages

### Option A: Using GitHub Actions (Recommended)

The `.github/workflows/deploy.yml` file is already configured. Just enable GitHub Pages:

1. Go to your repository on GitHub
2. Click "Settings"
3. Scroll to "Pages" in the left sidebar
4. Under "Source", select "GitHub Actions"
5. The workflow will automatically deploy on every push to main

### Option B: Manual Deployment

If you prefer manual deployment:

1. Install gh-pages package (already in package.json)
2. Run: `npm run deploy`
3. Go to repository Settings > Pages
4. Select `gh-pages` branch as source
5. Click Save

## Step 7: Access Your Website

Your website will be available at:
```
https://vishalkumarlearner.github.io/Vishal-Portfolio/
```

## Updating Your Portfolio

To update your portfolio:

1. Make your changes
2. Commit and push:
   ```bash
   git add .
   git commit -m "Update: description of changes"
   git push
   ```
3. GitHub Actions will automatically rebuild and deploy

## Custom Domain (Optional)

To use a custom domain:

1. Add a `CNAME` file in the `public` folder with your domain
2. Configure DNS settings with your domain provider
3. In GitHub Settings > Pages, add your custom domain
4. Enable "Enforce HTTPS"

## Troubleshooting

### Build Fails
- Check Node.js version (should be 18+)
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Try building locally: `npm run build`

### Assets Not Loading
- Verify `base` in `vite.config.js` matches repo name
- Check that paths in code use relative paths

### 404 Errors
- Make sure GitHub Pages is enabled
- Verify the correct branch is selected
- Check that index.html exists in the deployed files

### Changes Not Reflecting
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Wait a few minutes for GitHub Pages to update
- Check GitHub Actions tab for deployment status

## Important Notes

1. **Resume File**: Add your resume PDF to the `public` folder named `resume.pdf`
2. **Profile Image**: Add your profile image to `public` folder if needed
3. **OG Image**: Add `og-image.jpg` to `public` folder for social media previews
4. **Repository Name**: If you change the repository name, update `vite.config.js`

## Local Development

To run locally:

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Building for Production

To create a production build:

```bash
npm run build
```

Test the production build:

```bash
npm run preview
```

## Support

If you encounter issues:
- Check the GitHub Actions logs
- Verify all dependencies are installed
- Ensure Node.js version is 18 or higher
- Review Vite documentation: https://vitejs.dev

---

Your portfolio is now live and ready to impress recruiters! 🚀
