import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the main purpose of generics in TypeScript?",
    options: [
      "To make code run faster",
      "To write reusable code that works with multiple types while preserving type safety",
      "To create classes only",
      "To avoid using any type"
    ],
    correctAnswer: 1,
    explanation: "Generics allow you to write flexible, reusable code that works with multiple types while maintaining full type safety. They're like 'type variables'."
  },
  {
    id: 2,
    question: "What does <T> represent in a function?",
    options: [
      "A required string parameter",
      "A type parameter that will be filled in when the function is called",
      "A template",
      "A generic class"
    ],
    correctAnswer: 1,
    explanation: "<T> is a type parameter (type variable) that gets filled in with the actual type when you call the function. T is just a convention; you can use any name."
  },
  {
    id: 3,
    question: "What is a generic constraint?",
    options: [
      "A limit on how many times you can use generics",
      "Using 'extends' to ensure a generic type has certain properties",
      "A syntax error",
      "A way to make code slower"
    ],
    correctAnswer: 1,
    explanation: "Generic constraints use 'extends' to ensure the generic type has certain properties or extends certain types. Example: <T extends { length: number }> ensures T has a length property."
  },
  {
    id: 4,
    question: "Which built-in TypeScript type is generic?",
    options: ["string", "number", "Array<T>", "boolean"],
    correctAnswer: 2,
    explanation: "Array<T> is generic - T represents the type of elements in the array. Array<number> is an array of numbers, Array<string> is an array of strings."
  },
  {
    id: 5,
    question: "When should you use generics?",
    options: [
      "Always, for every function",
      "Never, they're too complex",
      "When a function works the same way with multiple types",
      "Only in classes"
    ],
    correctAnswer: 2,
    explanation: "Use generics when your function or class works the same way with multiple types. Don't use them if your function only works with one specific type."
  }
];

