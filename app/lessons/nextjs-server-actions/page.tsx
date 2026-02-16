import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What makes Server Actions different from API routes?",
    options: [
      "Server Actions are slower",
      "Server Actions are functions that run on the server and can be called directly from components",
      "Server Actions only work with forms",
      "Server Actions don't support TypeScript"
    ],
    correctAnswer: 1,
    explanation: "Server Actions are server-side functions that can be called directly from Client or Server Components, eliminating the need for separate API route files."
  },
  {
    id: 2,
    question: "How do you mark a function as a Server Action?",
    options: [
      "export server function",
      "Use 'use server' directive at the top of the function",
      "Add @server decorator",
      "Put it in /api folder"
    ],
    correctAnswer: 1,
    explanation: "'use server' directive at the top of an async function marks it as a Server Action, making it executable on the server."
  },
  {
    id: 3,
    question: "What's the recommended way to handle Server Action errors?",
    options: [
      "Let them crash the app",
      "Return error objects with {success: false, error: string}",
      "Use alert()",
      "Errors can't happen in Server Actions"
    ],
    correctAnswer: 1,
    explanation: "Return structured objects from Server Actions with success/error states. This allows type-safe error handling in your components."
  },
  {
    id: 4,
    question: "Can you call Server Actions from Client Components?",
    options: [
      "No, only from Server Components",
      "Yes, they work from both Client and Server Components",
      "Only on Tuesdays",
      "Only with special permissions"
    ],
    correctAnswer: 1,
    explanation: "Server Actions can be called from both Client and Server Components. They're the bridge between client-side interactivity and server-side logic."
  },
  {
    id: 5,
    question: "How do you handle form submissions with Server Actions?",
    options: [
      "Server Actions can't handle forms",
      "Pass the Server Action directly to the form action prop",
      "Use fetch() manually",
      "Create an API route first"
    ],
    correctAnswer: 1,
    explanation: "Forms can directly use Server Actions via the action prop: <form action={serverAction}>. This enables progressive enhancement and works without JavaScript."
  }
];

