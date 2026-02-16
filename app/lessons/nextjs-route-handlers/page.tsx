import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What's the difference between Route Handlers and Server Actions?",
    options: [
      "They're the same thing",
      "Route Handlers are for REST APIs, Server Actions are for form submissions and mutations",
      "Route Handlers are slower",
      "Server Actions don't support TypeScript"
    ],
    correctAnswer: 1,
    explanation: "Route Handlers create REST/API endpoints (GET, POST, PUT, DELETE). Server Actions are server functions called directly from components for mutations."
  },
  {
    id: 2,
    question: "How do you create a GET endpoint in Next.js App Router?",
    options: [
      "export function GET(request: Request)",
      "export default function handler()",
      "createAPI(GET, handler)",
      "app.get('/api/path')"
    ],
    correctAnswer: 0,
    explanation: "Export a function named after the HTTP method (GET, POST, etc.) from route.ts file. Each HTTP method is a separate export."
  },
  {
    id: 3,
    question: "What should Route Handlers return?",
    options: [
      "JSON only",
      "Response or NextResponse object",
      "void",
      "Plain objects"
    ],
    correctAnswer: 1,
    explanation: "Route Handlers must return Web API Response or NextResponse objects. Use NextResponse.json() for JSON responses."
  },
  {
    id: 4,
    question: "How do you access route parameters in Route Handlers?",
    options: [
      "From request.params",
      "From the second parameter: { params }",
      "From URL.searchParams",
      "You can't access route parameters"
    ],
    correctAnswer: 1,
    explanation: "Route parameters are passed as the second argument to Route Handlers: function GET(request: Request, { params }: { params: { id: string } })"
  },
  {
    id: 5,
    question: "Can Route Handlers use Node-specific APIs?",
    options: [
      "Yes, unlike middleware, Route Handlers run on Node.js",
      "No, they run on Edge",
      "Only on Tuesdays",
      "Only GET requests can"
    ],
    correctAnswer: 0,
    explanation: "Route Handlers run on Node.js runtime (unless you specify Edge), so they can use fs, crypto, and other Node APIs that aren't available in Edge middleware."
  }
];

