import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "How do you type Express request and response in TypeScript?",
    options: [
      "Use 'any' type",
      "Import Request and Response from 'express'",
      "req and res are automatically typed",
      "Use Node's IncomingMessage and ServerResponse"
    ],
    correctAnswer: 1,
    explanation: "Import { Request, Response } from 'express' to get proper typing for Express handlers with all methods and properties."
  },
  {
    id: 2,
    question: "What's the benefit of using Zod with TypeScript?",
    options: [
      "Zod is faster than TypeScript",
      "Runtime validation with type inference - validate data and get TypeScript types",
      "Zod replaces TypeScript",
      "No benefit, just use TypeScript"
    ],
    correctAnswer: 1,
    explanation: "Zod validates data at runtime (catching bad API input) AND generates TypeScript types, giving you compile-time and runtime safety."
  },
  {
    id: 3,
    question: "How does Prisma help with TypeScript?",
    options: [
      "It doesn't, use raw SQL",
      "Generates TypeScript types from your database schema automatically",
      "Prisma is a TypeScript compiler",
      "It only works with JavaScript"
    ],
    correctAnswer: 1,
    explanation: "Prisma generates fully-typed client from your schema. Your database queries are type-safe with autocomplete for models, fields, and relations."
  },
  {
    id: 4,
    question: "What's the correct signature for Express middleware?",
    options: [
      "(req, res) => void",
      "(req: Request, res: Response, next: NextFunction) => void",
      "(request, response) => Response",
      "async (req, res) => Promise<void>"
    ],
    correctAnswer: 1,
    explanation: "Middleware must accept req, res, and next. Type them with Request, Response, and NextFunction from 'express'."
  },
  {
    id: 5,
    question: "How do you handle async errors in Express with TypeScript?",
    options: [
      "Use try-catch in every route",
      "Wrap async handlers with a utility that catches errors and calls next(error)",
      "Express handles it automatically",
      "Async errors can't be caught"
    ],
    correctAnswer: 1,
    explanation: "Create an asyncHandler utility that wraps routes, catches promise rejections, and passes them to next(error) for your error middleware."
  }
];

