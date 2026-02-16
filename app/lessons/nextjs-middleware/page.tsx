import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Where does Next.js middleware run?",
    options: [
      "On the client browser",
      "On the Edge Runtime before the request completes",
      "After the page renders",
      "Only on the server"
    ],
    correctAnswer: 1,
    explanation: "Middleware runs on the Edge Runtime, which is faster and globally distributed. It executes before the request completes, allowing you to modify the response."
  },
  {
    id: 2,
    question: "What can you do with middleware?",
    options: [
      "Only log requests",
      "Rewrite, redirect, modify headers, and handle authentication",
      "Render React components",
      "Query databases"
    ],
    correctAnswer: 1,
    explanation: "Middleware can rewrite URLs, redirect, modify request/response headers, and handle authentication. It runs before rendering, making it perfect for routing logic."
  },
  {
    id: 3,
    question: "How do you configure which routes middleware runs on?",
    options: [
      "It runs on all routes automatically",
      "Use a 'matcher' config or conditional logic in middleware",
      "Create separate middleware files for each route",
      "Middleware configuration isn't possible"
    ],
    correctAnswer: 1,
    explanation: "Use the 'matcher' config to specify routes, or use conditional logic inside middleware to control execution per path."
  },
  {
    id: 4,
    question: "What's a key limitation of Edge Runtime?",
    options: [
      "It's slower than Node.js",
      "Can't use all Node.js APIs (like fs, native modules)",
      "Can't access cookies",
      "Can't redirect"
    ],
    correctAnswer: 1,
    explanation: "Edge Runtime is a lightweight environment that doesn't support all Node.js APIs. You can't use fs, native modules, or other Node-specific features."
  },
  {
    id: 5,
    question: "How do you access request cookies in middleware?",
    options: [
      "document.cookie",
      "request.cookies.get('name')",
      "You can't access cookies",
      "req.headers.cookie"
    ],
    correctAnswer: 1,
    explanation: "Use request.cookies.get('name') from NextRequest. Middleware provides a clean API for cookie access and manipulation."
  }
];

