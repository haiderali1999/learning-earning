import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "How do you type dynamic route parameters in Next.js?",
    options: [
      "Use 'any' type",
      "{ params: { slug: string } }",
      "params.slug is automatically typed",
      "Don't type route params"
    ],
    correctAnswer: 1,
    explanation: "Next.js passes params to page components. Type them explicitly: { params: { slug: string } } for /[slug] routes."
  },
  {
    id: 2,
    question: "What's the return type of API route handlers in Next.js?",
    options: [
      "void",
      "Response or Promise<Response>",
      "NextResponse",
      "any"
    ],
    correctAnswer: 1,
    explanation: "API routes must return Response or Promise<Response>. Use NextResponse.json() helper for convenience."
  },
  {
    id: 3,
    question: "How do you type server component props?",
    options: [
      "They don't need types",
      "Use regular TypeScript interface/type",
      "Use special ServerProps type",
      "Use PropTypes from React"
    ],
    correctAnswer: 1,
    explanation: "Server components use regular TypeScript types just like any function. Define an interface for the props."
  },
  {
    id: 4,
    question: "How do you type async server components?",
    options: [
      "export default async function Page(): JSX.Element",
      "export default async function Page(): Promise<JSX.Element>",
      "Async components are not allowed",
      "No special typing needed"
    ],
    correctAnswer: 1,
    explanation: "Async server components return Promise<JSX.Element>. This is a Next.js 13+ feature."
  },
  {
    id: 5,
    question: "What's the correct way to type middleware in Next.js?",
    options: [
      "export function middleware(request: Request)",
      "export function middleware(request: NextRequest)",
      "export default function(req, res)",
      "Middleware doesn't get typed"
    ],
    correctAnswer: 1,
    explanation: "Use NextRequest from 'next/server' to access Next.js-specific properties like cookies, geo, and more."
  }
];

