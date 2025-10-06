export const nextjsTutorialData = {
  name: "Next.js",
  icon: "fas fa-cube",
  color: "nextjs",
  concepts: [
    {
      id: "installation",
      title: "Installation & Setup",
      what: "Next.js is a React-based framework that requires Node.js and npm. You can create a new Next.js application using the official create-next-app tool.",
      why: "Next.js provides a complete development environment with features like server-side rendering, automatic code splitting, and optimized performance out of the box.",
      how: "Use npx to create a new Next.js application without installing anything globally. Navigate to your project directory and run the development server.",
      example: `# Create a new Next.js application
npx create-next-app@latest my-nextjs-app

# Navigate to your project directory
cd my-nextjs-app

# Start the development server
npm run dev

# Your application will be available at http://localhost:3000

# Build for production
npm run build

# Start production server
npm start`
    },
    {
      id: "pages",
      title: "Pages and Routing",
      what: "Next.js uses a file-system based router built on the concept of pages. Each file in the <code>pages</code> directory becomes a route.",
      why: "This convention-based routing system eliminates the need for complex routing configuration and makes your application structure intuitive.",
      how: "Create a file in the <code>pages</code> directory. The file name determines the route. For dynamic routes, use square brackets like <code>[id].js</code>.",
      example: `// pages/index.js
export default function Home() {
  return (
    <div>
      <h1>Welcome to Next.js!</h1>
      <p>This is the home page.</p>
    </div>
  );
}

// pages/about.js
export default function About() {
  return (
    <div>
      <h1>About Page</h1>
    </div>
  );
}`
    },
    {
      id: "components",
      title: "Components",
      what: "Components are the building blocks of Next.js applications. They can be functional or class-based, but functional components with hooks are preferred.",
      why: "Components promote reusability, maintainability, and separation of concerns in your application.",
      how: "Create reusable components in a <code>components</code> directory and import them into your pages.",
      example: `// components/Header.js
import Link from 'next/link';

export default function Header() {
  return (
    <header style={{ padding: '1rem', backgroundColor: '#f0f0f0' }}>
      <nav>
        <Link href="/">Home</Link> | 
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}

// pages/index.js
import Header from '../components/Header';

export default function Home() {
  return (
    <div>
      <Header />
      <main>
        <h1>Home Page</h1>
      </main>
    </div>
  );
}`
    },
    {
      id: "styling",
      title: "Styling Components",
      what: "Next.js supports multiple ways to style your components, including CSS modules, global CSS, styled-jsx, and CSS-in-JS libraries.",
      why: "Proper styling is essential for creating visually appealing and responsive user interfaces.",
      how: "Use CSS modules for component-scoped styles, global CSS for application-wide styles, or integrate with CSS-in-JS libraries like styled-components.",
      example: `// styles/Home.module.css
.container {
  min-height: 100vh;
  padding: 0 0.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.title {
  margin: 0;
  line-height: 1.15;
  font-size: 4rem;
}

// pages/index.js
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        Welcome to Next.js!
      </h1>
    </div>
  );
}

// Global CSS (styles/globals.css)
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto;
  padding: 0;
  margin: 0;
}

// pages/_app.js
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default MyApp;`
    },
    {
      id: "assets",
      title: "Working with Assets",
      what: "Next.js provides built-in support for serving static assets like images, fonts, and other files from the public directory.",
      why: "Static assets are essential for creating rich web applications with images, icons, and custom fonts.",
      how: "Place static assets in the public directory. Reference them in your code with absolute paths. Use the next/image component for optimized image loading.",
      example: `// Place images in public/images/
// Reference them with absolute paths
import Image from 'next/image';

export default function Home() {
  return (
    <div>
      {/* Regular img tag */}
      <img src="/images/logo.png" alt="Logo" width="100" height="100" />
      
      {/* Optimized Image component */}
      <Image
        src="/images/profile.jpg"
        alt="Profile"
        width={400}
        height={400}
        layout="responsive"
      />
      
      {/* Using public fonts */}
      <style jsx global>{\`
        @font-face {
          font-family: 'CustomFont';
          src: url('/fonts/custom-font.woff2') format('woff2');
        }
      \`}</style>
    </div>
  );
}`
    },
    {
      id: "data-fetching",
      title: "Data Fetching Methods",
      what: "Next.js provides multiple methods for fetching data: getStaticProps, getStaticPaths, and getServerSideProps.",
      why: "Data fetching is essential for creating dynamic applications that display content from databases, APIs, or other sources.",
      how: "Use getStaticProps for static generation, getStaticPaths for dynamic routes with static generation, and getServerSideProps for server-side rendering.",
      example: `// pages/posts/[id].js
export default function Post({ post }) {
  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}

// Fetch data at build time
export async function getStaticProps({ params }) {
  const res = await fetch(\`https://api.example.com/posts/\${params.id}\`);
  const post = await res.json();

  return {
    props: {
      post,
    },
  };
}

// Specify dynamic routes to pre-render
export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  const paths = posts.map((post) => ({
    params: { id: post.id.toString() },
  }));

  return { paths, fallback: false };
}

// For server-side rendering (fetches on every request)
export async function getServerSideProps(context) {
  const res = await fetch(\`https://api.example.com/posts/\${context.params.id}\`);
  const post = await res.json();

  return {
    props: {
      post,
    },
  };
}`
    },
    {
      id: "api-routes",
      title: "API Routes",
      what: "API routes provide a straightforward way to create API endpoints within your Next.js application.",
      why: "API routes allow you to build backend functionality alongside your frontend, making it easier to create full-stack applications.",
      how: "Create API routes by adding files to the pages/api directory. These files export a default function that handles requests.",
      example: `// pages/api/hello.js
export default function handler(req, res) {
  res.status(200).json({ name: 'John Doe' });
}

// pages/api/users/[id].js
export default function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    // Fetch user by ID
    res.status(200).json({ id, name: \`User \${id}\` });
  } else if (req.method === 'PUT') {
    // Update user
    res.status(200).json({ id, updated: true });
  } else {
    res.setHeader('Allow', ['GET', 'PUT']);
    res.status(405).end(\`Method \${req.method} Not Allowed\`);
  }
}

// Calling the API from a component
export default function User({ user }) {
  const [userData, setUserData] = useState(user);

  const updateUser = async () => {
    const res = await fetch('/api/users/1', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: 'Updated Name' }),
    });
    const updatedUser = await res.json();
    setUserData(updatedUser);
  };

  return (
    <div>
      <h1>{userData.name}</h1>
      <button onClick={updateUser}>Update User</button>
    </div>
  );
}`
    },
    {
      id: "i18n",
      title: "Internationalization",
      what: "Internationalization (i18n) is the process of designing and developing applications that can be adapted to various languages and regions without engineering changes.",
      why: "Internationalization is essential for reaching a global audience and providing a localized user experience. Next.js provides built-in support for internationalized routing and localized content.",
      how: "Configure internationalized routing in next.config.js. Create locale-specific content in separate directories or files. Use libraries like next-i18next for advanced translation management.",
      example: `// next.config.js
module.exports = {
  i18n: {
    locales: ['en', 'es', 'fr'],
    defaultLocale: 'en',
  },
};

// pages/index.js
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function HomePage() {
  const router = useRouter();
  const { locale, locales, defaultLocale } = router;
  
  const switchToLocale = (newLocale) => {
    const { pathname, query } = router;
    router.push({ pathname, query }, undefined, { locale: newLocale });
  };
  
  return (
    <div>
      <h1>{locale === 'en' ? 'Welcome' : locale === 'es' ? 'Bienvenido' : 'Bienvenue'}</h1>
      <p>Current locale: {locale}</p>
      
      <div>
        <button onClick={() => switchToLocale('en')}>English</button>
        <button onClick={() => switchToLocale('es')}>Espa\u00f1ol</button>
        <button onClick={() => switchToLocale('fr')}>Fran\u00e7ais</button>
      </div>
      
      <nav>
        <Link href="/about">
          <a>{locale === 'en' ? 'About' : locale === 'es' ? 'Acerca de' : 'À propos'}</a>
        </Link>
      </nav>
    </div>
  );
}

// Using next-i18next for advanced translation management
// lib/i18n.js
import { appWithTranslation } from 'next-i18next';

const MyApp = ({ Component, pageProps }) => <Component {...pageProps} />;

export default appWithTranslation(MyApp);

// public/locales/en/common.json
// {
//   "welcome": "Welcome",
//   "about": "About us"
// }

// public/locales/es/common.json
// {
//   "welcome": "Bienvenido",
//   "about": "Acerca de nosotros"
// }

// pages/index.js (with next-i18next)
// import { useTranslation } from 'next-i18next';
// import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
//
// export default function HomePage() {
//   const { t } = useTranslation('common');
//   
//   return (
//     <div>
//       <h1>{t('welcome')}</h1>
//     </div>
//   );
// }
//
// export async function getStaticProps({ locale }) {
//   return {
//     props: {
//       ...await serverSideTranslations(locale, ['common']),
//     },
//   };
// }`
    },
    {
      id: "analytics",
      title: "Analytics and Monitoring",
      what: "Analytics and monitoring tools help you understand user behavior, track performance metrics, and identify issues in your Next.js applications.",
      why: "Monitoring application performance and user interactions is crucial for optimizing user experience, identifying bottlenecks, and making data-driven decisions.",
      how: "Integrate analytics services like Google Analytics, Vercel Analytics, or third-party tools. Use monitoring solutions like Sentry for error tracking and Lighthouse for performance auditing.",
      example: `// Using Vercel Analytics (official solution for Vercel deployments)
// pages/_app.js
import { Analytics } from '@vercel/analytics/react';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}

export default MyApp;

// Custom Google Analytics implementation
// pages/_app.js
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import * as gtag from '../lib/gtag';

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  
  useEffect(() => {
    const handleRouteChange = (url) => {
      gtag.pageview(url);
    };
    
    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);
  
  return <Component {...pageProps} />;
}

export default MyApp;

// lib/gtag.js
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

// Log the pageview with their URL
export const pageview = (url) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  });
};

// Log specific events
export const event = ({ action, category, label, value }) => {
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// Error monitoring with Sentry
// lib/sentry.js
import * as Sentry from '@sentry/nextjs';

export const initSentry = () => {
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    Sentry.init({
      dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
      tracesSampleRate: 1.0,
    });
  }
};

// pages/_app.js
import { initSentry } from '../lib/sentry';

initSentry();

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default MyApp;

// Custom web vitals reporting
// pages/_app.js
import { useReportWebVitals } from 'next/web-vitals';

function MyApp({ Component, pageProps }) {
  useReportWebVitals((metric) => {
    console.log(metric);
    // Send to analytics service
    // Example: ga('send', 'event', {
    //   eventCategory: metric.name,
    //   eventAction: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value).toString(),
    //   eventLabel: metric.id,
    //   nonInteraction: true,
    // });
  });
  
  return <Component {...pageProps} />;
}

export default MyApp;`
    },
    {
      id: "dynamic-routes",
      title: "Dynamic Routes",
      what: "Dynamic routes allow you to create pages that match a pattern, such as user profiles, product pages, or blog posts, without having to create a file for each individual page.",
      why: "Dynamic routes are essential for creating scalable applications that can handle a large number of similar pages without manually creating each one.",
      how: "Create files with square brackets in the pages directory to define dynamic segments. Use getStaticPaths for static generation or getServerSideProps for server-side rendering.",
      example: `// pages/posts/[id].js
import { useRouter } from 'next/router';

export default function Post({ post }) {
  const router = useRouter();
  
  // Handle fallback loading state
  if (router.isFallback) {
    return <div>Loading...</div>;
  }
  
  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}

// Pre-render all posts at build time
export async function getStaticPaths() {
  // Fetch all post IDs from your data source
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();
  
  // Get the paths we want to pre-render based on posts
  const paths = posts.map((post) => ({
    params: { id: post.id.toString() },
  }));
  
  // We'll pre-render only these paths at build time.
  // { fallback: false } means other routes should 404.
  return { paths, fallback: true };
}

// Fetch data for each individual post
export async function getStaticProps({ params }) {
  // params contains the post \`id\`.
  // If the route is like /posts/1, then params.id is 1
  const res = await fetch(\`https://api.example.com/posts/\${params.id}\`);
  const post = await res.json();
  
  // Pass post data to the page via props
  return { props: { post } };
}

// Catch-all routes
// pages/docs/[...slug].js
export default function Doc({ doc }) {
  return (
    <div>
      <h1>{doc.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: doc.content }} />
    </div>
  );
}

// Optional catch-all routes
// pages/shop/[[...slug]].js
export default function Shop({ products, category }) {
  if (!category) {
    return <div>All Products</div>;
  }
  
  return (
    <div>
      <h1>{category.name}</h1>
      <ul>
        {products.map(product => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}`
    },
    {
      id: "seo",
      title: "SEO and Metadata",
      what: "Search Engine Optimization (SEO) involves techniques to improve your website's visibility in search engine results. Metadata provides information about your pages to search engines and social media platforms.",
      why: "Good SEO practices help your content reach more users through search engines. Proper metadata ensures your content looks good when shared on social media.",
      how: "Use Next.js Head component to add metadata to your pages. Implement structured data, meta tags, and sitemaps. Use next-seo or similar libraries for advanced SEO management.",
      example: `// pages/index.js
import Head from 'next/head';

export default function Home() {
  return (
    <div>
      <Head>
        <title>My Website - Home</title>
        <meta name="description" content="Welcome to my website. This is the home page." />
        <meta name="keywords" content="website, home, example" />
        <meta name="author" content="Your Name" />
        
        {/* Open Graph meta tags for social sharing */}
        <meta property="og:title" content="My Website - Home" />
        <meta property="og:description" content="Welcome to my website. This is the home page." />
        <meta property="og:image" content="/images/og-image.jpg" />
        <meta property="og:url" content="https://example.com" />
        
        {/* Twitter meta tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="My Website - Home" />
        <meta name="twitter:description" content="Welcome to my website. This is the home page." />
        <meta name="twitter:image" content="/images/twitter-image.jpg" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://example.com" />
      </Head>
      
      <main>
        <h1>Welcome to My Website</h1>
        <p>This is the home page content.</p>
      </main>
    </div>
  );
}

// Using next-seo library
// pages/about.js
import { NextSeo } from 'next-seo';

export default function About() {
  return (
    <>
      <NextSeo
        title="About Us"
        description="Learn more about our company and mission."
        canonical="https://example.com/about"
        openGraph={
          {
            url: 'https://example.com/about',
            title: 'About Us',
            description: 'Learn more about our company and mission.',
            images: [
              {
                url: '/images/about-og.jpg',
                width: 800,
                height: 600,
                alt: 'About Us',
              },
            ],
            site_name: 'My Website',
          }
        }
      />
      <main>
        <h1>About Us</h1>
        <p>Company information...</p>
      </main>
    </>
  );
}

// Creating a sitemap
// pages/sitemap.xml.js
export async function getServerSideProps({ res }) {
  const baseUrl = 'https://example.com';
  
  // Fetch all pages that should be included in the sitemap
  const staticPages = ['/', '/about', '/contact'];
  
  const resPosts = await fetch('https://api.example.com/posts');
  const posts = await resPosts.json();
  
  const sitemap = \`<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      \${staticPages.map((url) => {
        return \`
          <url>
            <loc>\${baseUrl}\${url}</loc>
            <lastmod>\${new Date().toISOString()}</lastmod>
            <changefreq>monthly</changefreq>
            <priority>1.0</priority>
          </url>
        \`;
      }).join('')}
      \${posts.map(({ id, updatedAt }) => {
        return \`
          <url>
            <loc>\${baseUrl}/posts/\${id}</loc>
            <lastmod>\${new Date(updatedAt).toISOString()}</lastmod>
            <changefreq>weekly</changefreq>
            <priority>0.8</priority>
          </url>
        \`;
      }).join('')}\n    </urlset>\n  \`;
  
  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();
  
  return {
    props: {},
  };
}

export default function Sitemap() {
  return null;
}`
    },
    {
      id: "custom-server",
      title: "Custom Server Implementation",
      what: "Next.js can be customized to run with a custom server implementation using Node.js frameworks like Express, Koa, or Hapi instead of the default server.",
      why: "Custom servers provide more control over the server-side behavior, allowing you to add middleware, custom routing, proxying, and other server-specific functionality.",
      how: "Create a custom server file (e.g., server.js) and use Next.js as a middleware. Configure your package.json to run the custom server instead of next start.",
      example: `// server.js (Express implementation)
const express = require('express');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();
  
  // Custom middleware
  server.use((req, res, next) => {
    console.log('Request received:', req.url);
    next();
  });
  
  // Custom routes
  server.get('/a', (req, res) => {
    return app.render(req, res, '/b', Object.assign({}, req.params, {
      name: 'a'
    }));
  });
  
  server.get('/b/:id', (req, res) => {
    return app.render(req, res, '/b', Object.assign({}, req.params, {
      id: req.params.id
    }));
  });
  
  // Proxy requests
  server.get('/api/:path*', (req, res) => {
    // Proxy to another server
    // You can use libraries like http-proxy-middleware
  });
  
  // Handle all other requests with Next.js
  server.all('*', (req, res) => {
    return handle(req, res);
  });
  
  const port = process.env.PORT || 3000;
  server.listen(port, (err) => {
    if (err) throw err;
    console.log("> Ready on http://localhost:" + port);
  });
});

// package.json
// {
//   "scripts": {
//     "dev": "node server.js",
//     "build": "next build",
//     "start": "NODE_ENV=production node server.js"
//   }
// }

// server.js (Koa implementation)
const Koa = require('koa');
const next = require('next');
const Router = require('koa-router');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = new Koa();
  const router = new Router();
  
  // Custom routes
  router.get('/a', async ctx => {
    await app.render(ctx.req, ctx.res, '/b', Object.assign({}, ctx.params, {
      name: 'a'
    }));
    ctx.respond = false;
  });
  
  router.get('/b/:id', async ctx => {
    await app.render(ctx.req, ctx.res, '/b', Object.assign({}, ctx.params, {
      id: ctx.params.id
    }));
    ctx.respond = false;
  });
  
  server.use(async (ctx, next) => {
    ctx.res.statusCode = 200;
    await next();
  });
  
  server.use(router.routes());
  server.use(router.allowedMethods());
  
  // Handle all other requests with Next.js
  server.use(async ctx => {
    await handle(ctx.req, ctx.res);
    ctx.respond = false;
  });
  
  const port = process.env.PORT || 3000;
  server.listen(port, () => {
    console.log("> Ready on http://localhost:" + port);
  });
}`
    },
    {
      id: "authentication",
      title: "Authentication",
      what: "Authentication is the process of verifying who a user is, typically through credentials like username/password or social login providers.",
      why: "Authentication is essential for protecting user data and providing personalized experiences in web applications.",
      how: "Implement authentication using libraries like NextAuth.js, which provides built-in support for various providers and handles session management.",
      example: `// pages/api/auth/[...nextauth].js
import NextAuth from 'next-auth';
import GitHubProvider from 'next-auth/providers/github';
import CredentialsProvider from 'next-auth/providers/credentials';

export default NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        // Add logic here to validate credentials
        const user = { id: 1, name: 'J Smith', email: 'jsmith@example.com' };
        
        if (user) {
          return user;
        } else {
          return null;
        }
      }
    })
  ],
  secret: process.env.SECRET,
  callbacks: {
    async session({ session, token, user }) {
      session.user.id = token.sub;
      return session;
    }
  },
  pages: {
    signIn: '/auth/signin',
    signOut: '/auth/signout',
    error: '/auth/error',
  }
});

// pages/dashboard.js
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Dashboard() {
  const { data: session } = useSession();
  
  if (session) {
    return (
      <div>
        <h1>Dashboard</h1>
        <p>Signed in as {session.user.email}</p>
        <button onClick={() => signOut()}>Sign out</button>
      </div>
    );
  }
  
  return (
    <div>
      <p>You are not signed in</p>
      <button onClick={() => signIn()}>Sign in</button>
    </div>
  );
}

// pages/_app.js
import { SessionProvider } from 'next-auth/react';

export default function App({
  Component,
  pageProps: { session, ...pageProps },
}) {
  return (
    <SessionProvider session={session}>
      <Component {...pageProps} />
    </SessionProvider>
  );
}`
    },
    {
      id: "performance",
      title: "Performance Optimization",
      what: "Performance optimization involves techniques to make your Next.js applications load faster and respond more quickly to user interactions.",
      why: "Optimized applications provide better user experiences, rank higher in search engines, and reduce server costs.",
      how: "Use techniques like code splitting, image optimization, caching, and lazy loading to improve performance.",
      example: `// Image optimization with next/image
import Image from 'next/image';

export default function MyComponent() {
  return (
    <div>
      {/* Optimized image with automatic lazy loading */}
      <Image
        src="/images/profile.jpg"
        alt="Profile picture"
        width={400}
        height={400}
        quality={75}
        priority={false}
      />
      
      {/* Using next/script for optimized third-party scripts */}
      <Script
        src="https://example.com/script.js"
        strategy="lazyOnload"
      />
    </div>
  );
}

// Code splitting with dynamic imports
import dynamic from 'next/dynamic';

// Only loads component on client-side when needed
const HeavyComponent = dynamic(() => import('../components/HeavyComponent'));

// Loading component while HeavyComponent is being loaded
const HeavyComponentWithLoading = dynamic(
  () => import('../components/HeavyComponent'),
  { loading: () => <p>Loading...</p> }
);

// Disabling SSR for client-side only components
const ClientOnlyComponent = dynamic(
  () => import('../components/ClientOnlyComponent'),
  { ssr: false }
);

// Using React.memo for component optimization
import { memo } from 'react';

const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {
  // Expensive computation
  const result = data.map(item => item.value * 2);
  
  return (
    <div>
      {result.map((value, index) => (
        <span key={index}>{value}</span>
      ))}
    </div>
  );
});

export default ExpensiveComponent;`
    },
    {
      id: "testing",
      title: "Testing Strategies",
      what: "Testing ensures your Next.js applications work correctly and continue to function as you make changes.",
      why: "Testing helps catch bugs early, ensures code quality, and makes refactoring safer.",
      how: "Use testing libraries like Jest and React Testing Library to write unit, integration, and end-to-end tests.",
      example: `// __tests__/pages/index.test.js
import { render, screen } from '@testing-library/react';
import Home from '../../pages/index';

// Mock next/router
jest.mock('next/router', () => ({
  useRouter() {
    return {
      route: '/',
      pathname: '',
      query: '',
      asPath: '',
    };
  },
}));

describe('Home page', () => {
  it('renders welcome message', () => {
    render(<Home />);
    expect(screen.getByText('Welcome to Next.js!')).toBeInTheDocument();
  });

  it('renders a link to the about page', () => {
    render(<Home />);
    const aboutLink = screen.getByRole('link', { name: /about/i });
    expect(aboutLink).toBeInTheDocument();
    expect(aboutLink).toHaveAttribute('href', '/about');
  });
});

// __tests__/components/Button.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import Button from '../../components/Button';

describe('Button component', () => {
  it('renders correctly with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapping: {
    '^@/components/(.*)$': '<rootDir>/components/$1',
    '^@/lib/(.*)$': '<rootDir>/lib/$1',
  },
};

// jest.setup.js
import '@testing-library/jest-dom/extend-expect';`
    },
    {
      id: "deployment",
      title: "Deployment and CI/CD",
      what: "Deployment is the process of making your Next.js application available to users on the internet. CI/CD automates testing and deployment.",
      why: "Proper deployment ensures your application is accessible to users. CI/CD pipelines help maintain code quality and enable rapid, reliable releases.",
      how: "Deploy to platforms like Vercel, Netlify, or traditional servers. Set up CI/CD pipelines using GitHub Actions, GitLab CI, or other tools.",
      example: `// next.config.js
module.exports = {
  // Environment variables
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
  // Asset optimization
  images: {
    domains: ['example.com'],
  },
  // Build optimization
  webpack: (config, { isServer }) => {
    // Custom webpack configuration
    if (!isServer) {
      config.resolve.fallback.fs = false;
    }
    return config;
  },
  // Enable compression
  compress: true,
  // Enable React strict mode
  reactStrictMode: true,
};

// package.json scripts for deployment
// {
//   "scripts": {
//     "dev": "next dev",
//     "build": "next build",
//     "start": "next start",
//     "lint": "next lint",
//     "export": "next export",
//     "deploy": "npm run build && npm run export"
//   }
// }

// GitHub Actions workflow (.github/workflows/deploy.yml)
// name: Deploy to Vercel
// 
// on:
//   push:
//     branches: [ main ]
// 
// jobs:
//   build:
//     runs-on: ubuntu-latest
//     steps:
//     - uses: actions/checkout@v2
//     - name: Use Node.js
//       uses: actions/setup-node@v2
//       with:
//         node-version: '16'
//     - run: npm ci
//     - run: npm run build
//     - run: npm test
// 
//     - name: Deploy to Vercel
//       uses: amondnet/vercel-action@v20
//       with:
//         vercel-token: \${{ secrets.VERCEL_TOKEN }}
//         vercel-org-id: \${{ secrets.VERCEL_ORG_ID }}
//         vercel-project-id: \${{ secrets.VERCEL_PROJECT_ID }}

// Dockerfile for containerized deployment
// FROM node:16-alpine
// 
// WORKDIR /app
// 
// COPY package*.json ./
// RUN npm ci
// 
// COPY . .
// RUN npm run build
// 
// EXPOSE 3000
// 
// CMD ["npm", "start"]`
    }
  ],
  learningPaths: [
    {
      id: "beginner",
      title: "Beginner",
      description: "Start building with Next.js fundamentals",
      topics: [
        { id: "pages", title: "Pages and Routing" },
        { id: "components", title: "Components and JSX" },
        { id: "styling", title: "Styling Components" },
        { id: "assets", title: "Working with Assets" }
      ]
    },
    {
      id: "intermediate",
      title: "Intermediate",
      description: "Enhance your Next.js applications",
      topics: [
        { id: "data-fetching", title: "Data Fetching Methods" },
        { id: "api-routes", title: "API Routes" },
        { id: "dynamic-routes", title: "Dynamic Routes" },
        { id: "seo", title: "SEO and Metadata" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced",
      description: "Master advanced Next.js features",
      topics: [
        { id: "authentication", title: "Authentication" },
        { id: "performance", title: "Performance Optimization" },
        { id: "testing", title: "Testing Strategies" },
        { id: "deployment", title: "Deployment and CI/CD" }
      ]
    },
    {
      id: "expert",
      title: "Expert",
      description: "Deep dive into advanced concepts and optimizations",
      topics: [
        { id: "rendering", title: "Advanced Rendering Patterns" },
        { id: "i18n", title: "Internationalization" },
        { id: "analytics", title: "Analytics and Monitoring" },
        { id: "custom-server", title: "Custom Server Implementation" }
      ]
    }
  ]
};