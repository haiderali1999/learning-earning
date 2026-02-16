import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the recommended type for the children prop in React?",
    options: ["string", "JSX.Element", "ReactNode", "any"],
    correctAnswer: 2,
    explanation: "ReactNode is the correct type for children as it accepts JSX elements, strings, numbers, fragments, portals, and more - everything React can render."
  },
  {
    id: 2,
    question: "How do you type a button click event handler?",
    options: [
      "(event: Event) => void",
      "(event: MouseEvent<HTMLButtonElement>) => void",
      "(event: any) => void",
      "onClick: Function"
    ],
    correctAnswer: 1,
    explanation: "Use MouseEvent<HTMLButtonElement> from React to properly type button click events. The generic parameter specifies which HTML element."
  },
  {
    id: 3,
    question: "When should you explicitly type useState?",
    options: [
      "Always",
      "Never",
      "When the initial value is null or when TypeScript can't infer the type",
      "Only for objects"
    ],
    correctAnswer: 2,
    explanation: "TypeScript infers simple types (useState(0) is number), but you need explicit types for null initial values: useState<User | null>(null)."
  },
  {
    id: 4,
    question: "What's the best practice for typing React props?",
    options: [
      "Use 'any' for flexibility",
      "Use 'interface' or 'type' with explicit property types",
      "Don't type props",
      "Only type required props"
    ],
    correctAnswer: 1,
    explanation: "Use interface (or type) to define all props with their types. This gives you autocomplete, error checking, and documentation."
  },
  {
    id: 5,
    question: "How do you extend HTML element props in a custom component?",
    options: [
      "You can't",
      "Use ButtonHTMLAttributes<HTMLButtonElement>",
      "Copy all props manually",
      "Use any type"
    ],
    correctAnswer: 1,
    explanation: "Extend ButtonHTMLAttributes<HTMLButtonElement> (or similar for other elements) to include all native element props plus your custom ones."
  }
];

