import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What's the best way to avoid prop drilling?",
    options: [
      "Pass props through every component",
      "Use Context API or state management library",
      "Use global variables",
      "Avoid components"
    ],
    correctAnswer: 1,
    explanation: "Context API or libraries like Zustand solve prop drilling by providing state globally without passing through intermediate components."
  },
  {
    id: 2,
    question: "How do you type a Context value?",
    options: [
      "Context values can't be typed",
      "Create a type/interface and pass it to createContext<YourType>()",
      "Use 'any'",
      "TypeScript infers it automatically"
    ],
    correctAnswer: 1,
    explanation: "Pass your type to createContext: const MyContext = createContext<MyContextType>(defaultValue). This ensures type safety when using the context."
  },
  {
    id: 3,
    question: "What's Zustand's advantage over Context API?",
    options: [
      "Prettier logo",
      "Less boilerplate, better performance, no Provider wrapper needed",
      "Only works on Tuesdays",
      "Zustand is slower"
    ],
    correctAnswer: 1,
    explanation: "Zustand has minimal boilerplate, doesn't require Provider wrappers, and avoids unnecessary re-renders that Context can cause."
  },
  {
    id: 4,
    question: "When should you split Context into multiple contexts?",
    options: [
      "Never, one Context for everything",
      "When different parts change at different frequencies to avoid unnecessary re-renders",
      "Always create a new Context",
      "Contexts can't be split"
    ],
    correctAnswer: 1,
    explanation: "Split contexts when their values update independently. This prevents components from re-rendering when unrelated context values change."
  },
  {
    id: 5,
    question: "How do you prevent Context re-renders?",
    options: [
      "You can't",
      "Use useMemo for context value and split contexts by update frequency",
      "Use useState instead",
      "Disable React"
    ],
    correctAnswer: 1,
    explanation: "Wrap the context value in useMemo so it only changes when dependencies change, not on every parent render."
  }
];