export default function RouteHandlersLesson() {
  return (
    <LessonLayout
      title="Next.js Route Handlers & API Routes"
      description="Build type-safe REST APIs with Route Handlers"
      duration="22 min"
      category="Next.js Advanced"
      prevLesson={{ title: "Next.js Middleware & Edge Runtime", href: "/lessons/nextjs-middleware" }}
      nextLesson={{ title: "React Context & State Management", href: "/lessons/react-context-state" }}
    >
      <div className="space-y-8">
        <div className="bg-linear-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-600 p-6 rounded-r-lg mb-8">
          <h2 className="text-2xl font-bold mb-3 text-purple-900">🚀 What You'll Master</h2>
          <ul className="space-y-2 text-gray-700">
            <li>• Creating type-safe API endpoints</li>
            <li>• Handling all HTTP methods (GET, POST, PUT, DELETE, PATCH)</li>
            <li>• Request/response typing with TypeScript</li>
            <li>• Error handling and validation</li>
            <li>• Authentication in Route Handlers</li>
          </ul>
        </div>

        <section>
          <h2 className="text-3xl font-bold mb-4">Route Handlers Basics</h2>
          <p className="text-lg mb-4">
            Route Handlers let you create custom API endpoints using Web Request and Response APIs. They replace the old pages/api directory with better TypeScript support.
          </p>
          <CodeBlock language="typescript">{`// app/api/users/route.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// GET /api/users
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = searchParams.get('limit') || '10'

  const users = await prisma.user.findMany({
    take: parseInt(limit)
  })

  return NextResponse.json(users)
}

// POST /api/users
export async function POST(request: NextRequest) {
  const body = await request.json()
  
  const user = await prisma.user.create({
    data: body
  })

  return NextResponse.json(user, { status: 201 })
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">All HTTP Methods</h2>
          <CodeBlock language="typescript">{`// app/api/posts/[id]/route.ts
import { NextResponse } from 'next/server'

type Params = {
  params: {
    id: string
  }
}

// GET /api/posts/123
export async function GET(
  request: Request,
  { params }: Params
) {
  const post = await prisma.post.findUnique({
    where: { id: params.id }
  })

  if (!post) {
    return NextResponse.json(
      { error: 'Post not found' },
      { status: 404 }
    )
  }

  return NextResponse.json(post)
}

// PUT /api/posts/123
export async function PUT(
  request: Request,
  { params }: Params
) {
  const body = await request.json()
  
  const post = await prisma.post.update({
    where: { id: params.id },
    data: body
  })

  return NextResponse.json(post)
}

// DELETE /api/posts/123
export async function DELETE(
  request: Request,
  { params }: Params
) {
  await prisma.post.delete({
    where: { id: params.id }
  })

  return NextResponse.json({ success: true })
}

// PATCH /api/posts/123
export async function PATCH(
  request: Request,
  { params }: Params
) {
  const body = await request.json()
  
  const post = await prisma.post.update({
    where: { id: params.id },
    data: body
  })

  return NextResponse.json(post)
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Type-Safe Request/Response</h2>
          <CodeBlock language="typescript">{`// app/api/posts/route.ts
import { NextResponse } from 'next/server'
import { z } from 'zod'

// Define schema
const CreatePostSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1),
  authorId: z.string().uuid(),
  tags: z.array(z.string()).optional()
})

type CreatePostInput = z.infer<typeof CreatePostSchema>

// Response type
type Post = {
  id: string
  title: string
  content: string
  authorId: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

type ApiResponse<T> = {
  success: boolean
  data?: T
  error?: string
  errors?: Record<string, string[]>
}

export async function POST(
  request: Request
): Promise<NextResponse<ApiResponse<Post>>> {
  try {
    const body = await request.json()
    
    // Validate with Zod
    const result = CreatePostSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          errors: result.error.flatten().fieldErrors
        },
        { status: 400 }
      )
    }

    const post = await prisma.post.create({
      data: result.data
    })

    return NextResponse.json({
      success: true,
      data: post
    }, { status: 201 })

  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error'
      },
      { status: 500 }
    )
  }
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Authentication in Route Handlers</h2>
          <CodeBlock language="typescript">{`// app/api/protected/route.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verify } from 'jsonwebtoken'

async function authenticateRequest(request: NextRequest) {
  // Get token from header
  const authHeader = request.headers.get('authorization')
  
  if (!authHeader?.startsWith('Bearer ')) {
    return null
  }

  const token = authHeader.substring(7)

  try {
    const payload = verify(token, process.env.JWT_SECRET!)
    return payload as { userId: string; role: string }
  } catch {
    return null
  }
}

export async function GET(request: NextRequest) {
  const user = await authenticateRequest(request)

  if (!user) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  // User is authenticated
  const data = await fetchUserData(user.userId)

  return NextResponse.json({
    success: true,
    data,
    user
  })
}

// With role check
export async function DELETE(request: NextRequest) {
  const user = await authenticateRequest(request)

  if (!user) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  if (user.role !== 'admin') {
    return NextResponse.json(
      { error: 'Forbidden' },
      { status: 403 }
    )
  }

  // Admin can proceed
  await performAdminAction()

  return NextResponse.json({ success: true })
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Headers, Cookies, and CORS</h2>
          <CodeBlock language="typescript">{`// app/api/data/route.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  // Read headers
  const authorization = request.headers.get('authorization')
  const userAgent = request.headers.get('user-agent')

  // Read cookies
  const sessionId = request.cookies.get('session-id')?.value

  // Fetch data
  const data = await fetchData()

  // Create response with CORS headers
  const response = NextResponse.json(data)

  // Set CORS headers
  response.headers.set('Access-Control-Allow-Origin', '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  // Set custom headers
  response.headers.set('X-Custom-Header', 'value')

  // Set cookies
  response.cookies.set('session-id', 'new-session-id', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7 // 1 week
  })

  return response
}

// Handle OPTIONS for CORS preflight
export async function OPTIONS(request: NextRequest) {
  return NextResponse.json(
    {},
    {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      }
    }
  )
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">File Uploads</h2>
          <CodeBlock language="typescript">{`// app/api/upload/route.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { writeFile } from 'fs/promises'
import { join } from 'path'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // Check file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File too large' },
        { status: 400 }
      )
    }

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type' },
        { status: 400 }
      )
    }

    // Convert to buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Save to disk (or upload to S3/Cloudinary)
    const path = join(process.cwd(), 'public', 'uploads', file.name)
    await writeFile(path, buffer)

    // Or upload to cloud storage
    // const url = await uploadToS3(buffer, file.name)

    return NextResponse.json({
      success: true,
      filename: file.name,
      size: file.size,
      url: \`/uploads/\${file.name}\`
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Upload failed' },
      { status: 500 }
    )
  }
}

export const config = {
  api: {
    bodyParser: false, // Disable body parsing for file uploads
  },
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Streaming Responses</h2>
          <CodeBlock language="typescript">{`// app/api/stream/route.ts
import { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  // Create a readable stream
  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < 10; i++) {
        // Send data chunk
        controller.enqueue(\`data: \${JSON.stringify({ count: i })}\\n\\n\`)
        
        // Wait 1 second
        await new Promise(resolve => setTimeout(resolve, 1000))
      }
      
      controller.close()
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    }
  })
}

// Client usage:
// const eventSource = new EventSource('/api/stream')
// eventSource.onmessage = (event) => {
//   const data = JSON.parse(event.data)
//   console.log(data.count)
// }`}</CodeBlock>
        </section>

        <div className="bg-linear-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-yellow-900">🎯 Key Takeaways</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Export named functions (GET, POST, etc.) from route.ts</li>
            <li>• Use Zod for request validation</li>
            <li>• Always return NextResponse or Response objects</li>
            <li>• Access route params from second argument</li>
            <li>• Combine with middleware for authentication</li>
            <li>• Support file uploads with FormData</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 13 Quiz" lessonId="nextjs-route-handlers" />
      </div>
    </LessonLayout>
  );
}
