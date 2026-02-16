import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the golden rule of type annotations?",
    options: [
      "Always annotate everything",
      "Never use annotations",
      "Let TypeScript infer when obvious, annotate when not",
      "Only annotate function returns"
    ],
    correctAnswer: 2,
    explanation: "The best practice is to let TypeScript's inference work when it's obvious (like let x = 5), and only add explicit annotations when necessary (like function parameters)."
  },
  {
    id: 2,
    question: "When MUST you annotate types?",
    options: [
      "Only when TypeScript shows an error",
      "Always for variables",
      "For function parameters (always required)",
      "Never, inference handles everything"
    ],
    correctAnswer: 2,
    explanation: "Function parameters must always be annotated because TypeScript cannot infer what types you intend to pass to a function. Without annotations, parameters default to 'any'."
  },
  {
    id: 3,
    question: "What type does this variable have? let count = 42;",
    options: ["any", "number", "integer", "unknown"],
    correctAnswer: 1,
    explanation: "TypeScript infers 'number' from the value 42. You don't need to write 'let count: number = 42'."
  },
  {
    id: 4,
    question: "What happens if you declare a variable without initialization and without annotation?",
    options: [
      "TypeScript infers the type from later usage",
      "It gets type 'any' (dangerous!)",
      "It causes a compilation error",
      "TypeScript assigns 'unknown' type"
    ],
    correctAnswer: 1,
    explanation: "Without annotation or initialization, TypeScript assigns 'any' type, which defeats the purpose of TypeScript. Always annotate: 'let name: string;'"
  },
  {
    id: 5,
    question: "Which annotation style is preferred for arrays?",
    options: ["Array<number>", "number[]", "Both are equally good", "[number]"],
    correctAnswer: 1,
    explanation: "While both 'number[]' and 'Array<number>' work, 'number[]' is more commonly used and considered cleaner/more readable."
  }
];

