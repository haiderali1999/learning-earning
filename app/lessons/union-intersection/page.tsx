import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What does the | operator represent in TypeScript?",
    options: [
      "Bitwise OR",
      "Union type - value can be one of several types",
      "Intersection type",
      "Optional property"
    ],
    correctAnswer: 1,
    explanation: "The | operator creates union types, meaning the value can be one of the specified types. Example: string | number means the value can be either a string OR a number."
  },
  {
    id: 2,
    question: "What does the & operator do?",
    options: [
      "Creates a union",
      "Creates an intersection - combines all properties from multiple types",
      "Checks equality",
      "Creates an optional type"
    ],
    correctAnswer: 1,
    explanation: "The & operator creates intersection types, combining all properties from multiple types into one. The resulting type must satisfy ALL combined types."
  },
  {
    id: 3,
    question: "What is a discriminated union?",
    options: [
      "A union that is not allowed",
      "A union where all types share a common property with unique values",
      "A special TypeScript keyword",
      "An intersection type"
    ],
    correctAnswer: 1,
    explanation: "A discriminated union uses a common property (like 'type' or 'status') with unique values to distinguish between union members, making it type-safe to determine which type you have."
  },
  {
    id: 4,
    question: "When do you use union types?",
    options: [
      "When combining object features",
      "When a value can be one of several types",
      "When you need all properties from multiple types",
      "Only with classes"
    ],
    correctAnswer: 1,
    explanation: "Use union types when a value can be one of several types. Common examples: 'idle' | 'loading' | 'error', string | number, SuccessResponse | ErrorResponse."
  },
  {
    id: 5,
    question: "When do you use intersection types?",
    options: [
      "When merging multiple types' properties into one",
      "When creating optional properties",
      "When creating discriminated unions",
      "Only with primitives"
    ],
    correctAnswer: 0,
    explanation: "Use intersection types to combine multiple types into one, requiring all properties from each type. Great for mixins and adding capabilities to objects."
  }
];