export default function NodeJSTypeScriptLesson() {
  return (
    <LessonLayout
      title="Node.js + Express with TypeScript"
      description="Build type-safe backends with confidence"
      duration="20 min"
      category="Node.js"
      prevLesson={{ title: "Next.js with TypeScript", href: "/lessons/nextjs-typescript" }}
      nextLesson={{ title: "Advanced Types", href: "/lessons/advanced-types" }}
    >
      <div className="prose max-w-none">
        <h2 className="text-2xl font-bold mt-8 mb-4">Setting Up Node.js with TypeScript</h2>

        <CodeBlock title="package.json">
{`{
  "name": "node-typescript-api",
  "version": "1.0.0",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "dependencies": {
    "express": "^4.18.0"
  },
  "devDependencies": {
    "@types/express": "^4.17.0",
    "@types/node": "^20.0.0",
    "tsx": "^4.0.0",
    "typescript": "^5.0.0"
  }
}`}
        </CodeBlock>

        <CodeBlock title="tsconfig.json for Node.js">
{`{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "moduleResolution": "node"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Express Server with TypeScript</h2>

        <CodeBlock title="Basic Express Server">
{`// src/index.ts
import express, { Express, Request, Response } from "express";

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Hello from TypeScript + Express!" });
});

app.listen(port, () => {
  console.log(\`Server running on port \${port}\`);
});`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Typed Request & Response</h2>

        <CodeBlock title="Request with Typed Body">
{`import { Request, Response } from "express";

interface CreateUserRequest {
  name: string;
  email: string;
  age: number;
}

interface UserResponse {
  id: string;
  name: string;
  email: string;
  age: number;
  createdAt: Date;
}

// Type the request body
app.post("/users", (
  req: Request<{}, {}, CreateUserRequest>,
  res: Response<UserResponse>
) => {
  const { name, email, age } = req.body;

  // TypeScript knows the types!
  const user: UserResponse = {
    id: Math.random().toString(36),
    name,
    email,
    age,
    createdAt: new Date(),
  };

  res.status(201).json(user);
});`}
        </CodeBlock>

        <CodeBlock title="Request with Params and Query">
{`// Route: GET /users/:id?search=keyword&sort=asc

interface UserParams {
  id: string;
}

interface UserQuery {
  search?: string;
  sort?: "asc" | "desc";
}

app.get("/users/:id", (
  req: Request<UserParams, {}, {}, UserQuery>,
  res: Response
) => {
  const userId = req.params.id;           // string
  const searchTerm = req.query.search;    // string | undefined
  const sortOrder = req.query.sort;       // "asc" | "desc" | undefined

  res.json({
    userId,
    searchTerm,
    sortOrder,
  });
});`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Middleware with TypeScript</h2>

        <CodeBlock title="Custom Middleware">
{`import { Request, Response, NextFunction } from "express";

// Logger middleware
function logger(req: Request, res: Response, next: NextFunction) {
  console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.path}\`);
  next();
}

app.use(logger);

// Authentication middleware
interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  // Verify token (simplified)
  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
}

// Protected route
app.get("/profile", authenticate, (req: AuthRequest, res: Response) => {
  res.json({ user: req.user });
});`}
        </CodeBlock>

        <CodeBlock title="Error Handling Middleware">
{`import { Request, Response, NextFunction } from "express";

// Custom error class
class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

// Error handling middleware (must be last)
function errorHandler(
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  // Unknown error
  console.error("Unexpected error:", err);
  res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
}

app.use(errorHandler);

// Usage in routes
app.get("/throw-error", (req, res, next) => {
  next(new AppError(400, "Something went wrong!"));
});`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Router Organization</h2>

        <CodeBlock title="Typed Router">
{`// src/routes/users.ts
import { Router, Request, Response } from "express";

const router = Router();

interface User {
  id: string;
  name: string;
  email: string;
}

const users: User[] = [];

// GET /api/users
router.get("/", (req: Request, res: Response<User[]>) => {
  res.json(users);
});

// GET /api/users/:id
router.get("/:id", (req: Request<{ id: string }>, res: Response<User | { error: string }>) => {
  const user = users.find(u => u.id === req.params.id);
  
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  
  res.json(user);
});

// POST /api/users
interface CreateUserBody {
  name: string;
  email: string;
}

router.post("/", (
  req: Request<{}, {}, CreateUserBody>,
  res: Response<User>
) => {
  const newUser: User = {
    id: Math.random().toString(36),
    name: req.body.name,
    email: req.body.email,
  };
  
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT /api/users/:id
router.put("/:id", (
  req: Request<{ id: string }, {}, Partial<CreateUserBody>>,
  res: Response<User | { error: string }>
) => {
  const user = users.find(u => u.id === req.params.id);
  
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  
  Object.assign(user, req.body);
  res.json(user);
});

// DELETE /api/users/:id
router.delete("/:id", (
  req: Request<{ id: string }>,
  res: Response<{ success: boolean }>
) => {
  const index = users.findIndex(u => u.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ success: false });
  }
  
  users.splice(index, 1);
  res.json({ success: true });
});

export default router;

// src/index.ts
import userRoutes from "./routes/users";

app.use("/api/users", userRoutes);`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Database Integration (Example with Prisma)</h2>

        <CodeBlock title="Type-Safe Database Queries">
{`// Prisma generates TypeScript types automatically!
// prisma/schema.prisma
/*
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String
  posts     Post[]
  createdAt DateTime @default(now())
}

model Post {
  id        String   @id @default(uuid())
  title     String
  content   String
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
}
*/

// src/db.ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma;

// src/routes/posts.ts
import prisma from "../db";

router.get("/posts", async (req, res) => {
  const posts = await prisma.post.findMany({
    include: { author: true },
  });
  // TypeScript knows the exact shape!
  res.json(posts);
});

router.post("/posts", async (req, res) => {
  const { title, content, authorId } = req.body;
  
  const post = await prisma.post.create({
    data: {
      title,
      content,
      authorId,
    },
  });
  
  res.json(post);
});`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Validation with Zod</h2>

        <CodeBlock title="Request Validation">
{`// npm install zod
import { z } from "zod";
import { Request, Response, NextFunction } from "express";

// Define schema
const createUserSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  age: z.number().int().min(18).max(120),
});

// Infer TypeScript type from schema
type CreateUserInput = z.infer<typeof createUserSchema>;

// Validation middleware
function validate<T>(schema: z.ZodSchema<T>) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: "Validation failed",
          details: error.errors,
        });
      }
      next(error);
    }
  };
}

// Use in routes
router.post("/users", 
  validate(createUserSchema),
  (req: Request<{}, {}, CreateUserInput>, res: Response) => {
    // req.body is validated and typed!
    const { name, email, age } = req.body;
    res.json({ name, email, age });
  }
);`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Async Error Handling</h2>

        <CodeBlock title="Async Wrapper">
{`import { Request, Response, NextFunction } from "express";

// Wrapper for async route handlers
function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

// Usage
router.get("/users/:id", asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.params.id },
  });
  
  if (!user) {
    throw new AppError(404, "User not found");
  }
  
  res.json(user);
}));`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Environment Variables</h2>

        <CodeBlock title="Type-Safe Environment">
{`// src/config/env.ts
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]),
  PORT: z.string().transform(Number),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
  API_KEY: z.string(),
});

export type Env = z.infer<typeof envSchema>;

export const env = envSchema.parse(process.env);

// Usage
import { env } from "./config/env";

const port = env.PORT;           // number
const dbUrl = env.DATABASE_URL;  // string
const isDev = env.NODE_ENV === "development"; // type-safe!`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Complete API Example</h2>

        <CodeBlock title="Full CRUD API">
{`// src/index.ts
import express from "express";
import prisma from "./db";
import { z } from "zod";

const app = express();
app.use(express.json());

// Schemas
const createPostSchema = z.object({
  title: z.string().min(1),
  content: z.string(),
  published: z.boolean().default(false),
});

const updatePostSchema = createPostSchema.partial();

type CreatePostInput = z.infer<typeof createPostSchema>;
type UpdatePostInput = z.infer<typeof updatePostSchema>;

// GET /posts
app.get("/posts", async (req, res) => {
  const posts = await prisma.post.findMany({
    include: { author: { select: { id: true, name: true, email: true } } },
  });
  res.json(posts);
});

// GET /posts/:id
app.get("/posts/:id", async (req, res) => {
  const post = await prisma.post.findUnique({
    where: { id: req.params.id },
    include: { author: true },
  });
  
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  
  res.json(post);
});

// POST /posts
app.post("/posts", async (req, res) => {
  const data = createPostSchema.parse(req.body);
  
  const post = await prisma.post.create({
    data,
    include: { author: true },
  });
  
  res.status(201).json(post);
});

// PATCH /posts/:id
app.patch("/posts/:id", async (req, res) => {
  const data = updatePostSchema.parse(req.body);
  
  const post = await prisma.post.update({
    where: { id: req.params.id },
    data,
    include: { author: true },
  });
  
  res.json(post);
});

// DELETE /posts/:id
app.delete("/posts/:id", async (req, res) => {
  await prisma.post.delete({
    where: { id: req.params.id },
  });
  
  res.json({ success: true });
});

app.listen(3000, () => console.log("Server running"));`}
        </CodeBlock>

        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3">🎯 Essential Types</h3>
          <ul className="space-y-2 text-sm text-gray-800">
            <li><code className="bg-white px-2 py-1 rounded">Request&lt;Params, ResBody, ReqBody, Query&gt;</code></li>
            <li><code className="bg-white px-2 py-1 rounded">Response&lt;ResBody&gt;</code></li>
            <li><code className="bg-white px-2 py-1 rounded">NextFunction</code> - for middleware</li>
            <li><code className="bg-white px-2 py-1 rounded">Router</code> - Express router</li>
            <li><code className="bg-white px-2 py-1 rounded">RequestHandler</code> - route handler type</li>
          </ul>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-blue-900">💡 Best Practices</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Install @types packages for all dependencies</li>
            <li>• Use Zod or similar for runtime validation</li>
            <li>• Create custom error classes for better error handling</li>
            <li>• Use Prisma or similar ORMs for type-safe database queries</li>
            <li>• Wrap async routes with error handler</li>
            <li>• Validate environment variables at startup</li>
            <li>• Use strict mode in tsconfig.json</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 9 Quiz" lessonId="nodejs-typescript" />
      </div>
    </LessonLayout>
  );
}