export default function TypeAnnotationsLesson() {
  return (
    <LessonLayout
      title="Type Annotations & Type Inference"
      description="Master the foundation of TypeScript"
      duration="10 min"
      category="Fundamentals"
      prevLesson={{ title: "Why TypeScript?", href: "/lessons/why-typescript" }}
      nextLesson={{ title: "Interfaces vs Types", href: "/lessons/interfaces-vs-types" }}
    >
      <div className="prose max-w-none">
        <h2 className="text-2xl font-bold mt-8 mb-4">The Golden Rule</h2>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-600 p-6 rounded-r-lg mb-8">
          <p className="text-xl font-bold text-blue-900 mb-2">
            Let TypeScript infer when it's obvious. Annotate when it's not.
          </p>
          <p className="text-gray-700">
            This one rule will make your TypeScript code clean and professional.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-4">Type Inference - Let TypeScript Work For You</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          TypeScript is smart. If it can figure out the type, don't repeat yourself.
        </p>

        <CodeBlock title="✅ Good - TypeScript Knows">
{`// TypeScript infers: number
let age = 25;

// TypeScript infers: string
let name = "John";

// TypeScript infers: boolean
let isActive = true;

// TypeScript infers: number[] (array of numbers)
let scores = [95, 87, 92];

// TypeScript infers: { name: string; age: number }
let user = {
  name: "Sarah",
  age: 30
};`}
        </CodeBlock>

        <CodeBlock title="❌ Bad - Unnecessary Annotations">
{`// Don't do this! TypeScript already knows
let age: number = 25; // ❌ Redundant
let name: string = "John"; // ❌ Redundant
let isActive: boolean = true; // ❌ Redundant`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">When You MUST Annotate</h2>

        <h3 className="text-xl font-bold mt-8 mb-3">1. Function Parameters (Always!)</h3>
        <CodeBlock>
{`// ✅ Always annotate parameters
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

// ✅ With multiple parameters
function addUser(name: string, age: number, isAdmin: boolean) {
  // TypeScript knows the types inside
  console.log(name.toUpperCase()); // ✅ Works
  console.log(age.toFixed(2)); // ✅ Works
}

// ❌ Without annotations - dangerous!
function broken(name, age) {
  // TypeScript has no idea what these are
  // Everything is 'any' - defeats the purpose!
}`}
        </CodeBlock>

        <h3 className="text-xl font-bold mt-8 mb-3">2. Function Return Types (Recommended)</h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          TypeScript can infer return types, but explicit returns catch mistakes early.
        </p>
        <CodeBlock>
{`// ✅ Good - Explicit return type
function calculateTotal(price: number, tax: number): number {
  return price + tax;
  // If you accidentally return a string, TypeScript catches it!
}

// Also good - TypeScript infers 'number'
function multiply(a: number, b: number) {
  return a * b; // TypeScript knows this returns number
}

// ✅ Best for public APIs and complex functions
function processUser(id: string): { name: string; email: string } {
  // TypeScript ensures you return the right structure
  return { name: "John", email: "john@example.com" };
}`}
        </CodeBlock>

        <h3 className="text-xl font-bold mt-8 mb-3">3. Uninitialized Variables</h3>
        <CodeBlock>
{`// ✅ Must annotate - TypeScript can't infer yet
let username: string;
// ... later
username = "John";

// ✅ Array that starts empty
let numbers: number[] = [];
numbers.push(1);
numbers.push(2);

// ❌ Without annotation
let data; // Type is 'any' - bad!
data = "string";
data = 123; // No error, but defeats TypeScript's purpose`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Common Types You'll Use Daily</h2>

        <CodeBlock title="Primitives">
{`let id: number = 123;
let username: string = "john_doe";
let isLoggedIn: boolean = true;
let data: null = null;
let notDefined: undefined = undefined;`}
        </CodeBlock>

        <CodeBlock title="Arrays - Two Ways (Both Work)">
{`// Style 1: Type[]
let numbers: number[] = [1, 2, 3];
let names: string[] = ["Alice", "Bob"];

// Style 2: Array<Type>
let numbers2: Array<number> = [1, 2, 3];
let names2: Array<string> = ["Alice", "Bob"];

// Use Type[] - it's more common and cleaner`}
        </CodeBlock>

        <CodeBlock title="Objects">
{`// Inline type annotation
let user: { name: string; age: number } = {
  name: "John",
  age: 30
};

// Optional properties with ?
let settings: { theme: string; notifications?: boolean } = {
  theme: "dark"
  // notifications is optional
};

// Readonly properties
let config: { readonly apiKey: string } = {
  apiKey: "abc123"
};
// config.apiKey = "new"; // ❌ Error! Can't modify readonly`}
        </CodeBlock>

        <CodeBlock title="Any (Use Sparingly!)">
{`// any = "Turn off TypeScript for this variable"
let data: any = "hello";
data = 123; // No error
data = true; // No error
data.anything.goes(); // No error - dangerous!

// ⚠️ Use 'any' only when:
// 1. Migrating JavaScript to TypeScript gradually
// 2. Working with truly dynamic data (rare)
// 3. Third-party library with no types

// Better alternatives exist (you'll learn later): unknown, generics`}
        </CodeBlock>

        <CodeBlock title="Functions">
{`// Function declaration
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function
const multiply = (a: number, b: number): number => {
  return a * b;
};

// Arrow function (concise)
const divide = (a: number, b: number): number => a / b;

// Optional parameters with ?
function greet(name: string, greeting?: string): string {
  return \`\${greeting || "Hello"}, \${name}!\`;
}

// Default parameters (type inferred from default)
function createUser(name: string, role = "user") {
  // role is inferred as string
  return { name, role };
}

// Rest parameters
function sum(...numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0);
}

// Void - for functions that don't return
function logMessage(message: string): void {
  console.log(message);
  // No return statement needed
}

// Never - for functions that never return
function throwError(message: string): never {
  throw new Error(message);
  // Function never completes normally
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">The Mental Model</h2>
        <div className="space-y-4 my-8">
          <div className="bg-green-50 border-l-4 border-green-500 p-4">
            <p className="font-semibold text-green-900">✅ DO: Let TypeScript infer from initialization</p>
            <code className="text-sm">let count = 0; // TypeScript knows it's number</code>
          </div>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <p className="font-semibold text-blue-900">✅ DO: Always annotate function parameters</p>
            <code className="text-sm">function greet(name: string) {`{ }`}</code>
          </div>
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
            <p className="font-semibold text-purple-900">✅ DO: Annotate when declaring without initializing</p>
            <code className="text-sm">let username: string;</code>
          </div>
          <div className="bg-red-50 border-l-4 border-red-500 p-4">
            <p className="font-semibold text-red-900">❌ AVOID: Redundant annotations</p>
            <code className="text-sm">let count: number = 0; // Type is obvious from 0</code>
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3">🎯 Practice Exercise</h3>
          <p className="text-gray-800 mb-4">
            Look at your existing JavaScript code. Add type annotations to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>All function parameters</li>
            <li>Function return types (optional but recommended)</li>
            <li>Variables declared without initialization</li>
          </ul>
          <p className="text-gray-800 mt-4 font-semibold">
            Let TypeScript infer everything else. You'll have clean, type-safe code in no time!
          </p>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 2 Quiz" lessonId="type-annotations" />
      </div>
    </LessonLayout>
  );
}