export default function ReactComponentsLesson() {
  return (
    <LessonLayout
      title="TypeScript with React Components"
      description="Props, state, events, refs - everything typed perfectly"
      duration="12 min"
      category="React"
      prevLesson={{ title: "Union & Intersection Types", href: "/lessons/union-intersection" }}
      nextLesson={{ title: "React Hooks", href: "/lessons/react-hooks" }}
    >
      <div className="prose max-w-none">
        <h2 className="text-2xl font-bold mt-8 mb-4">React Component Props</h2>
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-600 p-6 rounded-r-lg mb-8">
          <p className="text-xl font-bold text-cyan-900 mb-2">
            Props are just objects. Type them like objects!
          </p>
          <p className="text-gray-700">
            Use <code className="bg-white px-2 py-1 rounded">interface</code> or <code className="bg-white px-2 py-1 rounded">type</code> - both work perfectly.
          </p>
        </div>

        <CodeBlock title="Basic Functional Component">
{`interface ButtonProps {
  label: string;
  onClick: () => void;
}

function Button({ label, onClick }: ButtonProps) {
  return <button onClick={onClick}>{label}</button>;
}

// Or with type
type ButtonProps2 = {
  label: string;
  onClick: () => void;
};

// Usage
<Button label="Click Me" onClick={() => console.log("Clicked!")} />`}
        </CodeBlock>

        <CodeBlock title="Props with Optional & Default Values">
{`interface CardProps {
  title: string;
  description?: string;        // Optional
  variant?: "primary" | "secondary";
  isHighlighted?: boolean;
}

function Card({ 
  title, 
  description, 
  variant = "primary",         // Default value
  isHighlighted = false 
}: CardProps) {
  return (
    <div className={\`card \${variant} \${isHighlighted ? "highlighted" : ""}\`}>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
    </div>
  );
}

// Usage
<Card title="Hello" />
<Card title="World" description="With description" variant="secondary" />`}
        </CodeBlock>

        <CodeBlock title="Children Prop">
{`import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

function Container({ children, className }: ContainerProps) {
  return <div className={className}>{children}</div>;
}

// ReactNode accepts: JSX, string, number, null, undefined, boolean, arrays, fragments
<Container>
  <h1>Title</h1>
  <p>Paragraph</p>
</Container>`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Event Handlers</h2>

        <CodeBlock title="Common Event Types">
{`import { MouseEvent, ChangeEvent, FormEvent, KeyboardEvent } from "react";

interface InputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
}

function TextInput({ value, onChange, onSubmit }: InputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSubmit) {
      onSubmit();
    }
  };

  return (
    <input 
      type="text" 
      value={value} 
      onChange={handleChange}
      onKeyDown={handleKeyDown}
    />
  );
}`}
        </CodeBlock>

        <CodeBlock title="Button Click Events">
{`import { MouseEvent } from "react";

interface ButtonProps {
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
}

function Button({ onClick, children }: ButtonProps) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    console.log("Button clicked at:", e.clientX, e.clientY);
    onClick(e);
  };

  return <button onClick={handleClick}>{children}</button>;
}`}
        </CodeBlock>

        <CodeBlock title="Form Submit">
{`import { FormEvent } from "react";

interface LoginFormProps {
  onLogin: (username: string, password: string) => void;
}

function LoginForm({ onLogin }: LoginFormProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;
    onLogin(username, password);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="username" type="text" />
      <input name="password" type="password" />
      <button type="submit">Login</button>
    </form>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Component with State</h2>

        <CodeBlock title="useState with TypeScript">
{`import { useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

function UserProfile() {
  // TypeScript infers the type from initial value
  const [count, setCount] = useState(0);              // number
  const [name, setName] = useState("John");           // string
  const [isActive, setIsActive] = useState(false);    // boolean

  // Explicit type annotation (for complex types)
  const [user, setUser] = useState<User | null>(null);

  // Array state
  const [items, setItems] = useState<string[]>([]);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>{count}</button>
      {user && <div>{user.name}</div>}
    </div>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Advanced Props Patterns</h2>

        <CodeBlock title="Props with Generic Type">
{`interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
  keyExtractor: (item: T) => string | number;
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map((item) => (
        <li key={keyExtractor(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

// Usage
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const todos: Todo[] = [
  { id: 1, title: "Learn TypeScript", completed: true },
  { id: 2, title: "Build app", completed: false }
];

<List
  items={todos}
  renderItem={(todo) => (
    <span className={todo.completed ? "done" : ""}>{todo.title}</span>
  )}
  keyExtractor={(todo) => todo.id}
/>`}
        </CodeBlock>

        <CodeBlock title="Prop Types with Union & Intersection">
{`// Union: Different variants
type ButtonVariant = "primary" | "secondary" | "danger";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
}

interface LoadingButtonProps extends BaseButtonProps {
  isLoading: true;
  onClick?: never;  // Can't click while loading
}

interface NormalButtonProps extends BaseButtonProps {
  isLoading?: false;
  onClick: () => void;  // Required when not loading
}

type ButtonProps = LoadingButtonProps | NormalButtonProps;

function SmartButton(props: ButtonProps) {
  if (props.isLoading) {
    return <button disabled>Loading...</button>;
  }
  return <button onClick={props.onClick}>{props.children}</button>;
}

// Usage
<SmartButton isLoading={true}>Click</SmartButton>
<SmartButton onClick={() => {}}>Click</SmartButton>`}
        </CodeBlock>

        <CodeBlock title="Component with Ref">
{`import { forwardRef, useRef, useImperativeHandle } from "react";

interface InputProps {
  placeholder?: string;
}

// Forward ref to allow parent to access DOM element
const FancyInput = forwardRef<HTMLInputElement, InputProps>(
  ({ placeholder }, ref) => {
    return <input ref={ref} placeholder={placeholder} />;
  }
);

// Usage in parent
function ParentComponent() {
  const inputRef = useRef<HTMLInputElement>(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <>
      <FancyInput ref={inputRef} placeholder="Type here..." />
      <button onClick={focusInput}>Focus Input</button>
    </>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Common Prop Patterns</h2>

        <CodeBlock title="Extending HTML Element Props">
{`import { ButtonHTMLAttributes, DetailedHTMLProps } from "react";

// Include all native button props + custom props
interface CustomButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  isLoading?: boolean;
}

function CustomButton({ variant = "primary", isLoading, children, ...rest }: CustomButtonProps) {
  return (
    <button 
      {...rest}
      className={\`btn \${variant}\`}
      disabled={isLoading || rest.disabled}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
}

// Now supports all button props: onClick, disabled, type, etc.
<CustomButton 
  variant="primary" 
  onClick={() => {}} 
  disabled={false}
  type="submit"
>
  Submit
</CustomButton>`}
        </CodeBlock>

        <CodeBlock title="Render Props Pattern">
{`interface DataFetcherProps<T> {
  url: string;
  children: (data: T | null, loading: boolean, error: Error | null) => ReactNode;
}

function DataFetcher<T>({ url, children }: DataFetcherProps<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return <>{children(data, loading, error)}</>;
}

// Usage
<DataFetcher<User> url="/api/user">
  {(user, loading, error) => {
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    if (user) return <div>Hello, {user.name}!</div>;
    return null;
  }}
</DataFetcher>`}
        </CodeBlock>

        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3">🎯 Quick Reference: Event Types</h3>
          <div className="grid md:grid-cols-2 gap-3 text-sm">
            <div><code className="bg-white px-2 py-1 rounded">MouseEvent&lt;T&gt;</code> - Click, hover events</div>
            <div><code className="bg-white px-2 py-1 rounded">ChangeEvent&lt;T&gt;</code> - Input, select, textarea</div>
            <div><code className="bg-white px-2 py-1 rounded">FormEvent&lt;T&gt;</code> - Form submit</div>
            <div><code className="bg-white px-2 py-1 rounded">KeyboardEvent&lt;T&gt;</code> - Key press</div>
            <div><code className="bg-white px-2 py-1 rounded">FocusEvent&lt;T&gt;</code> - Focus, blur</div>
            <div><code className="bg-white px-2 py-1 rounded">DragEvent&lt;T&gt;</code> - Drag and drop</div>
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-blue-900">💡 Best Practices</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Use <code className="bg-white px-2 py-1 rounded">interface</code> for component props (popular convention)</li>
            <li>• Always type event handlers - autocomplete is amazing</li>
            <li>• Let TypeScript infer simple state types (numbers, strings)</li>
            <li>• Explicitly type complex state (objects, arrays with specific shapes)</li>
            <li>• Use <code className="bg-white px-2 py-1 rounded">ReactNode</code> for children prop</li>
            <li>• Extend HTML element props when wrapping native elements</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 6 Quiz" lessonId="react-components" />
      </div>
    </LessonLayout>
  );
}
