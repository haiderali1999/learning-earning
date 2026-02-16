import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Which of the following can ONLY be done with 'type' and NOT with 'interface'?",
    options: [
      "Defining object shapes",
      "Creating union types (e.g., string | number)",
      "Extending other types",
      "Optional properties"
    ],
    correctAnswer: 1,
    explanation: "Union types using the | operator are exclusive to 'type'. Interfaces cannot create unions directly."
  },
  {
    id: 2,
    question: "What is declaration merging?",
    options: [
      "Combining two types with &",
      "Declaring the same interface multiple times and TypeScript merges them",
      "Creating a new type from two existing types",
      "A syntax error in TypeScript"
    ],
    correctAnswer: 1,
    explanation: "Declaration merging is when you declare the same interface name multiple times, and TypeScript automatically combines all the properties. This only works with interfaces, not types."
  },
  {
    id: 3,
    question: "Which convention is commonly recommended?",
    options: [
      "Always use type",
      "Always use interface",
      "Use interface for object shapes (like React props), type for unions/intersections",
      "Never mix them in the same project"
    ],
    correctAnswer: 2,
    explanation: "The popular convention is to use 'interface' for object shapes and React component props, and 'type' for unions, intersections, and utility types."
  },
  {
    id: 4,
    question: "Can interfaces extend other interfaces?",
    options: [
      "No, only types can extend",
      "Yes, using the 'extends' keyword",
      "Yes, but only once",
      "No, you must use intersection types"
    ],
    correctAnswer: 1,
    explanation: "Interfaces can extend other interfaces using the 'extends' keyword, making them great for object-oriented style inheritance."
  },
  {
    id: 5,
    question: "What is true about using interface vs type for React props?",
    options: [
      "You must use interface",
      "You must use type",
      "Both work perfectly fine, it's a style choice",
      "React only supports type"
    ],
    correctAnswer: 2,
    explanation: "Both interface and type work identically for React props. Many teams prefer interface by convention, but type works just as well. Choose one and stay consistent."
  }
];