export default function NextJSTypeScriptLesson() {
  return (
    <LessonLayout
      title="Next.js with TypeScript"
      description="Pages, API routes, server components, metadata - fully typed"
      duration="18 min"
      category="Next.js"
      prevLesson={{ title: "React Hooks", href: "/lessons/react-hooks" }}
      nextLesson={{ title: "Node.js + TypeScript", href: "/lessons/nodejs-typescript" }}
    >
      <div className="prose max-w-none">
        <h2 className="text-2xl font-bold mt-8 mb-4">Next.js 14+ App Router with TypeScript</h2>
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-600 p-6 rounded-r-lg mb-8">
          <p className="text-xl font-bold text-purple-900 mb-2">
            Next.js has first-class TypeScript support. Zero config needed!
          </p>
          <p className="text-gray-700">
            TypeScript types for pages, layouts, API routes, and more are built-in.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-4">Server Components (Default)</h2>

        <CodeBlock title="Basic Page Component">
{`// app/page.tsx
export default function HomePage() {
  return (
    <div>
      <h1>Welcome to Next.js</h1>
    </div>
  );
}

// With async data fetching
interface Post {
  id: number;
  title: string;
  body: string;
}

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}`}
        </CodeBlock>

        <CodeBlock title="Dynamic Routes with Params">
{`// app/blog/[slug]/page.tsx
interface PageProps {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function BlogPost({ params, searchParams }: PageProps) {
  return (
    <div>
      <h1>Post: {params.slug}</h1>
      {searchParams.preview && <p>Preview mode</p>}
    </div>
  );
}

// Generate static params for SSG
export async function generateStaticParams() {
  const posts = await fetch("https://api.example.com/posts").then(res => res.json());
  
  return posts.map((post: { slug: string }) => ({
    slug: post.slug,
  }));
}

// Generate metadata
export async function generateMetadata({ params }: PageProps) {
  const post = await fetch(\`https://api.example.com/posts/\${params.slug}\`).then(res => res.json());
  
  return {
    title: post.title,
    description: post.excerpt,
  };
}`}
        </CodeBlock>

        <CodeBlock title="Layout with Typed Props">
{`// app/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My App",
  description: "Built with Next.js and TypeScript",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

// Nested layout with params
// app/dashboard/[team]/layout.tsx
interface DashboardLayoutProps {
  children: React.ReactNode;
  params: { team: string };
}

export default function DashboardLayout({ children, params }: DashboardLayoutProps) {
  return (
    <div>
      <nav>Team: {params.team}</nav>
      <main>{children}</main>
    </div>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Client Components</h2>

        <CodeBlock title="'use client' Directive">
{`// app/components/Counter.tsx
"use client";

import { useState } from "react";

interface CounterProps {
  initialCount?: number;
}

export default function Counter({ initialCount = 0 }: CounterProps) {
  const [count, setCount] = useState(initialCount);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// Importing from server component
// app/page.tsx
import Counter from "./components/Counter";

export default function HomePage() {
  return (
    <div>
      <h1>Server Component</h1>
      <Counter initialCount={5} />
    </div>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">API Routes (Route Handlers)</h2>

        <CodeBlock title="GET Request Handler">
{`// app/api/users/route.ts
import { NextResponse } from "next/server";

interface User {
  id: number;
  name: string;
  email: string;
}

export async function GET() {
  const users: User[] = [
    { id: 1, name: "John", email: "john@example.com" },
    { id: 2, name: "Jane", email: "jane@example.com" },
  ];

  return NextResponse.json(users);
}

// With request (for query params, headers, etc.)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  const user = await fetchUserById(Number(id));
  return NextResponse.json(user);
}`}
        </CodeBlock>

        <CodeBlock title="POST Request Handler">
{`// app/api/users/route.ts
import { NextRequest, NextResponse } from "next/server";

interface CreateUserRequest {
  name: string;
  email: string;
}

interface CreateUserResponse {
  id: number;
  name: string;
  email: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateUserRequest = await request.json();

    // Validate
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: "Name and email required" },
        { status: 400 }
      );
    }

    // Create user
    const user: CreateUserResponse = {
      id: Date.now(),
      name: body.name,
      email: body.email,
    };

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}`}
        </CodeBlock>

        <CodeBlock title="Dynamic API Routes">
{`// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";

interface RouteContext {
  params: { id: string };
}

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  const userId = params.id;

  const user = await fetchUserById(userId);

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json(user);
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  const userId = params.id;

  await deleteUser(userId);

  return NextResponse.json({ success: true }, { status: 200 });
}

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
) {
  const userId = params.id;
  const updates = await request.json();

  const updatedUser = await updateUser(userId, updates);

  return NextResponse.json(updatedUser);
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Server Actions (Experimental)</h2>

        <CodeBlock title="Server Actions in Server Components">
{`// app/actions.ts
"use server";

import { revalidatePath } from "next/cache";

interface CreatePostData {
  title: string;
  content: string;
}

export async function createPost(data: CreatePostData) {
  // Validation
  if (!data.title || !data.content) {
    return { error: "Title and content required" };
  }

  // Save to database
  const post = await db.post.create({
    data: {
      title: data.title,
      content: data.content,
    },
  });

  // Revalidate the posts page
  revalidatePath("/posts");

  return { success: true, post };
}

// app/posts/new/page.tsx
import { createPost } from "@/app/actions";

export default function NewPostPage() {
  async function handleSubmit(formData: FormData) {
    "use server";
    
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    
    await createPost({ title, content });
  }

  return (
    <form action={handleSubmit}>
      <input name="title" type="text" required />
      <textarea name="content" required />
      <button type="submit">Create Post</button>
    </form>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Middleware</h2>

        <CodeBlock title="Typed Middleware">
{`// middleware.ts (root level)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token");

  // Redirect if not authenticated
  if (!token && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Add custom header
  const response = NextResponse.next();
  response.headers.set("x-custom-header", "my value");

  return response;
}

// Specify which routes middleware runs on
export const config = {
  matcher: ["/dashboard/:path*", "/api/:path*"],
};`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Data Fetching Patterns</h2>

        <CodeBlock title="Fetch with TypeScript">
{`// Type-safe fetch wrapper
async function fetchApi<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    throw new Error(\`API Error: \${res.status}\`);
  }

  return res.json();
}

// Usage
interface User {
  id: number;
  name: string;
}

async function getUser(id: number): Promise<User> {
  return fetchApi<User>(\`https://api.example.com/users/\${id}\`);
}

// In component
export default async function UserPage({ params }: { params: { id: string } }) {
  const user = await getUser(Number(params.id));

  return <div>{user.name}</div>;
}`}
        </CodeBlock>

        <CodeBlock title="Parallel Data Fetching">
{`interface PageData {
  user: User;
  posts: Post[];
  comments: Comment[];
}

export default async function DashboardPage() {
  // Fetch in parallel
  const [user, posts, comments] = await Promise.all([
    fetchUser(),
    fetchPosts(),
    fetchComments(),
  ]);

  return (
    <div>
      <UserProfile user={user} />
      <PostList posts={posts} />
      <CommentList comments={comments} />
    </div>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Image & Font Optimization</h2>

        <CodeBlock title="Next.js Image Component">
{`import Image from "next/image";

interface ProfileImageProps {
  src: string;
  alt: string;
  size?: number;
}

export default function ProfileImage({ src, alt, size = 200 }: ProfileImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className="rounded-full"
      priority // Load immediately
    />
  );
}

// Remote images need domains configured in next.config.ts
// next.config.ts
import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    domains: ["example.com", "cdn.example.com"],
  },
};

export default config;`}
        </CodeBlock>

        <CodeBlock title="Font Optimization">
{`// app/layout.tsx
import { Inter, Roboto_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={\`\${inter.variable} \${robotoMono.variable}\`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Environment Variables</h2>

        <CodeBlock title="Type-Safe Environment Variables">
{`// env.ts
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string;
      NEXT_PUBLIC_API_URL: string;
      SECRET_KEY: string;
    }
  }
}

export {};

// Usage - TypeScript knows these exist!
const dbUrl = process.env.DATABASE_URL;
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// In components (only NEXT_PUBLIC_* are accessible)
export default function App() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  return <div>API: {apiUrl}</div>;
}`}
        </CodeBlock>

        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3">🎯 Quick Reference</h3>
          <ul className="space-y-2 text-gray-800">
            <li><strong>Server Components:</strong> Default, async, can fetch data directly</li>
            <li><strong>Client Components:</strong> Use "use client", for interactivity and hooks</li>
            <li><strong>API Routes:</strong> Export GET, POST, etc. from app/api/*/route.ts</li>
            <li><strong>Params:</strong> Access via props in page/layout components</li>
            <li><strong>Metadata:</strong> Export const metadata or generateMetadata function</li>
          </ul>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-blue-900">💡 Best Practices</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Keep components as Server Components by default</li>
            <li>• Use "use client" only when needed (useState, useEffect, etc)</li>
            <li>• Type API responses explicitly for better autocomplete</li>
            <li>• Use TypeScript's strict mode in tsconfig.json</li>
            <li>• Create typed wrappers for common fetch patterns</li>
            <li>• Define environment variables in global namespace</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 8 Quiz" lessonId="nextjs-typescript" />
      </div>
    </LessonLayout>
  );
}