export default function MiddlewareLesson() {
  return (
    <LessonLayout
      title="Next.js Middleware & Edge Runtime"
      description="Control request flow with middleware running on the Edge"
      duration="20 min"
      category="Next.js Advanced"
      prevLesson={{ title: "Next.js Server Actions", href: "/lessons/nextjs-server-actions" }}
      nextLesson={{ title: "Next.js Route Handlers & API Routes", href: "/lessons/nextjs-route-handlers" }}
    >
      <div className="space-y-8">
        <div className="bg-linear-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-600 p-6 rounded-r-lg mb-8">
          <h2 className="text-2xl font-bold mb-3 text-purple-900">🚀 What You'll Master</h2>
          <ul className="space-y-2 text-gray-700">
            <li>• Middleware fundamentals and Edge Runtime</li>
            <li>• Authentication and authorization patterns</li>
            <li>• URL rewrites and redirects</li>
            <li>• Request/response header manipulation</li>
            <li>• Geolocation and A/B testing</li>
          </ul>
        </div>

        <section>
          <h2 className="text-3xl font-bold mb-4">What is Middleware?</h2>
          <p className="text-lg mb-4">
            Middleware runs before a request is completed. It's perfect for authentication, redirects, rewrites, and modifying headers. It runs on the Edge Runtime globally, making it blazingly fast.
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
            <p className="font-semibold text-blue-900">⚡ Lightning Fast</p>
            <p className="text-blue-800">
              Edge Runtime deploys to 100+ locations worldwide. Your middleware runs closest to your users with minimal latency.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Basic Middleware Setup</h2>
          <CodeBlock language="typescript">{`// middleware.ts (root of project)
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Log every request
  console.log('Request:', request.method, request.url)
  
  // Continue to the requested page
  return NextResponse.next()
}

// Configure which routes middleware runs on
export const config = {
  matcher: [
    // Match all routes except static files and _next
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Authentication Middleware</h2>
          <CodeBlock language="typescript">{`// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyJWT } from '@/lib/auth'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Public paths that don't need auth
  const publicPaths = ['/login', '/signup', '/']
  if (publicPaths.includes(pathname)) {
    return NextResponse.next()
  }

  // Get token from cookie
  const token = request.cookies.get('auth-token')?.value

  if (!token) {
    // Redirect to login
    return NextResponse.redirect(new URL('/login', request.url))
  }

  try {
    // Verify JWT token
    const payload = await verifyJWT(token)
    
    // Add user info to request headers (accessible in pages)
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-user-id', payload.userId)
    requestHeaders.set('x-user-role', payload.role)

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  } catch (error) {
    // Invalid token - redirect to login
    const response = NextResponse.redirect(new URL('/login', request.url))
    response.cookies.delete('auth-token')
    return response
  }
}

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*', '/admin/:path*'],
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">URL Rewrites & Redirects</h2>
          <CodeBlock language="typescript">{`import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  // 1. Rewrite: Change URL internally without browser knowing
  if (pathname.startsWith('/blog/')) {
    // Rewrite /blog/* to /posts/*
    return NextResponse.rewrite(
      new URL(\`/posts\${pathname.slice(5)}\${search}\`, request.url)
    )
  }

  // 2. Redirect: Send browser to new URL
  if (pathname === '/old-page') {
    return NextResponse.redirect(
      new URL('/new-page', request.url), 
      301 // Permanent redirect
    )
  }

  // 3. Subdomain routing
  const hostname = request.headers.get('host') || ''
  
  if (hostname.startsWith('docs.')) {
    return NextResponse.rewrite(new URL('/docs', request.url))
  }
  
  if (hostname.startsWith('blog.')) {
    return NextResponse.rewrite(new URL('/blog', request.url))
  }

  // 4. A/B Testing based on cookie
  const bucket = request.cookies.get('bucket')?.value
  
  if (pathname === '/') {
    if (bucket === 'b') {
      return NextResponse.rewrite(new URL('/variant-b', request.url))
    }
    // Assign bucket if not set
    if (!bucket) {
      const response = NextResponse.next()
      response.cookies.set('bucket', Math.random() > 0.5 ? 'a' : 'b')
      return response
    }
  }

  return NextResponse.next()
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Header Manipulation</h2>
          <CodeBlock language="typescript">{`import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Read request headers
  const userAgent = request.headers.get('user-agent') || ''
  const referer = request.headers.get('referer')

  // Modify response headers
  const response = NextResponse.next()

  // Security headers
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()'
  )

  // CORS headers
  response.headers.set('Access-Control-Allow-Origin', '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  // Custom headers
  response.headers.set('X-Powered-By', 'Next.js + TypeScript')
  response.headers.set('X-Custom-Header', 'My Value')

  // Device detection
  if (/mobile/i.test(userAgent)) {
    response.headers.set('X-Device', 'mobile')
  } else {
    response.headers.set('X-Device', 'desktop')
  }

  return response
}

// In your page, access these headers:
// (Server Component)
export default function Page() {
  const headers = headers()
  const device = headers.get('X-Device')
  
  return <div>Device: {device}</div>
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Geolocation & Personalization</h2>
          <CodeBlock language="typescript">{`import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Access geolocation data (provided by Vercel/Cloudflare)
  const country = request.geo?.country || 'US'
  const city = request.geo?.city
  const region = request.geo?.region

  // Redirect based on location
  if (country === 'CN') {
    return NextResponse.redirect(new URL('/cn', request.url))
  }

  if (country === 'FR') {
    return NextResponse.rewrite(new URL('/fr', request.url))
  }

  // Pass geo data to pages via headers
  const response = NextResponse.next()
  response.headers.set('X-User-Country', country)
  response.headers.set('X-User-City', city || 'Unknown')

  // Set currency based on region
  const currency = {
    US: 'USD',
    GB: 'GBP',
    EU: 'EUR',
    JP: 'JPY'
  }[country] || 'USD'

  response.cookies.set('currency', currency)

  return response
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Rate Limiting</h2>
          <CodeBlock language="typescript">{`import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { Ratelimit } from '@upstash/ratelimit'
import { kv } from '@vercel/kv'

// Create rate limiter
const ratelimit = new Ratelimit({
  redis: kv,
  limiter: Ratelimit.slidingWindow(10, '1 m'), // 10 requests per minute
})

export async function middleware(request: NextRequest) {
  // Only rate limit API routes
  if (!request.nextUrl.pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  // Get identifier (IP or user ID)
  const ip = request.ip || request.headers.get('X-Forwarded-For') || 'anonymous'
  
  const { success, limit, reset, remaining } = await ratelimit.limit(ip)

  const response = success
    ? NextResponse.next()
    : NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      )

  // Add rate limit info to headers
  response.headers.set('X-RateLimit-Limit', limit.toString())
  response.headers.set('X-RateLimit-Remaining', remaining.toString())
  response.headers.set('X-RateLimit-Reset', reset.toString())

  return response
}

export const config = {
  matcher: '/api/:path*',
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Role-Based Access Control</h2>
          <CodeBlock language="typescript">{`import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from '@/lib/auth'

type UserRole = 'admin' | 'user' | 'guest'

const rolePermissions: Record<string, UserRole[]> = {
  '/admin': ['admin'],
  '/dashboard': ['admin', 'user'],
  '/profile': ['admin', 'user'],
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Find matching route
  const routePattern = Object.keys(rolePermissions).find(pattern =>
    pathname.startsWith(pattern)
  )

  if (!routePattern) {
    return NextResponse.next()
  }

  const allowedRoles = rolePermissions[routePattern]
  const token = request.cookies.get('token')?.value

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  try {
    const user = await verifyToken(token)
    const userRole = user.role as UserRole

    if (!allowedRoles.includes(userRole)) {
      // Forbidden
      return NextResponse.redirect(new URL('/forbidden', request.url))
    }

    // Add user data to headers
    const response = NextResponse.next()
    response.headers.set('X-User-Role', userRole)
    response.headers.set('X-User-Id', user.id)

    return response
  } catch {
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*', '/profile/:path*'],
}`}</CodeBlock>
        </section>

        <div className="bg-linear-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-yellow-900">🎯 Key Takeaways</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Middleware runs on Edge Runtime before requests complete</li>
            <li>• Perfect for: auth, redirects, rewrites, headers</li>
            <li>• Use matcher config to control which routes middleware runs on</li>
            <li>• Can&apos;t use all Node.js APIs (Edge limitations)</li>
            <li>• Access geo data from request.geo</li>
            <li>• Modify cookies and headers easily</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 12 Quiz" lessonId="nextjs-middleware" />
      </div>
    </LessonLayout>
  );
}