export default function UnionIntersectionLesson() {
  return (
    <LessonLayout
      title="Union & Intersection Types"
      description="Combine types like a boss"
      duration="10 min"
      category="Fundamentals"
      prevLesson={{ title: "Generics", href: "/lessons/generics" }}
      nextLesson={{ title: "React Components", href: "/lessons/react-components" }}
    >
      <div className="prose max-w-none">
        <h2 className="text-2xl font-bold mt-8 mb-4">Union Types - "OR" Logic</h2>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-600 p-6 rounded-r-lg mb-8">
          <p className="text-xl font-bold text-blue-900 mb-2">
            Union = "This OR That OR Another"
          </p>
          <p className="text-gray-700">
            Use <code className="bg-white px-2 py-1 rounded">|</code> to combine types. The value can be any ONE of the types.
          </p>
        </div>

        <CodeBlock title="Basic Union Types">
{`// Simple unions
type ID = number | string;

let userId: ID = 123;      // ✅ number
userId = "abc-123";        // ✅ string
// userId = true;          // ❌ Error!

// Literal unions (SUPER useful!)
type Status = "idle" | "loading" | "success" | "error";

let currentStatus: Status = "loading"; // ✅
// currentStatus = "invalid";          // ❌ Error! Not one of the options

// Union of multiple types
type Input = string | number | boolean;
type ServerResponse = SuccessResponse | ErrorResponse | null;`}
        </CodeBlock>

        <CodeBlock title="⭐ Real-World: API Response States">
{`type ApiResponse<T> = 
  | { state: "loading" }
  | { state: "error"; error: string }
  | { state: "success"; data: T };

function handleResponse<T>(response: ApiResponse<T>) {
  // TypeScript FORCES you to handle all cases
  if (response.state === "loading") {
    return "Loading...";
  } else if (response.state === "error") {
    return \`Error: \${response.error}\`;
  } else {
    return response.data; // TypeScript knows data exists here!
  }
}

// This pattern is called "Discriminated Union"
// The 'state' property discriminates which type it is`}
        </CodeBlock>

        <CodeBlock title="Type Narrowing with Unions">
{`function processValue(value: string | number) {
  // TypeScript doesn't know which type yet
  // value.toFixed(); // ❌ Error! strings don't have toFixed
  
  // Use typeof to narrow
  if (typeof value === "string") {
    console.log(value.toUpperCase()); // ✅ TypeScript knows it's string
  } else {
    console.log(value.toFixed(2)); // ✅ TypeScript knows it's number
  }
}

function printLength(value: string | string[]) {
  if (Array.isArray(value)) {
    console.log(\`Array length: \${value.length}\`);
  } else {
    console.log(\`String length: \${value.length}\`);
  }
}`}
        </CodeBlock>

        <CodeBlock title="Union with Objects">
{`type Dog = {
  type: "dog";
  bark: () => void;
};

type Cat = {
  type: "cat";
  meow: () => void;
};

type Pet = Dog | Cat;

function makePetSound(pet: Pet) {
  // Use the discriminator property
  if (pet.type === "dog") {
    pet.bark(); // ✅ TypeScript knows it's a Dog
  } else {
    pet.meow(); // ✅ TypeScript knows it's a Cat
  }
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Intersection Types - "AND" Logic</h2>
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-600 p-6 rounded-r-lg mb-8">
          <p className="text-xl font-bold text-green-900 mb-2">
            Intersection = "This AND That" (All properties combined)
          </p>
          <p className="text-gray-700">
            Use <code className="bg-white px-2 py-1 rounded">&</code> to combine types. The value must satisfy ALL types.
          </p>
        </div>

        <CodeBlock title="Basic Intersection Types">
{`type Person = {
  name: string;
  age: number;
};

type Employee = {
  employeeId: number;
  department: string;
};

// Combine both - must have ALL properties
type Staff = Person & Employee;

const employee: Staff = {
  name: "John",
  age: 30,
  employeeId: 12345,
  department: "Engineering"
  // Missing any property = Error!
};`}
        </CodeBlock>

        <CodeBlock title="Mixins Pattern">
{`// Common pattern: add capabilities to objects
type Timestamped = {
  createdAt: Date;
  updatedAt: Date;
};

type WithId = {
  id: number;
};

type User = {
  name: string;
  email: string;
};

// Combine all features
type UserRecord = User & WithId & Timestamped;

const user: UserRecord = {
  id: 1,
  name: "John",
  email: "john@example.com",
  createdAt: new Date(),
  updatedAt: new Date()
};`}
        </CodeBlock>

        <CodeBlock title="Extending Types with Intersection">
{`type ApiConfig = {
  baseUrl: string;
  timeout: number;
};

type AuthConfig = {
  token: string;
  refreshToken: string;
};

// Create authenticated API config
type AuthApiConfig = ApiConfig & AuthConfig;

function createAuthApi(config: AuthApiConfig) {
  // Has all properties from both types
  fetch(config.baseUrl, {
    headers: {
      Authorization: \`Bearer \${config.token}\`
    }
  });
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Union vs Intersection - The Mental Model</h2>

        <div className="bg-purple-50 border-l-4 border-purple-500 p-6 my-6">
          <h3 className="text-xl font-bold mb-3 text-purple-900">Union (|) - Fewer Guarantees</h3>
          <CodeBlock>
{`type A = { name: string; age: number };
type B = { name: string; email: string };

type Union = A | B;

// Can be A or B, so you only know 'name' exists for sure
const value: Union = { name: "John", age: 30 };
console.log(value.name); // ✅ Always exists
// console.log(value.age); // ❌ Might not exist (could be B)`}
          </CodeBlock>
        </div>

        <div className="bg-orange-50 border-l-4 border-orange-500 p-6 my-6">
          <h3 className="text-xl font-bold mb-3 text-orange-900">Intersection (&) - More Guarantees</h3>
          <CodeBlock>
{`type A = { name: string; age: number };
type B = { name: string; email: string };

type Intersection = A & B;

// Must have ALL properties from both
const value: Intersection = {
  name: "John",
  age: 30,
  email: "john@example.com"
};

console.log(value.name);  // ✅
console.log(value.age);   // ✅
console.log(value.email); // ✅`}
          </CodeBlock>
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-4">Practical Patterns</h2>

        <CodeBlock title="React Props Pattern">
{`// Base props
type BaseButtonProps = {
  label: string;
  onClick: () => void;
};

// Additional features
type WithIcon = {
  icon: string;
};

type WithLoading = {
  isLoading: boolean;
};

// Combine as needed
type IconButton = BaseButtonProps & WithIcon;
type LoadingButton = BaseButtonProps & WithLoading;
type FullButton = BaseButtonProps & WithIcon & WithLoading;`}
        </CodeBlock>

        <CodeBlock title="Form Field States">
{`type BaseField = {
  name: string;
  value: string;
};

type FieldWithError = BaseField & {
  error: string;
  isValid: false;
};

type FieldWithoutError = BaseField & {
  isValid: true;
};

type FormField = FieldWithError | FieldWithoutError;

function renderField(field: FormField) {
  if (!field.isValid) {
    return \`\${field.name}: \${field.error}\`;
  } else {
    return \`\${field.name}: Valid\`;
  }
}`}
        </CodeBlock>

        <CodeBlock title="Event Handler Patterns">
{`type MouseEventHandler = (event: MouseEvent) => void;
type KeyboardEventHandler = (event: KeyboardEvent) => void;

// Can handle either
type InputEventHandler = MouseEventHandler | KeyboardEventHandler;

// Must handle both
type AllEventHandler = {
  onClick: MouseEventHandler;
} & {
  onKeyDown: KeyboardEventHandler;
};`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Advanced: Distributing Unions</h2>

        <CodeBlock title="Utility Type with Unions">
{`// This works on each member of the union
type User = { id: number; name: string };
type Post = { id: number; title: string };

type Entity = User | Post;

// Partial distributes over the union
type PartialEntity = Partial<Entity>;
// Result: Partial<User> | Partial<Post>

// You can access common properties
function getId(entity: Entity): number {
  return entity.id; // ✅ Both User and Post have id
}`}
        </CodeBlock>

        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3">🎯 Quick Reference</h3>
          <div className="space-y-3 text-gray-800">
            <div>
              <p className="font-bold">Union (|) = "OR"</p>
              <ul className="list-disc list-inside ml-4">
                <li>Value can be one of several types</li>
                <li>Only common properties are accessible</li>
                <li>Use for: status strings, multiple response types, optional variations</li>
              </ul>
            </div>
            <div className="mt-3">
              <p className="font-bold">Intersection (&) = "AND"</p>
              <ul className="list-disc list-inside ml-4">
                <li>Value must satisfy all types</li>
                <li>All properties are accessible</li>
                <li>Use for: combining features, mixins, extending types</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-blue-900">💡 Pro Tips</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Use union types for discriminated unions (state machines, API responses)</li>
            <li>• Use intersection for composing features (mixins, capabilities)</li>
            <li>• Always add discriminator properties to union object types</li>
            <li>• TypeScript will help you narrow unions with type guards</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 5 Quiz" lessonId="union-intersection" />
      </div>
    </LessonLayout>
  );
}