export default function GenericsLesson() {
  return (
    <LessonLayout
      title="Generics - Write Reusable Code"
      description="The most powerful TypeScript feature"
      duration="15 min"
      category="Fundamentals"
      prevLesson={{ title: "Interfaces vs Types", href: "/lessons/interfaces-vs-types" }}
      nextLesson={{ title: "Union & Intersection Types", href: "/lessons/union-intersection" }}
    >
      <div className="prose max-w-none">
        <h2 className="text-2xl font-bold mt-8 mb-4">What Problem Do Generics Solve?</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Imagine you need a function that returns the first item from any array. Without generics, you have two bad choices:
        </p>

        <CodeBlock title="❌ Bad Option 1: Lose Type Safety">
{`function getFirst(arr: any[]): any {
  return arr[0];
}

const numbers = [1, 2, 3];
const first = getFirst(numbers); // first is 'any' - we lost the type!
// first. // No autocomplete 😢`}
        </CodeBlock>

        <CodeBlock title="❌ Bad Option 2: Write Same Function Multiple Times">
{`function getFirstNumber(arr: number[]): number {
  return arr[0];
}

function getFirstString(arr: string[]): string {
  return arr[0];
}

function getFirstUser(arr: User[]): User {
  return arr[0];
}

// This is ridiculous! 🤦‍♂️`}
        </CodeBlock>

        <CodeBlock title="✅ Generics - Perfect Solution">
{`function getFirst<T>(arr: T[]): T {
  return arr[0];
}

const numbers = [1, 2, 3];
const first = getFirst(numbers); // TypeScript knows first is number! ✨
// first. // Full autocomplete! toFixed, toExponential, etc.

const names = ["Alice", "Bob"];
const firstName = getFirst(names); // TypeScript knows it's string! ✨
// firstName. // Full autocomplete! toUpperCase, toLowerCase, etc.`}
        </CodeBlock>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-600 p-6 rounded-r-lg my-8">
          <p className="text-xl font-bold text-blue-900 mb-2">
            Generics = "Placeholder types that get filled in when you use the function"
          </p>
          <p className="text-gray-700">
            Think of <code className="bg-white px-2 py-1 rounded">&lt;T&gt;</code> as a variable for types, just like <code className="bg-white px-2 py-1 rounded">x</code> is a variable for values.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-4">Generic Function Syntax</h2>

        <CodeBlock title="Basic Generic Function">
{`// T is a type parameter (like a variable for types)
function identity<T>(value: T): T {
  return value;
}

// TypeScript infers T automatically
const num = identity(42);        // T is number
const str = identity("hello");   // T is string
const bool = identity(true);     // T is boolean

// Or explicitly specify T (rarely needed)
const num2 = identity<number>(42);`}
        </CodeBlock>

        <CodeBlock title="Multiple Type Parameters">
{`function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const result = pair("age", 25);  // [string, number]
const result2 = pair(true, "yes"); // [boolean, string]

// Common in key-value operations
function createMap<K, V>(key: K, value: V): Map<K, V> {
  const map = new Map<K, V>();
  map.set(key, value);
  return map;
}`}
        </CodeBlock>

        <CodeBlock title="Real-World Example: API Fetch Function">
{`// ⭐ This is how you'd type a fetch wrapper
async function fetchData<T>(url: string): Promise<T> {
  const response = await fetch(url);
  const data = await response.json();
  return data as T;
}

type User = {
  id: number;
  name: string;
  email: string;
};

type Post = {
  id: number;
  title: string;
  body: string;
};

// TypeScript knows what you get!
const user = await fetchData<User>("/api/user/1");
console.log(user.name); // ✅ Autocomplete works!

const posts = await fetchData<Post[]>("/api/posts");
posts.forEach(post => console.log(post.title)); // ✅ Autocomplete!`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Generic Constraints</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Sometimes you need T to have certain properties. Use <code className="bg-white px-2 py-1 rounded">extends</code>:
        </p>

        <CodeBlock title="Constraint: T Must Have a Length Property">
{`function logLength<T extends { length: number }>(item: T): T {
  console.log(\`Length: \${item.length}\`);
  return item;
}

logLength("hello");        // ✅ string has length
logLength([1, 2, 3]);      // ✅ array has length
logLength({ length: 10 }); // ✅ object has length
// logLength(123);         // ❌ Error! number doesn't have length`}
        </CodeBlock>

        <CodeBlock title="Constraint: T Must Be a Specific Type">
{`// T must be either string or number
function double<T extends string | number>(value: T): string {
  if (typeof value === "string") {
    return value + value;
  }
  return String(value * 2);
}

double("hello");  // "hellohello"
double(5);        // "10"
// double(true);  // ❌ Error! boolean not allowed`}
        </CodeBlock>

        <CodeBlock title="Constraint: Working with Object Keys">
{`// One of the most useful constraints!
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = {
  name: "John",
  age: 30,
  email: "john@example.com"
};

const name = getProperty(user, "name");   // ✅ Type is string
const age = getProperty(user, "age");     // ✅ Type is number
// const wrong = getProperty(user, "xyz"); // ❌ Error! "xyz" is not a key`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Generic Interfaces & Types</h2>

        <CodeBlock title="Generic Interface">
{`interface Box<T> {
  value: T;
}

const numberBox: Box<number> = { value: 42 };
const stringBox: Box<string> = { value: "hello" };

// Generic interface with methods
interface Repository<T> {
  getAll(): T[];
  getById(id: number): T | undefined;
  create(item: T): T;
  update(id: number, item: T): T;
  delete(id: number): void;
}

type User = { id: number; name: string };

const userRepo: Repository<User> = {
  getAll: () => [],
  getById: (id) => undefined,
  create: (user) => user,
  update: (id, user) => user,
  delete: (id) => {}
};`}
        </CodeBlock>

        <CodeBlock title="Generic Type Alias">
{`type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

// Usage
function divide(a: number, b: number): Result<number, string> {
  if (b === 0) {
    return { success: false, error: "Division by zero" };
  }
  return { success: true, data: a / b };
}

const result = divide(10, 2);
if (result.success) {
  console.log(result.data); // TypeScript knows this exists
} else {
  console.log(result.error); // TypeScript knows this exists
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Built-in Generic Types You'll Use Daily</h2>

        <CodeBlock title="Array<T>">
{`// Array is generic!
const numbers: Array<number> = [1, 2, 3];
const names: Array<string> = ["Alice", "Bob"];

// Same as:
const numbers2: number[] = [1, 2, 3];
const names2: string[] = ["Alice", "Bob"];`}
        </CodeBlock>

        <CodeBlock title="Promise<T>">
{`// Every async function returns Promise<T>
async function fetchUser(): Promise<User> {
  const response = await fetch("/api/user");
  return response.json();
}

// Long form
function fetchUser2(): Promise<User> {
  return fetch("/api/user").then(res => res.json());
}`}
        </CodeBlock>

        <CodeBlock title="Record<K, V> - Object with Specific Keys">
{`// Record<Keys, ValueType>
type UserRoles = "admin" | "user" | "guest";

const permissions: Record<UserRoles, string[]> = {
  admin: ["read", "write", "delete"],
  user: ["read", "write"],
  guest: ["read"]
};

// Ensure all roles are defined!
// const incomplete: Record<UserRoles, string[]> = {
//   admin: ["read"],
//   user: ["read"]
//   // ❌ Error! Missing 'guest'
// };`}
        </CodeBlock>

        <CodeBlock title="Partial<T>, Required<T>, Readonly<T>">
{`type User = {
  id: number;
  name: string;
  email: string;
};

// Partial - all properties optional
type PartialUser = Partial<User>;
// { id?: number; name?: string; email?: string; }

// Required - all properties required (removes optional)
type RequiredUser = Required<PartialUser>;
// { id: number; name: string; email: string; }

// Readonly - can't modify
type ReadonlyUser = Readonly<User>;
const user: ReadonlyUser = { id: 1, name: "John", email: "john@example.com" };
// user.name = "Jane"; // ❌ Error! readonly`}
        </CodeBlock>

        <CodeBlock title="Pick<T, Keys> & Omit<T, Keys>">
{`type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
};

// Pick - select specific properties
type PublicUser = Pick<User, "id" | "name" | "email">;
// { id: number; name: string; email: string; }

// Omit - exclude specific properties
type UserWithoutPassword = Omit<User, "password">;
// { id: number; name: string; email: string; createdAt: Date; }`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Real-World Patterns</h2>

        <CodeBlock title="Generic React Component (Preview!)">
{`interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

// Usage
<List 
  items={[1, 2, 3]} 
  renderItem={(num) => <span>{num * 2}</span>} 
/>

<List 
  items={users} 
  renderItem={(user) => <span>{user.name}</span>} 
/>`}
        </CodeBlock>

        <CodeBlock title="Generic API Response Handler">
{`type ApiResponse<T> = {
  data: T;
  status: number;
  message: string;
};

async function apiCall<T>(url: string): Promise<ApiResponse<T>> {
  const response = await fetch(url);
  return response.json();
}

// Usage
const userResponse = await apiCall<User>("/api/user/1");
console.log(userResponse.data.name); // Full type safety!

const postsResponse = await apiCall<Post[]>("/api/posts");
postsResponse.data.forEach(post => console.log(post.title));`}
        </CodeBlock>

        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3">🎯 When to Use Generics</h3>
          <ul className="space-y-2 text-gray-800">
            <li className="flex items-start">
              <span className="font-bold mr-2">✅</span>
              <span>Your function works with multiple types the same way</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">✅</span>
              <span>You want to preserve type information through operations</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">✅</span>
              <span>You're building reusable libraries or utilities</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">❌</span>
              <span>Function only works with one specific type (just use that type!)</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">❌</span>
              <span>You find yourself using <code className="bg-white px-2 py-1 rounded">any</code> (generics are almost always better)</span>
            </li>
          </ul>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-blue-900">🧠 Remember</h3>
          <p className="text-gray-700 text-lg">
            Generics seem complex at first, but they're just "type variables". Once it clicks, 
            you'll use them everywhere. They're the secret to writing flexible, reusable, type-safe code!
          </p>
          <p className="text-gray-700 text-lg mt-3 font-semibold">
            If you understand generics, you understand 80% of advanced TypeScript! 🎉
          </p>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 4 Quiz" lessonId="generics" />
      </div>
    </LessonLayout>
  );
}
