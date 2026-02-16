import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "When should you explicitly type useState?",
    options: [
      "Always for better documentation",
      "When initial value is null/undefined or when TypeScript can't infer the type",
      "Never, TypeScript always infers it",
      "Only for complex objects"
    ],
    correctAnswer: 1,
    explanation: "TypeScript usually infers the type from the initial value, but you must explicitly type when starting with null/undefined: useState<User | null>(null)."
  },
  {
    id: 2,
    question: "What is the correct way to type useRef for a DOM element?",
    options: [
      "useRef(null)",
      "useRef<HTMLDivElement>(null)",
      "useRef<HTMLDivElement | null>(null)",
      "useRef<any>(null)"
    ],
    correctAnswer: 1,
    explanation: "Use useRef<HTMLDivElement>(null) for DOM elements. TypeScript automatically handles the null type."
  },
  {
    id: 3,
    question: "What's the best practice for typing useReducer actions?",
    options: [
      "Use any type",
      "Use discriminated unions with type property",
      "Don't type actions",
      "Use separate interfaces for each action"
    ],
    correctAnswer: 1,
    explanation: "Discriminated unions with a 'type' property let TypeScript narrow the action type automatically in switch statements, giving you type-safe payload access."
  },
  {
    id: 4,
    question: "How do you type a custom hook's return value?",
    options: [
      "Return type is automatically inferred",
      "Use explicit return type annotation",
      "Always return 'any'",
      "Custom hooks don't need types"
    ],
    correctAnswer: 1,
    explanation: "While TypeScript can infer return types, explicitly typing custom hook returns improves documentation and prevents accidental changes."
  },
  {
    id: 5,
    question: "What makes useRef different from useState for storing mutable values?",
    options: [
      "useRef is faster",
      "useRef changes don't trigger re-renders",
      "useRef only works with DOM elements",
      "There's no difference"
    ],
    correctAnswer: 1,
    explanation: "useRef<T>({ current: value }) stores mutable values that persist across renders but don't trigger re-renders when changed, unlike useState."
  }
];

