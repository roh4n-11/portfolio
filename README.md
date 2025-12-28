# Premium Personal Portfolio Website

A fully responsive, premium personal portfolio website with Apple-inspired design, featuring glassmorphism effects, smooth animations, and a modern UI.

## ✨ Features

- **Glassmorphism Design**: Beautiful glass-like UI components with blur and reflection effects
- **Dark/Light Mode**: Seamless theme switching with persistent preferences
- **Smooth Animations**: GSAP and Framer Motion powered animations
- **Liquid Cursor Effect**: Interactive canvas-based cursor distortion
- **Responsive Design**: Fully responsive across all devices
- **Premium Typography**: Apple-style typography and spacing
- **SEO Optimized**: Complete meta tags and OpenGraph support
- **Micro-animations**: Scroll-triggered fade-ins, slides, and parallax effects

## 🚀 Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **GSAP** - Advanced animations
- **Lucide React** - Icon library

## 📦 Installation

1. **Clone or download the project**

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
premium-portfolio/
├── components/          # Reusable React components
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── GlassButton.tsx
│   ├── Glassmorphism.tsx
│   ├── Hero.tsx
│   ├── LiquidCursor.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   └── Skills.tsx
├── hooks/              # Custom React hooks
│   ├── useLiquidCursor.ts
│   ├── useScrollAnimation.ts
│   └── useTheme.ts
├── pages/              # Next.js pages
│   ├── _app.tsx
│   ├── _document.tsx
│   └── index.tsx
├── public/             # Static assets
├── styles/             # Global styles
│   └── globals.css
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** (`components/Hero.tsx`)
   - Change name: Line 45 - `Your Name`
   - Change title: Line 50 - `Full Stack Developer & Creative Designer`

2. **About Section** (`components/About.tsx`)
   - Update profile image: Replace placeholder with your image
   - Update bio text: Lines 35-45

3. **Skills Section** (`components/Skills.tsx`)
   - Modify skill categories and technologies

4. **Projects Section** (`components/Projects.tsx`)
   - Update project data array with your projects

5. **Experience Section** (`components/Experience.tsx`)
   - Update experience timeline with your work history

6. **Contact Section** (`components/Contact.tsx`)
   - Update email: Line 30
   - Update social media links: Lines 48-52

7. **SEO Meta Tags** (`pages/_document.tsx`)
   - Update all meta tags with your information
   - Add your OpenGraph image to `/public/og-image.jpg`

### Theme Customization

Edit `tailwind.config.js` to customize colors, spacing, and animations.

Edit `styles/globals.css` to modify glass effects, reflections, and animations.

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with default settings

### Other Platforms

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📝 Notes

- The liquid cursor effect is commented out by default in `pages/index.tsx`. Uncomment line 25 to enable it.
- Replace placeholder images with your actual images
- Update all placeholder text with your personal information
- Configure your email service for the contact form (currently uses console.log)
- Add your OpenGraph preview image to `/public/og-image.jpg`

## 🎯 Performance Tips

- Optimize images before adding them
- Use Next.js Image component for better performance
- Consider lazy loading for heavy components
- Monitor bundle size with `npm run build`

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

- Design inspired by Apple's design language
- Icons by [Lucide](https://lucide.dev)
- Animations powered by [Framer Motion](https://www.framer.com/motion/) and [GSAP](https://greensock.com/gsap/)

---

**Made with ❤️ using Next.js and TailwindCSS**