export default function ReactContextLesson() {
  return (
    <LessonLayout
      title="React Context & State Management"
      description="Master Context API and modern state management with TypeScript"
      duration="25 min"
      category="React Advanced"
      prevLesson={{ title: "Next.js Route Handlers & API Routes", href: "/lessons/nextjs-route-handlers" }}
      nextLesson={{ title: "Testing React with Jest & Testing Library", href: "/lessons/testing-react-basics" }}
    >
      <div className="space-y-8">
        <div className="bg-linear-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-600 p-6 rounded-r-lg mb-8">
          <h2 className="text-2xl font-bold mb-3 text-cyan-900">🚀 What You'll Master</h2>
          <ul className="space-y-2 text-gray-700">
            <li>• Type-safe Context API patterns</li>
            <li>• Avoiding prop drilling</li>
            <li>• Zustand for simple state management</li>
            <li>• Performance optimization techniques</li>
            <li>• When to use what: Context vs Zustand vs Redux</li>
          </ul>
        </div>

        <section>
          <h2 className="text-3xl font-bold mb-4">Context API with TypeScript</h2>
          <CodeBlock language="typescript">{`// contexts/ThemeContext.tsx
import { createContext, useContext, useState, ReactNode } from 'react'

type Theme = 'light' | 'dark' | 'system'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  isDark: boolean
}

// Create context with type
const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

// Provider Component
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('system')
  
  const isDark = theme === 'dark' || 
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Custom hook for using context
export function useTheme() {
  const context = useContext(ThemeContext)
  
  if (context === undefined) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  
  return context
}

// Usage in component
export default function Header() {
  const { theme, setTheme, isDark } = useTheme()
  
  return (
    <div className={isDark ? 'dark' : 'light'}>
      <button onClick={() => setTheme(isDark ? 'light' : 'dark')}>
        Toggle Theme
      </button>
    </div>
  )
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Complex Context with useReducer</h2>
          <CodeBlock language="typescript">{`// contexts/CartContext.tsx
import { createContext, useContext, useReducer, ReactNode } from 'react'

interface Product {
  id: string
  name: string
  price: number
}

interface CartItem extends Product {
  quantity: number
}

interface CartState {
  items: CartItem[]
  total: number
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }

interface CartContextType extends CartState {
  addItem: (product: Product) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(item => item.id === action.payload.id)
      
      if (existing) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
          total: state.total + action.payload.price
        }
      }
      
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
        total: state.total + action.payload.price
      }
    }
    
    case 'REMOVE_ITEM': {
      const item = state.items.find(i => i.id === action.payload)
      if (!item) return state
      
      return {
        ...state,
        items: state.items.filter(i => i.id !== action.payload),
        total: state.total - (item.price * item.quantity)
      }
    }
    
    case 'UPDATE_QUANTITY': {
      const item = state.items.find(i => i.id === action.payload.id)
      if (!item) return state
      
      const quantityDiff = action.payload.quantity - item.quantity
      
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload.id
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
        total: state.total + (item.price * quantityDiff)
      }
    }
    
    case 'CLEAR_CART':
      return { items: [], total: 0 }
    
    default:
      return state
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 })

  const addItem = (product: Product) => {
    dispatch({ type: 'ADD_ITEM', payload: product })
  }

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id })
  }

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  return (
    <CartContext.Provider 
      value={{ 
        ...state, 
        addItem, 
        removeItem, 
        updateQuantity, 
        clearCart 
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Zustand - Simple State Management</h2>
          <CodeBlock language="typescript">{`// stores/useUserStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

interface UserState {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
  
  // Actions
  setUser: (user: User) => void
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      loading: false,

      setUser: (user) => set({ user, isAuthenticated: true }),
      
      logout: () => set({ user: null, isAuthenticated: false }),
      
      updateProfile: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null
        })),
    }),
    {
      name: 'user-storage', // localStorage key
      partialize: (state) => ({ user: state.user }) // Only persist user
    }
  )
)

// Usage in component
export default function UserProfile() {
  const { user, updateProfile, logout } = useUserStore()

  if (!user) return <div>Not logged in</div>

  return (
    <div>
      <h1>{user.name}</h1>
      <button onClick={() => updateProfile({ name: 'New Name' })}>
        Update Name
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

// Use selectors to prevent unnecessary re-renders
function Username() {
  // Only re-renders when user.name changes
  const name = useUserStore(state => state.user?.name)
  return <div>{name}</div>
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Zustand with Async Actions</h2>
          <CodeBlock language="typescript">{`// stores/useTodoStore.ts
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface Todo {
  id: string
  title: string
  completed: boolean
}

interface TodoState {
  todos: Todo[]
  loading: boolean
  error: string | null

  // Actions
  fetchTodos: () => Promise<void>
  addTodo: (title: string) => Promise<void>
  toggleTodo: (id: string) => Promise<void>
  deleteTodo: (id: string) => Promise<void>
}

export const useTodoStore = create<TodoState>()(
  devtools((set, get) => ({
    todos: [],
    loading: false,
    error: null,

    fetchTodos: async () => {
      set({ loading: true, error: null })
      
      try {
        const response = await fetch('/api/todos')
        const todos = await response.json()
        set({ todos, loading: false })
      } catch (error) {
        set({ error: 'Failed to fetch todos', loading: false })
      }
    },

    addTodo: async (title) => {
      set({ loading: true })
      
      try {
        const response = await fetch('/api/todos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title })
        })
        
        const newTodo = await response.json()
        set((state) => ({
          todos: [...state.todos, newTodo],
          loading: false
        }))
      } catch (error) {
        set({ error: 'Failed to add todo', loading: false })
      }
    },

    toggleTodo: async (id) => {
      const todo = get().todos.find(t => t.id === id)
      if (!todo) return

      // Optimistic update
      set((state) => ({
        todos: state.todos.map(t =>
          t.id === id ? { ...t, completed: !t.completed } : t
        )
      }))

      try {
        await fetch(\`/api/todos/\${id}\`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completed: !todo.completed })
        })
      } catch (error) {
        // Revert on error
        set((state) => ({
          todos: state.todos.map(t =>
            t.id === id ? { ...t, completed: todo.completed } : t
          ),
          error: 'Failed to update todo'
        }))
      }
    },

    deleteTodo: async (id) => {
      set((state) => ({
        todos: state.todos.filter(t => t.id !== id)
      }))

      try {
        await fetch(\`/api/todos/\${id}\`, { method: 'DELETE' })
      } catch (error) {
        // Refetch on error
        get().fetchTodos()
        set({ error: 'Failed to delete todo' })
      }
    }
  }))
)

// Usage
export default function TodoList() {
  const { todos, loading, fetchTodos, toggleTodo } = useTodoStore()

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  if (loading) return <div>Loading...</div>

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id} onClick={() => toggleTodo(todo.id)}>
          {todo.title} - {todo.completed ? '✓' : '○'}
        </li>
      ))}
    </ul>
  )
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Context Performance Optimization</h2>
          <CodeBlock language="typescript">{`import { createContext, useContext, useMemo, ReactNode } from 'react'

// Split contexts by update frequency
interface UserAuth {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

interface ThemeSettings {
  theme: Theme
  setTheme: (theme: Theme) => void
}

// Auth context (rarely changes)
const AuthContext = createContext<UserAuth | undefined>(undefined)

// Theme context (changes more often)
const ThemeContext = createContext<ThemeSettings | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const authValue = useMemo<UserAuth>(
    () => ({
      user,
      login,
      logout
    }),
    [user] // Only recreate when user changes
  )

  const themeValue = useMemo<ThemeSettings>(
    () => ({
      theme,
      setTheme
    }),
    [theme]
  )

  return (
    <AuthContext.Provider value={authValue}>
      <ThemeContext.Provider value={themeValue}>
        {children}
      </ThemeContext.Provider>
    </AuthContext.Provider>
  )
}

// Now components only re-render when their specific context changes!`}</CodeBlock>
        </section>

        <div className="bg-linear-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-yellow-900">🎯 Key Takeaways</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Context API: Built-in, good for theme/auth</li>
            <li>• Zustand: Minimal boilerplate, great performance</li>
            <li>• Use custom hooks to enforce context usage patterns</li>
            <li>• Split contexts by update frequency</li>
            <li>• useMemo context values to prevent re-renders</li>
            <li>• Zustand selectors prevent unnecessary re-renders</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 14 Quiz" lessonId="react-context-state" />
      </div>
    </LessonLayout>
  );
}