export default function ReactHooksLesson() {
  return (
    <LessonLayout
      title="React Hooks + TypeScript"
      description="useState, useEffect, useRef, custom hooks - all properly typed"
      duration="15 min"
      category="React"
      prevLesson={{ title: "React Components", href: "/lessons/react-components" }}
      nextLesson={{ title: "Next.js with TypeScript", href: "/lessons/nextjs-typescript" }}
    >
      <div className="prose max-w-none">
        <h2 className="text-2xl font-bold mt-8 mb-4">useState - Type Inference Magic</h2>

        <CodeBlock title="TypeScript Infers the Type">
{`import { useState } from "react";

function Counter() {
  // TypeScript infers type from initial value
  const [count, setCount] = useState(0);        // number
  const [name, setName] = useState("John");     // string
  const [isOpen, setIsOpen] = useState(false);  // boolean
  const [items, setItems] = useState([1, 2]);   // number[]

  // setCount("invalid"); // ❌ Error! Must be number
  setCount(42); // ✅

  return <div>{count}</div>;
}`}
        </CodeBlock>

        <CodeBlock title="Explicit Types (For Complex Data)">
{`interface User {
  id: number;
  name: string;
  email: string;
}

function UserProfile() {
  // Explicitly type when initial value is null/undefined
  const [user, setUser] = useState<User | null>(null);
  
  // Array with specific type
  const [users, setUsers] = useState<User[]>([]);

  // Union types
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  useEffect(() => {
    fetchUser().then(data => {
      setUser(data); // TypeScript ensures data matches User
    });
  }, []);

  return user ? <div>{user.name}</div> : <div>Loading...</div>;
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">useEffect - Cleanup & Dependencies</h2>

        <CodeBlock title="useEffect Typing">
{`import { useEffect, useState } from "react";

function DataFetcher() {
  const [data, setData] = useState<string | null>(null);

  useEffect(() => {
    // Effect function can be async-wrapped, but not directly async
    let cancelled = false;

    async function fetchData() {
      const response = await fetch("/api/data");
      const result = await response.json();
      
      if (!cancelled) {
        setData(result);
      }
    }

    fetchData();

    // Cleanup function (optional, but good practice)
    return () => {
      cancelled = true;
    };
  }, []); // Dependency array

  return <div>{data}</div>;
}

// Common pattern: interval cleanup
function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // Cleanup: return function that clears interval
    return () => clearInterval(interval);
  }, []);

  return <div>{seconds}s</div>;
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">useRef - DOM & Mutable Values</h2>

        <CodeBlock title="Ref for DOM Elements">
{`import { useRef, useEffect } from "react";

function FocusedInput() {
  // Type the ref with the element type
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Use optional chaining - ref might be null initially
    inputRef.current?.focus();
  }, []);

  const handleClick = () => {
    if (inputRef.current) {
      console.log("Input value:", inputRef.current.value);
      inputRef.current.focus();
    }
  };

  return (
    <>
      <input ref={inputRef} type="text" />
      <button onClick={handleClick}>Focus Input</button>
    </>
  );
}`}
        </CodeBlock>

        <CodeBlock title="Ref for Mutable Values">
{`import { useRef, useEffect } from "react";

function IntervalComponent() {
  // Store mutable value that doesn't trigger re-render
  const intervalRef = useRef<number | null>(null);
  const countRef = useRef(0);

  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      countRef.current += 1;
      console.log("Count:", countRef.current);
    }, 1000);

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return <div>Check console for count</div>;
}

// Common pattern: previous value
function UsePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">useCallback & useMemo</h2>

        <CodeBlock title="useCallback - Memoized Functions">
{`import { useCallback, memo } from "react";

interface ButtonProps {
  onClick: () => void;
  label: string;
}

const MemoButton = memo(({ onClick, label }: ButtonProps) => {
  console.log("Button rendered:", label);
  return <button onClick={onClick}>{label}</button>;
});

function ParentComponent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Without useCallback, new function on every render
  // const increment = () => setCount(c => c + 1);

  // With useCallback, same function reference
  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []); // Dependencies

  const handleSubmit = useCallback(() => {
    console.log("Submitting:", text);
  }, [text]); // Recreates when text changes

  return (
    <div>
      <p>Count: {count}</p>
      <MemoButton onClick={increment} label="Increment" />
      <input value={text} onChange={e => setText(e.target.value)} />
      <MemoButton onClick={handleSubmit} label="Submit" />
    </div>
  );
}`}
        </CodeBlock>

        <CodeBlock title="useMemo - Memoized Values">
{`import { useMemo, useState } from "react";

interface Item {
  id: number;
  name: string;
  price: number;
}

