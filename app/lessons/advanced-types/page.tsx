import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What does the 'keyof' operator do?",
    options: [
      "Creates a new object key",
      "Returns a union of all property names of a type",
      "Checks if a key exists",
      "Deletes a key from an object"
    ],
    correctAnswer: 1,
    explanation: "keyof T produces a union type of all property names. For { name: string; age: number }, keyof returns 'name' | 'age'."
  },
  {
    id: 2,
    question: "What's a mapped type used for?",
    options: [
      "Creating maps/dictionaries",
      "Transforming properties of an existing type",
      "Mapping arrays",
      "GPS mapping"
    ],
    correctAnswer: 1,
    explanation: "Mapped types iterate over keys to create new types. Partial<T> makes all properties optional: { [K in keyof T]?: T[K] }."
  },
  {
    id: 3,
    question: "What do conditional types look like?",
    options: [
      "if (T) { } else { }",
      "T extends U ? X : Y",
      "T ? X : Y",
      "switch (T) { case U: X }"
    ],
    correctAnswer: 1,
    explanation: "Conditional types use 'T extends U ? X : Y' syntax. If T is assignable to U, type is X, otherwise Y."
  },
  {
    id: 4,
    question: "What's the purpose of template literal types?",
    options: [
      "String templates in code",
      "Creating new string literal types by combining/transforming other string types",
      "HTML templates",
      "Email templates"
    ],
    correctAnswer: 1,
    explanation: "Template literal types create new string types: type Greeting<T> = `Hello ${T}` produces 'Hello World' from 'World'."
  },
  {
    id: 5,
    question: "What's a discriminated union?",
    options: [
      "Union types that are discriminated against",
      "Union types with a common literal property that TypeScript uses to narrow types",
      "Intersection of two types",
      "A union of functions"
    ],
    correctAnswer: 1,
    explanation: "Discriminated unions use a shared literal property (often 'type') to let TypeScript automatically narrow the union in switch/if statements."
  }
];