export default function ServerActionsLesson() {
  return (
    <LessonLayout
      title="Next.js Server Actions"
      description="Master Server Actions - the game-changing feature for server-client communication"
      duration="25 min"
      category="Next.js Advanced"
      prevLesson={{ title: "Advanced TypeScript Patterns", href: "/lessons/advanced-types" }}
      nextLesson={{ title: "Next.js Middleware & Edge Runtime", href: "/lessons/nextjs-middleware" }}
    >
      <div className="space-y-8">
        <div className="bg-linear-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-600 p-6 rounded-r-lg mb-8">
          <h2 className="text-2xl font-bold mb-3 text-purple-900">🚀 What You'll Master</h2>
          <ul className="space-y-2 text-gray-700">
            <li>• Server Actions fundamentals and how they work</li>
            <li>• Type-safe server mutations without API routes</li>
            <li>• Form handling with progressive enhancement</li>
            <li>• Error handling and validation patterns</li>
            <li>• Real-world patterns with databases</li>
          </ul>
        </div>

        <section>
          <h2 className="text-3xl font-bold mb-4">What Are Server Actions?</h2>
          <p className="text-lg mb-4">
            Server Actions are asynchronous functions that run on the server. They eliminate the need for API routes in many cases and enable type-safe, direct communication between your components and server-side logic.
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
            <p className="font-semibold text-yellow-900">💡 Game Changer</p>
            <p className="text-yellow-800">
              No more creating separate API routes, handling fetch requests, parsing JSON, or managing CSRF tokens. Server Actions handle all of this automatically with type safety.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Your First Server Action</h2>
          <CodeBlock language="typescript">{`// app/actions/user.ts
'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createUser(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string

  const user = await prisma.user.create({
    data: { name, email }
  })

  revalidatePath('/users')
  return { success: true, user }
}

// components/UserForm.tsx
'use client'

import { createUser } from '@/app/actions/user'
import { useFormStatus } from 'react-dom'

function SubmitButton() {
  const { pending } = useFormStatus()
  
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Creating...' : 'Create User'}
    </button>
  )
}

export default function UserForm() {
  return (
    <form action={createUser}>
      <input name="name" required />
      <input name="email" type="email" required />
      <SubmitButton />
    </form>
  )
}`}</CodeBlock>
          <p className="mt-4"><strong>Notice:</strong> The form directly calls the server function. No fetch, no API route, full type safety!</p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Type-Safe Server Actions</h2>
          <CodeBlock language="typescript">{`// actions/todo.ts
'use server'

import { z } from 'zod'

const TodoSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  priority: z.enum(['low', 'medium', 'high'])
})

type TodoInput = z.infer<typeof TodoSchema>

export async function createTodo(input: TodoInput) {
  // Validate input
  const result = TodoSchema.safeParse(input)
  
  if (!result.success) {
    return {
      success: false,
      error: 'Invalid input',
      issues: result.error.flatten()
    }
  }

  try {
    const todo = await prisma.todo.create({
      data: result.data
    })

    revalidatePath('/todos')
    
    return {
      success: true,
      todo
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to create todo'
    }
  }
}

// Component usage
'use client'

import { createTodo } from '@/actions/todo'
import { useState } from 'react'

export default function TodoForm() {
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    const result = await createTodo({
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      priority: formData.get('priority') as 'low' | 'medium' | 'high'
    })

    if (!result.success) {
      setError(result.error)
    }
  }

  return (
    <form action={handleSubmit}>
      {/* form fields */}
      {error && <p className="error">{error}</p>}
    </form>
  )
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Server Actions with useFormState</h2>
          <CodeBlock language="typescript">{`// actions/auth.ts
'use server'

import { z } from 'zod'

export type FormState = {
  success: boolean
  message: string
  errors?: Record<string, string[]>
}

const LoginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be at least 8 characters')
})

export async function login(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const data = {
    email: formData.get('email'),
    password: formData.get('password')
  }

  const result = LoginSchema.safeParse(data)

  if (!result.success) {
    return {
      success: false,
      message: 'Validation failed',
      errors: result.error.flatten().fieldErrors
    }
  }

  try {
    // Perform login logic
    await authenticateUser(result.data)
    
    return {
      success: true,
      message: 'Login successful'
    }
  } catch (error) {
    return {
      success: false,
      message: 'Invalid credentials'
    }
  }
}

// LoginForm.tsx
'use client'

import { useFormState } from 'react-dom'
import { login } from '@/actions/auth'

const initialState: FormState = {
  success: false,
  message: ''
}

export default function LoginForm() {
  const [state, formAction] = useFormState(login, initialState)

  return (
    <form action={formAction}>
      <div>
        <input type="email" name="email" />
        {state.errors?.email && (
          <p className="error">{state.errors.email[0]}</p>
        )}
      </div>
      
      <div>
        <input type="password" name="password" />
        {state.errors?.password && (
          <p className="error">{state.errors.password[0]}</p>
        )}
      </div>

      <button type="submit">Login</button>
      
      {state.message && (
        <p className={state.success ? 'success' : 'error'}>
          {state.message}
        </p>
      )}
    </form>
  )
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Progressive Enhancement</h2>
          <p className="mb-4">
            Server Actions work even without JavaScript! This is called progressive enhancement.
          </p>
          <CodeBlock language="typescript">{`// This form works WITHOUT JavaScript enabled
<form action={serverAction}>
  <input name="username" required />
  <button type="submit">Submit</button>
</form>

// With JavaScript, you get:
// - Instant feedback
// - Loading states
// - Optimistic updates
// - Better UX

// Without JavaScript:
// - Form still submits
// - Page reloads with result
// - Still fully functional!`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Revalidation & Cache Control</h2>
          <CodeBlock language="typescript">{`'use server'

import { revalidatePath, revalidateTag } from 'next/cache'

export async function updatePost(id: string, data: PostData) {
  await prisma.post.update({
    where: { id },
    data
  })

  // Revalidate specific path
  revalidatePath('/posts/[id]', 'page')
  
  // Or revalidate all posts
  revalidatePath('/posts', 'layout')
  
  // Or use cache tags (from fetch)
  revalidateTag('posts')
  
  return { success: true }
}

// In your fetch call (Server Component):
const posts = await fetch('https://api.example.com/posts', {
  next: {
    tags: ['posts'],
    revalidate: 3600 // 1 hour
  }
})

// Now updatePost() will refresh this cached data!`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Real-World Pattern: CRUD Operations</h2>
          <CodeBlock language="typescript">{`// actions/post.ts
'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

const PostSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1),
  published: z.boolean().default(false)
})

type ActionResult = {
  success: boolean
  error?: string
  data?: any
}

export async function createPost(
  formData: FormData
): Promise<ActionResult> {
  const data = PostSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    published: formData.get('published') === 'on'
  })

  if (!data.success) {
    return { success: false, error: 'Invalid data' }
  }

  const post = await prisma.post.create({
    data: data.data
  })

  revalidatePath('/posts')
  redirect(\`/posts/\${post.id}\`)
}

export async function updatePost(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  const post = await prisma.post.update({
    where: { id },
    data: {
      title: formData.get('title') as string,
      content: formData.get('content') as string
    }
  })

  revalidatePath(\`/posts/\${id}\`)
  return { success: true, data: post }
}

export async function deletePost(id: string): Promise<ActionResult> {
  await prisma.post.delete({ where: { id } })
  
  revalidatePath('/posts')
  redirect('/posts')
}

export async function togglePublish(id: string): Promise<ActionResult> {
  const post = await prisma.post.findUnique({ where: { id } })
  
  if (!post) {
    return { success: false, error: 'Post not found' }
  }

  const updated = await prisma.post.update({
    where: { id },
    data: { published: !post.published }
  })

  revalidatePath(\`/posts/\${id}\`)
  return { success: true, data: updated }
}`}</CodeBlock>
        </section>

        <div className="bg-linear-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-yellow-900">🎯 Key Takeaways</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Server Actions replace many API routes with better DX</li>
            <li>• Use validation (Zod) for type-safe inputs</li>
            <li>• Return structured results with success/error states</li>
            <li>• Revalidate cache after mutations</li>
            <li>• Progressive enhancement = works without JS</li>
            <li>• Combine with useFormState/useFormStatus for UX</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 11 Quiz" lessonId="nextjs-server-actions" />
      </div>
    </LessonLayout>
  );
}
