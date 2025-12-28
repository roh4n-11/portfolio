# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## ✏️ Quick Customization Checklist

Before deploying, make sure to update:

- [ ] **Hero Section**: Your name and title (`components/Hero.tsx`)
- [ ] **About Section**: Your bio and profile image (`components/About.tsx`)
- [ ] **Skills**: Your technical skills (`components/Skills.tsx`)
- [ ] **Projects**: Your project portfolio (`components/Projects.tsx`)
- [ ] **Experience**: Your work history (`components/Experience.tsx`)
- [ ] **Contact**: Your email and social links (`components/Contact.tsx`)
- [ ] **SEO**: Meta tags and OpenGraph image (`pages/_document.tsx`)
- [ ] **Favicon**: Add `favicon.ico` to `/public` folder
- [ ] **OG Image**: Add `og-image.jpg` to `/public` folder (1200x630px recommended)

## 🎨 Enable Liquid Cursor (Optional)

To enable the liquid cursor effect, uncomment line 25 in `pages/index.tsx`:

```tsx
<LiquidCursor />
```

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

1. Push to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Deploy automatically!

---

**Need help?** Check the full [README.md](./README.md) for detailed documentation.