function ShoppingCart() {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: "Apple", price: 1.5 },
    { id: 2, name: "Banana", price: 0.5 },
    { id: 3, name: "Orange", price: 2.0 }
  ]);

  // Expensive calculation - only recompute when items change
  const totalPrice = useMemo(() => {
    console.log("Calculating total...");
    return items.reduce((sum, item) => sum + item.price, 0);
  }, [items]);

  // Filtered list
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredItems = useMemo(() => {
    return items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [items, searchTerm]);

  return (
    <div>
      <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      <ul>
        {filteredItems.map(item => (
          <li key={item.id}>{item.name} - \${item.price}</li>
        ))}
      </ul>
      <p>Total: \${totalPrice.toFixed(2)}</p>
    </div>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">useReducer - Complex State Logic</h2>

        <CodeBlock title="useReducer with TypeScript">
{`import { useReducer } from "react";

// Define state shape
interface CounterState {
  count: number;
  lastAction: string;
}

// Define action types
type CounterAction = 
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "incrementBy"; payload: number }
  | { type: "reset" };

// Reducer function
function counterReducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1, lastAction: "increment" };
    case "decrement":
      return { count: state.count - 1, lastAction: "decrement" };
    case "incrementBy":
      return { count: state.count + action.payload, lastAction: \`incrementBy \${action.payload}\` };
    case "reset":
      return { count: 0, lastAction: "reset" };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0, lastAction: "none" });

  return (
    <div>
      <p>Count: {state.count}</p>
      <p>Last action: {state.lastAction}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+1</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-1</button>
      <button onClick={() => dispatch({ type: "incrementBy", payload: 5 })}>+5</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">useContext - Typed Context</h2>

        <CodeBlock title="Type-Safe Context">
{`import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

// Create context with explicit type
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  const login = (user: User) => {
    setUser(user);
  };

  const logout = () => {
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: user !== null
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook for using context
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  
  return context;
}

// Usage in component
function ProfileButton() {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <button>Login</button>;
  }

  return (
    <div>
      <span>{user?.name}</span>
      <button onClick={logout}>Logout</button>
    </div>
  );
}`}
        </CodeBlock>

        <h2 className="text-2xl font-bold mt-12 mb-4">Custom Hooks</h2>

        <CodeBlock title="Custom Hook: useFetch">
{`import { useState, useEffect } from "react";

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

function useFetch<T>(url: string): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [refetchIndex, setRefetchIndex] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(url);
        if (!response.ok) throw new Error("Failed to fetch");
        const json = await response.json();
        
        if (!cancelled) {
          setData(json);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error("Unknown error"));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [url, refetchIndex]);

  const refetch = () => {
    setRefetchIndex(prev => prev + 1);
  };

  return { data, loading, error, refetch };
}

// Usage
interface User {
  id: number;
  name: string;
}

function UserList() {
  const { data: users, loading, error, refetch } = useFetch<User[]>("/api/users");

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <button onClick={refetch}>Refresh</button>
      <ul>
        {users?.map(user => <li key={user.id}>{user.name}</li>)}
      </ul>
    </div>
  );
}`}
        </CodeBlock>

        <CodeBlock title="Custom Hook: useLocalStorage">
{`import { useState, useEffect } from "react";

function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  // Get initial value from localStorage or use provided initial value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  // Update localStorage when value changes
  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

// Usage
function Settings() {
  const [theme, setTheme] = useLocalStorage<"light" | "dark">("theme", "light");
  const [fontSize, setFontSize] = useLocalStorage<number>("fontSize", 16);

  return (
    <div>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme (Current: {theme})
      </button>
      <button onClick={() => setFontSize(fontSize + 2)}>
        Increase Font Size (Current: {fontSize}px)
      </button>
    </div>
  );
}`}
        </CodeBlock>

        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3">🎯 Quick Reference</h3>
          <div className="space-y-2 text-sm">
            <p><strong>useState:</strong> TypeScript infers from initial value. Use <code className="bg-white px-2 py-1 rounded">&lt;Type&gt;</code> for null/complex types.</p>
            <p><strong>useEffect:</strong> Return cleanup function (typed automatically). Effect function can't be async directly.</p>
            <p><strong>useRef:</strong> Type with <code className="bg-white px-2 py-1 rounded">HTMLElementType | null</code> for DOM refs. Plain <code className="bg-white px-2 py-1 rounded">Type</code> for mutable values.</p>
            <p><strong>useCallback:</strong> Types inferred from function signature.</p>
            <p><strong>useMemo:</strong> Types inferred from return value.</p>
            <p><strong>useReducer:</strong> Define action types as discriminated union.</p>
            <p><strong>useContext:</strong> Create custom hook to ensure context is defined.</p>
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-blue-900">💡 Pro Tips</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Let TypeScript infer when obvious (useState with simple values)</li>
            <li>• Explicitly type when using null/undefined initial values</li>
            <li>• Use discriminated unions for useReducer actions</li>
            <li>• Create custom hooks with explicit return types</li>
            <li>• Always handle null/undefined in refs with optional chaining</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 7 Quiz" lessonId="react-hooks" />
      </div>
    </LessonLayout>
  );
}
