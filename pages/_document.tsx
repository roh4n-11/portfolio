import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* SEO Meta Tags */}
        <meta name="description" content="Premium personal portfolio website showcasing my work, skills, and experience" />
        <meta name="keywords" content="portfolio, developer, designer, web development, full stack" />
        <meta name="author" content="Makwana Rohan" />
        
        {/* OpenGraph Meta Tags */}
        <meta property="og:title" content="Makwana Rohan - Full Stack Developer" />
        <meta property="og:description" content="Premium personal portfolio website showcasing my work, skills, and experience" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/og-image.jpg" />
        <meta property="og:url" content="https://yourportfolio.com" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Makwana Rohan - Full Stack Developer" />
        <meta name="twitter:description" content="Premium personal portfolio website" />
        <meta name="twitter:image" content="/og-image.jpg" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        
        {/* Premium Fonts - Apple Style */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        
        {/* Apple-like Meta Tags */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#000000" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