export default function InterfacesVsTypesLesson() {
  return (
    <LessonLayout
      title="Interfaces vs Types - The Truth"
      description="Stop the confusion once and for all"
      duration="8 min"
      category="Fundamentals"
      prevLesson={{ title: "Type Annotations", href: "/lessons/type-annotations" }}
      nextLesson={{ title: "Generics", href: "/lessons/generics" }}
    >
      <div className="prose max-w-none">
        <h2 className="text-2xl font-bold mt-8 mb-4">The Short Answer</h2>
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-600 p-6 rounded-r-lg mb-8">
          <p className="text-xl font-bold text-green-900 mb-3">
            99% of the time, they're interchangeable. Pick one style and stick with it.
          </p>
          <p className="text-lg text-gray-700 mb-2">
            <strong>Popular convention:</strong>
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li><code className="bg-white px-2 py-1 rounded">interface</code> for object shapes (React props, data models)</li>
            <li><code className="bg-white px-2 py-1 rounded">type</code> for everything else (unions, intersections, utilities)</li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-4">Interfaces - For Object Shapes</h2>

        <CodeBlock title="Basic Interface">
{`interface User {
  id: number;
  name: string;
  email: string;
}

const user: User = {
  id: 1,
  name: "John",
  email: "john@example.com"
};`}
        </CodeBlock>

        <CodeBlock title="Optional & Readonly Properties">
{`interface Product {
  readonly id: number;      // Can't be changed after creation
  name: string;
  description?: string;     // Optional property
  price: number;
  tags?: string[];         // Optional array
}

const product: Product = {
  id: 1,
  name: "Laptop",
  price: 999
  // description and tags are optional
};

// product.id = 2; // ❌ Error! id is readonly`}
        </CodeBlock>

        <CodeBlock title="Interface Extension (Inheritance)">
{`interface Person {
  name: string;
  age: number;
}

// Extend interface - adds more properties
interface Employee extends Person {
  employeeId: number;
  department: string;
}

const employee: Employee = {
  name: "Sarah",
  age: 28,
  employeeId: 12345,
  department: "Engineering"
};

// Multiple extension
interface Manager extends Employee {
  teamSize: number;
  projects: string[];
}
`}
        </CodeBlock>

        <CodeBlock title="Declaration Merging (Interface Superpower!)">
{`// You can declare the same interface multiple times
// TypeScript automatically merges them
interface Config {
  apiUrl: string;
}

interface Config {
  timeout: number;
}

// Result: Config has BOTH properties
const config: Config = {
  apiUrl: "https://api.example.com",
  timeout: 5000
};

// ⭐ This is useful for:
// - Extending third-party library types
// - Module augmentation
// - Plugin architectures`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Types - The Swiss Army Knife</h2>

        <CodeBlock title="Basic Type Alias">
{`type User = {
  id: number;
  name: string;
  email: string;
};

// Looks identical to interface!
const user: User = {
  id: 1,
  name: "John",
  email: "john@example.com"
};`}
        </CodeBlock>

        <CodeBlock title="Union Types (Type's Superpower!)">
{`// type can do this, interface CANNOT
type Status = "idle" | "loading" | "success" | "error";

let requestStatus: Status = "loading"; // ✅
// requestStatus = "invalid"; // ❌ Error!

type ID = number | string;
let userId: ID = 123;      // ✅
userId = "abc-123";        // ✅

type Result = SuccessResult | ErrorResult;
type SuccessResult = { success: true; data: string };
type ErrorResult = { success: false; error: string };

function handleResult(result: Result) {
  if (result.success) {
    console.log(result.data);
  } else {
    console.error(result.error);
  }
}`}
        </CodeBlock>

        <CodeBlock title="Intersection Types">
{`type Person = {
  name: string;
  age: number;
};

type Contact = {
  email: string;
  phone: string;
};

// Combine multiple types into one
type PersonWithContact = Person & Contact;

const john: PersonWithContact = {
  name: "John",
  age: 30,
  email: "john@example.com",
  phone: "555-0123"
};`}
        </CodeBlock>

        <CodeBlock title="Primitive Types & Tuples">
{`// Primitives
type Count = number;
type Message = string;

// Tuples (fixed-length arrays with specific types)
type Coordinate = [number, number];
type RGB = [number, number, number];

const point: Coordinate = [10, 20];
const color: RGB = [255, 128, 0];

// Named tuples (TypeScript 4.0+)
type User = [id: number, name: string, isActive: boolean];
const user: User = [1, "John", true];`}
        </CodeBlock>

        <CodeBlock title="Mapped Types & Utility Types">
{`// type can create dynamic types
type ReadonlyUser<T> = {
  readonly [K in keyof T]: T[K];
};

type User = {
  name: string;
  age: number;
};

type ImmutableUser = ReadonlyUser<User>;
// Results in:
// {
//   readonly name: string;
//   readonly age: number;
// }

// Built-in utility types work with 'type'
type PartialUser = Partial<User>;     // All properties optional
type RequiredUser = Required<User>;   // All properties required
type PickedUser = Pick<User, "name">; // Only 'name' property`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">The Real Differences</h2>

        <div className="overflow-x-auto my-8">
          <table className="min-w-full bg-white border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left font-bold">Feature</th>
                <th className="px-4 py-3 text-left font-bold">Interface</th>
                <th className="px-4 py-3 text-left font-bold">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-4 py-3">Object shapes</td>
                <td className="px-4 py-3">✅ Yes</td>
                <td className="px-4 py-3">✅ Yes</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Extension/Inheritance</td>
                <td className="px-4 py-3">✅ extends</td>
                <td className="px-4 py-3">✅ & (intersection)</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Union types</td>
                <td className="px-4 py-3">❌ No</td>
                <td className="px-4 py-3">✅ Yes (| operator)</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Primitives</td>
                <td className="px-4 py-3">❌ No</td>
                <td className="px-4 py-3">✅ Yes</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Tuples</td>
                <td className="px-4 py-3">❌ No</td>
                <td className="px-4 py-3">✅ Yes</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Declaration merging</td>
                <td className="px-4 py-3">✅ Yes</td>
                <td className="px-4 py-3">❌ No (error)</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Mapped types</td>
                <td className="px-4 py-3">❌ Limited</td>
                <td className="px-4 py-3">✅ Full support</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-4">Real-World Usage Patterns</h2>

        <CodeBlock title="React Props - Use Interface">
{`// ✅ Common convention: interface for React props
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
}

function Button({ label, onClick, variant = "primary", disabled }: ButtonProps) {
  return <button onClick={onClick} disabled={disabled}>{label}</button>;
}`}
        </CodeBlock>

        <CodeBlock title="API Response Types - Use Type">
{`// ✅ Use type for unions and complex structures
type ApiResponse<T> = 
  | { status: "success"; data: T }
  | { status: "error"; error: string }
  | { status: "loading" };

type User = {
  id: number;
  name: string;
};

type UserResponse = ApiResponse<User>;

function handleResponse(response: UserResponse) {
  if (response.status === "success") {
    console.log(response.data.name);
  } else if (response.status === "error") {
    console.error(response.error);
  }
}`}
        </CodeBlock>

        <CodeBlock title="Data Models - Either Works">
{`// Both are fine for simple object shapes
interface UserInterface {
  id: number;
  name: string;
  email: string;
}

type UserType = {
  id: number;
  name: string;
  email: string;
};

// Pick one style and be consistent in your codebase!`}
        </CodeBlock>

        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3">🎯 Recommended Convention</h3>
          <div className="space-y-3 text-gray-800">
            <div>
              <p className="font-semibold">Use <code className="bg-white px-2 py-1 rounded">interface</code> for:</p>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>React component props</li>
                <li>Object shapes and data models</li>
                <li>Public APIs that might need extension</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold">Use <code className="bg-white px-2 py-1 rounded">type</code> for:</p>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>Union types ("success" | "error" | "loading")</li>
                <li>Intersection types (combining multiple types)</li>
                <li>Utility types and mapped types</li>
                <li>Function types</li>
                <li>Tuples and primitives</li>
              </ul>
            </div>
            <p className="font-semibold mt-4">
              Most importantly: <span className="text-yellow-900">Be consistent within your project!</span>
            </p>
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-blue-900">💡 Remember</h3>
          <p className="text-gray-700 text-lg">
            Don't overthink it. Both are great. If you need unions or mapped types, use <code className="bg-white px-2 py-1 rounded">type</code>. 
            For simple objects and React props, many teams prefer <code className="bg-white px-2 py-1 rounded">interface</code>. 
            The TypeScript team says: "Use what works for you, stay consistent."
          </p>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 3 Quiz" lessonId="interfaces-vs-types" />
      </div>
    </LessonLayout>
  );
}