export default function AdvancedTypesLesson() {
  return (
    <LessonLayout
      title="Advanced Types & Utility Types"
      description="Become a TypeScript wizard with advanced type manipulation"
      duration="20 min"
      category="Advanced"
      prevLesson={{ title: "Node.js + TypeScript", href: "/lessons/nodejs-typescript" }}
    >
      <div className="prose max-w-none">
        <h2 className="text-2xl font-bold mt-8 mb-4">Mapped Types</h2>
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-orange-600 p-6 rounded-r-lg mb-8">
          <p className="text-xl font-bold text-orange-900 mb-2">
            Transform every property of a type
          </p>
          <p className="text-gray-700">
            Mapped types let you create new types by transforming existing ones.
          </p>
        </div>

        <CodeBlock title="Built-in Utility Types">
{`type User = {
  id: number;
  name: string;
  email: string;
  age: number;
};

// Partial - all properties optional
type PartialUser = Partial<User>;
// { id?: number; name?: string; email?: string; age?: number; }

// Required - all properties required
type RequiredUser = Required<PartialUser>;
// { id: number; name: string; email: string; age: number; }

// Readonly - can't modify
type ReadonlyUser = Readonly<User>;
const user: ReadonlyUser = { id: 1, name: "John", email: "john@example.com", age: 30 };
// user.name = "Jane"; // ❌ Error!

// Pick - select specific properties
type UserPreview = Pick<User, "id" | "name">;
// { id: number; name: string; }

// Omit - exclude specific properties
type UserWithoutEmail = Omit<User, "email">;
// { id: number; name: string; age: number; }

// Record - create object type with specific keys
type UserRoles = "admin" | "user" | "guest";
type RolePermissions = Record<UserRoles, string[]>;
// { admin: string[]; user: string[]; guest: string[]; }`}
        </CodeBlock>

        <CodeBlock title="Custom Mapped Types">
{`// Make all properties nullable
type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

type NullableUser = Nullable<User>;
// { id: number | null; name:string | null; ... }

// Make specific properties optional
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

type UserWithOptionalEmail = Optional<User, "email">;
// id, name, age required; email optional

// Deep readonly
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Conditional Types</h2>

        <CodeBlock title="Basic Conditional Types">
{`// Syntax: T extends U ? X : Y
// "If T is assignable to U, type is X, otherwise Y"

type IsString<T> = T extends string ? true : false;

type A = IsString<string>;  // true
type B = IsString<number>;  // false

// Practical: Extract return type
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function getUser() {
  return { id: 1, name: "John" };
}

type UserType = ReturnType<typeof getUser>;
// { id: number; name: string; }`}
        </CodeBlock>

        <CodeBlock title="Distributive Conditional Types">
{`// Union types distribute over conditionals
type ToArray<T> = T extends any ? T[] : never;

type StringOrNumberArray = ToArray<string | number>;
// string[] | number[] (not (string | number)[])

// Exclude - remove types from union
type T1 = Exclude<"a" | "b" | "c", "a">;  // "b" | "c"
type T2 = Exclude<string | number | boolean, boolean>;  // string | number

// Extract - keep only specific types
type T3 = Extract<"a" | "b" | "c", "a" | "f">;  // "a"
type T4 = Extract<string | number | boolean, boolean>;  // boolean

// NonNullable - remove null and undefined
type T5 = NonNullable<string | null | undefined>;  // string`}
        </CodeBlock>

        <CodeBlock title="Advanced Conditionals with infer">
{`// Extract parameters from function type
type Parameters<T> = T extends (...args: infer P) => any ? P : never;

function createUser(name: string, age: number) {
  return { name, age };
}

type Params = Parameters<typeof createUser>;  // [string, number]

// Extract array element type
type ArrayElement<T> = T extends (infer E)[] ? E : never;

type Numbers = ArrayElement<number[]>;  // number
type Users = ArrayElement<User[]>;      // User

// Extract Promise resolved type
type Awaited<T> = T extends Promise<infer U> ? U : T;

type ResolvedUser = Awaited<Promise<User>>;  // User
type ResolvedString = Awaited<string>;       // string`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Template Literal Types</h2>

        <CodeBlock title="String Manipulation">
{`// Create types from string patterns
type EventName = "click" | "focus" | "blur";

type EventHandler = \`on\${Capitalize<EventName>}\`;
// "onClick" | "onFocus" | "onBlur"

type SCREAMING = Uppercase<EventName>;
// "CLICK" | "FOCUS" | "BLUR"

type quiet = Lowercase<SCREAMING>;
// "click" | "focus" | "blur"

// Real-world: CSS properties
type CSSProperty = "margin" | "padding" | "border";
type Side = "top" | "right" | "bottom" | "left";

type CSSPropertyWithSide = \`\${CSSProperty}\${Capitalize<Side>}\`;
// "marginTop" | "marginRight" | ... | "borderLeft"`}
        </CodeBlock>

        <CodeBlock title="Advanced Template Literals">
{`// HTTP Methods
type Method = "GET" | "POST" | "PUT" | "DELETE";
type Endpoint = "/users" | "/posts" | "/comments";

type Route = \`\${Method} \${Endpoint}\`;
// "GET /users" | "GET /posts" | ... | "DELETE /comments"

// URL Builder
type Protocol = "http" | "https";
type Domain = "example.com" | "api.example.com";
type Path = "/api/users" | "/api/posts";

type URL = \`\${Protocol}://\${Domain}\${Path}\`;
// "http://example.com/api/users" | "https://api.example.com/api/posts" ...`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">keyof & typeof</h2>

        <CodeBlock title="keyof - Extract Keys">
{`interface User {
  id: number;
  name: string;
  email: string;
}

type UserKeys = keyof User;  // "id" | "name" | "email"

// Use in functions
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user: User = { id: 1, name: "John", email: "john@example.com" };
const name = getProperty(user, "name");  // string
const id = getProperty(user, "id");      // number`}
        </CodeBlock>

        <CodeBlock title="typeof - Extract Type from Value">
{`const config = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  retries: 3,
  headers: {
    "Content-Type": "application/json",
  },
};

type Config = typeof config;
// {
//   apiUrl: string;
//   timeout: number;
//   retries: number;
//   headers: { "Content-Type": string; };
// }

// Works with functions too
function calculateTotal(price: number, tax: number) {
  return price + tax;
}

type CalculateTotal = typeof calculateTotal;
// (price: number, tax: number) => number`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Index Signatures</h2>

        <CodeBlock title="Dynamic Object Properties">
{`// Basic index signature
interface StringMap {
  [key: string]: string;
}

const translations: StringMap = {
  hello: "bonjour",
  goodbye: "au revoir",
};

// With known properties
interface Config {
  name: string;
  version: number;
  [key: string]: string | number;  // Allow additional properties
}

const config: Config = {
  name: "MyApp",
  version: 1,
  author: "John",    // ✅ allowed
  year: 2024,        // ✅ allowed
};

// Record utility (cleaner)
type Dictionary = Record<string, string>;
type NumericMap = Record<string, number>;`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Discriminated Unions (Advanced)</h2>

        <CodeBlock title="Type-Safe State Machines">
{`// API Response State
type ApiState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

function handleState<T>(state: ApiState<T>) {
  switch (state.status) {
    case "idle":
      return "Not started";
    case "loading":
      return "Loading...";
    case "success":
      return \`Data: \${JSON.stringify(state.data)}\`;
    case "error":
      return \`Error: \${state.error}\`;
  }
}

// Shape API
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; sideLength: number }
  | { kind: "rectangle"; width: number; height: number };

function calculateArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
    case "rectangle":
      return shape.width * shape.height;
  }
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Recursive Types</h2>

        <CodeBlock title="Nested Structures">
{`// JSON type
type JSONValue = 
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };

const data: JSONValue = {
  name: "John",
  age: 30,
  isActive: true,
  hobbies: ["reading", "coding"],
  address: {
    street: "123 Main St",
    city: "NYC",
    coordinates: {
      lat: 40.7128,
      lng: -74.0060,
    },
  },
};

// File tree
interface FileNode {
  name: string;
  type: "file" | "directory";
  children?: FileNode[];
}

const fileTree: FileNode = {
  name: "src",
  type: "directory",
  children: [
    { name: "index.ts", type: "file" },
    {
      name: "components",
      type: "directory",
      children: [
        { name: "Button.tsx", type: "file" },
        { name: "Input.tsx", type: "file" },
      ],
    },
  ],
};`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Type Guards</h2>

        <CodeBlock title="Custom Type Guards">
{`// User-defined type guard
function isString(value: unknown): value is string {
  return typeof value === "string";
}

function processValue(value: unknown) {
  if (isString(value)) {
    console.log(value.toUpperCase());  // ✅ TypeScript knows it's string
  }
}

// Object type guard
interface Cat {
  type: "cat";
  meow: () => void;
}

interface Dog {
  type: "dog";
  bark: () => void;
}

type Pet = Cat | Dog;

function isCat(pet: Pet): pet is Cat {
  return pet.type === "cat";
}

function handlePet(pet: Pet) {
  if (isCat(pet)) {
    pet.meow();  // ✅ TypeScript knows it's Cat
  } else {
    pet.bark();  // ✅ TypeScript knows it's Dog
  }
}

// Array type guard
function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === "string");
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Branded Types (Nominal Typing)</h2>

        <CodeBlock title="Prevent Mixing Similar Types">
{`// Problem: TypeScript sees these as the same
type UserId = number;
type ProductId = number;

function getUser(id: UserId) { /* ... */ }
function getProduct(id: ProductId) { /* ... */ }

const userId: UserId = 123;
const productId: ProductId = 456;

getUser(productId);  // ❌ Should error, but doesn't!

// Solution: Branded types
type Brand<K, T> = K & { __brand: T };

type UserId = Brand<number, "UserId">;
type ProductId = Brand<number, "ProductId">;

// Helper functions
function createUserId(id: number): UserId {
  return id as UserId;
}

function createProductId(id: number): ProductId {
  return id as ProductId;
}

const userId = createUserId(123);
const productId = createProductId(456);

// getUser(productId);  // ✅ Now this is an error!
getUser(userId);  // ✅ Works!`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Real-World Patterns</h2>

        <CodeBlock title="Builder Pattern with Types">
{`class QueryBuilder<T> {
  private filters: Array<(item: T) => boolean> = [];
  private sortFn?: (a: T, b: T) => number;
  private limitValue?: number;

  where(predicate: (item: T) => boolean): this {
    this.filters.push(predicate);
    return this;
  }

  sort(compareFn: (a: T, b: T) => number): this {
    this.sortFn = compareFn;
    return this;
  }

  limit(n: number): this {
    this.limitValue = n;
    return this;
  }

  execute(data: T[]): T[] {
    let result = data.filter(item => 
      this.filters.every(filter => filter(item))
    );

    if (this.sortFn) {
      result = result.sort(this.sortFn);
    }

    if (this.limitValue) {
      result = result.slice(0, this.limitValue);
    }

    return result;
  }
}

// Usage
interface User {
  id: number;
  name: string;
  age: number;
}

const users: User[] = [
  { id: 1, name: "John", age: 30 },
  { id: 2, name: "Jane", age: 25 },
  { id: 3, name: "Bob", age: 35 },
];

const result = new QueryBuilder<User>()
  .where(user => user.age > 25)
  .sort((a, b) => a.name.localeCompare(b.name))
  .limit(2)
  .execute(users);`}
        </CodeBlock>

        <CodeBlock title="Type-Safe Event Emitter">
{`type EventMap = {
  "user:login": { userId: string; timestamp: Date };
  "user:logout": { userId: string };
  "post:created": { postId: string; authorId: string };
};

class TypedEventEmitter<T extends Record<string, any>> {
  private listeners: {
    [K in keyof T]?: Array<(data: T[K]) => void>;
  } = {};

  on<K extends keyof T>(event: K, callback: (data: T[K]) => void): void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event]!.push(callback);
  }

  emit<K extends keyof T>(event: K, data: T[K]): void {
    const callbacks = this.listeners[event];
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }
}

// Usage
const emitter = new TypedEventEmitter<EventMap>();

emitter.on("user:login", (data) => {
  console.log(\`User \${data.userId} logged in at \${data.timestamp}\`);
});

emitter.emit("user:login", {
  userId: "123",
  timestamp: new Date(),
});

// emitter.emit("user:login", { userId: 123 });  // ❌ Error! userId must be string`}
        </CodeBlock>

        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3">🎯 When to Use Advanced Types</h3>
          <ul className="space-y-2 text-gray-800">
            <li><strong>Utility Types:</strong> Daily - transforming existing types</li>
            <li><strong>Mapped Types:</strong> Libraries - creating flexible APIs</li>
            <li><strong>Conditional Types:</strong> Generic utilities - type transformations</li>
            <li><strong>Template Literals:</strong> Type-safe strings - routes, CSS, etc.</li>
            <li><strong>Discriminated Unions:</strong> State management - type-safe states</li>
            <li><strong>Type Guards:</strong> Runtime checks - narrowing unknown types</li>
          </ul>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-blue-900">🎓 You've Completed TypeScript Mastery!</h3>
          <p className="text-gray-700 text-lg mb-4">
            Congratulations! You now know TypeScript at a professional level. You can:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li>✅ Write type-safe React, Next.js, and Node.js applications</li>
            <li>✅ Use advanced types to create flexible, reusable code</li>
            <li>✅ Catch bugs before they reach production</li>
            <li>✅ Refactor code with confidence</li>
            <li>✅ Build better developer experiences with types</li>
          </ul>
          <p className="text-gray-700 text-lg mt-4 font-semibold">
            Keep practicing and you'll be a TypeScript wizard in no time! 🧙‍♂️✨
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-green-900">📚 Continue Learning</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Build projects - best way to solidify knowledge</li>
            <li>• Read TypeScript documentation - always evolving</li>
            <li>• Contribute to open source - learn from others</li>
            <li>• Share your knowledge - teaching reinforces learning</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 10 Quiz" lessonId="advanced-types" />
      </div>
    </LessonLayout>
  );
}
