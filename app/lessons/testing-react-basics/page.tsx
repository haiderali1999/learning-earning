import LessonLayout from "@/app/components/LessonLayout";
import CodeBlock from "@/app/components/CodeBlock";
import Quiz, { QuizQuestion } from "@/app/components/Quiz";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What tool provides the best TypeScript support for React testing?",
    options: [
      "Mocha",
      "React Testing Library with TypeScript",
      "Selenium",
      "Testing is for the weak"
    ],
    correctAnswer: 1,
    explanation: "React Testing Library is designed for React with excellent TypeScript support. It encourages testing user behavior rather than implementation details."
  },
  {
    id: 2,
    question: "How do you render a component in React Testing Library?",
    options: [
      "component.render()",
      "render(<Component />)",
      "mount(<Component />)",
      "new Component()"
    ],
    correctAnswer: 1,
    explanation: "Import { render } from '@testing-library/react' and call render(<YourComponent />). It returns utilities like getByRole, getByText, etc."
  },
  {
    id: 3,
    question: "What's the best way to query elements in tests?",
    options: [
      "By className",
      "By ARIA roles and accessible names (getByRole)",
      "By random IDs",
      "By position"
    ],
    correctAnswer: 1,
    explanation: "Query by role (getByRole('button', { name: 'Submit' })) ensures your UI is accessible and tests behave like users."
  },
  {
    id: 4,
    question: "How do you wait for async updates in tests?",
    options: [
      "setTimeout",
      "waitFor() or findBy* queries",
      "while loop",
      "You can't"
    ],
    correctAnswer: 1,
    explanation: "Use waitFor() for conditions or findBy* queries which wait automatically. Never use setTimeout in tests!"
  },
  {
    id: 5,
    question: "How do you mock API calls in Jest?",
    options: [
      "Don't test with APIs",
      "jest.mock() or MSW (Mock Service Worker)",
      "Disable network",
      "Use production API"
    ],
    correctAnswer: 1,
    explanation: "jest.mock() mocks modules. MSW mocks at the network level, providing realistic API mocking."
  }
];

export default function TestingBasicsLesson() {
  return (
    <LessonLayout
      title="Testing React with Jest & Testing Library"
      description="Write type-safe, reliable tests for your React components"
      duration="30 min"
      category="Testing"
      prevLesson={{ title: "React Context & State Management", href: "/lessons/react-context-state" }}
    >
      <div className="space-y-8">
        <div className="bg-linear-to-r from-green-50 to-emerald-50 border-l-4 border-green-600 p-6 rounded-r-lg mb-8">
          <h2 className="text-2xl font-bold mb-3 text-green-900">🚀 What You'll Master</h2>
          <ul className="space-y-2 text-gray-700">
            <li>• Setting up Jest with TypeScript</li>
            <li>• React Testing Library basics</li>
            <li>• Testing components, hooks, and user interactions</li>
            <li>• Mocking APIs and modules</li>
            <li>• Testing async behavior</li>
          </ul>
        </div>

        <section>
          <h2 className="text-3xl font-bold mb-4">Jest Setup with TypeScript</h2>
          <CodeBlock language="typescript">{`// jest.config.ts
import type { Config } from 'jest'
import nextJest from 'next/jest'

const createJestConfig = nextJest({
  dir: './',
})

const config: Config = {
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  collectCoverageFrom: [
    'app/**/*.{js,jsx,ts,tsx}',
    '!app/**/*.d.ts',
    '!app/**/_*.{js,jsx,ts,tsx}',
  ],
}

export default createJestConfig(config)

// jest.setup.ts
import '@testing-library/jest-dom'

// package.json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  },
  "devDependencies": {
    "@testing-library/react": "^14.0.0",
    "@testing-library/jest-dom": "^6.1.0",
    "@testing-library/user-event": "^14.5.0",
    "@types/jest": "^29.5.0",
    "jest": "^29.7.0",
    "jest-environment-jsdom": "^29.7.0"
  }
}`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Your First Component Test</h2>
          <CodeBlock language="typescript">{`// components/Button.tsx
interface ButtonProps {
  label: string
  onClick: () => void
  disabled?: boolean
  variant?: 'primary' | 'secondary'
}

export default function Button({ 
  label, 
  onClick, 
  disabled = false,
  variant = 'primary' 
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={\`btn btn-\${variant}\`}
    >
      {label}
    </button>
  )
}

// components/Button.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Button from './Button'

describe('Button Component', () => {
  it('renders with label', () => {
    render(<Button label="Click me" onClick={() => {}} />)
    
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const handleClick = jest.fn()
    const user = userEvent.setup()

    render(<Button label="Click me" onClick={handleClick} />)
    
    await user.click(screen.getByRole('button'))
    
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('is disabled when disabled prop is true', () => {
    render(<Button label="Click me" onClick={() => {}} disabled />)
    
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('applies variant className', () => {
    render(<Button label="Click me" onClick={() => {}} variant="secondary" />)
    
    expect(screen.getByRole('button')).toHaveClass('btn-secondary')
  })
})`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Testing Forms & User Input</h2>
          <CodeBlock language="typescript">{`// components/LoginForm.tsx
import { useState } from 'react'

interface LoginFormProps {
  onSubmit: (email: string, password: string) => Promise<void>
}

export default function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await onSubmit(email, password)
    } catch (err) {
      setError('Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-label="Email"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        aria-label="Password"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Loading...' : 'Login'}
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}

// LoginForm.test.tsx
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginForm from './LoginForm'

describe('LoginForm', () => {
  it('submits form with email and password', async () => {
    const handleSubmit = jest.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()

    render(<LoginForm onSubmit={handleSubmit} />)

    // Type into fields
    await user.type(screen.getByLabelText('Email'), 'test@example.com')
    await user.type(screen.getByLabelText('Password'), 'password123')

    // Submit form
    await user.click(screen.getByRole('button', { name: 'Login' }))

    // Assert
    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith('test@example.com', 'password123')
    })
  })

  it('shows loading state during submission', async () => {
    const handleSubmit = jest.fn(() => new Promise(resolve => setTimeout(resolve, 100)))
    const user = userEvent.setup()

    render(<LoginForm onSubmit={handleSubmit} />)

    await user.type(screen.getByLabelText('Email'), 'test@example.com')
    await user.type(screen.getByLabelText('Password'), 'password123')
    await user.click(screen.getByRole('button', { name: 'Login' }))

    // Button shows loading
    expect(screen.getByRole('button', { name: 'Loading...' })).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeDisabled()

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()
    })
  })

  it('displays error message on failure', async () => {
    const handleSubmit = jest.fn().mockRejectedValue(new Error('Failed'))
    const user = userEvent.setup()

    render(<LoginForm onSubmit={handleSubmit} />)

    await user.type(screen.getByLabelText('Email'), 'test@example.com')
    await user.type(screen.getByLabelText('Password'), 'wrong')
    await user.click(screen.getByRole('button'))

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Login failed')
    })
  })
})`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Mocking API Calls</h2>
          <CodeBlock language="typescript">{`// Using jest.mock()
// components/UserList.tsx
import { useEffect, useState } from 'react'

interface User {
  id: string
  name: string
  email: string
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name} - {user.email}</li>
      ))}
    </ul>
  )
}

// UserList.test.tsx
import { render, screen, waitFor } from '@testing-library/react'
import UserList from './UserList'

// Mock fetch
global.fetch = jest.fn()

const mockUsers = [
  { id: '1', name: 'John Doe', email: 'john@example.com' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com' }
]

describe('UserList', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear()
  })

  it('fetches and displays users', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => mockUsers
    })

    render(<UserList />)

    // Shows loading initially
    expect(screen.getByText('Loading...')).toBeInTheDocument()

    // Wait for users to load
    await waitFor(() => {
      expect(screen.getByText('John Doe - john@example.com')).toBeInTheDocument()
      expect(screen.getByText('Jane Smith - jane@example.com')).toBeInTheDocument()
    })

    expect(fetch).toHaveBeenCalledWith('/api/users')
  })

  it('handles fetch errors', async () => {
    (fetch as jest.Mock).mockRejectedValueOnce(new Error('Failed to fetch'))

    render(<UserList />)

    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument()
    })
  })
})`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Testing Custom Hooks</h2>
          <CodeBlock language="typescript">{`// hooks/useCounter.ts
import { useState, useCallback } from 'react'

export function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue)

  const increment = useCallback(() => setCount(c => c + 1), [])
  const decrement = useCallback(() => setCount(c => c - 1), [])
  const reset = useCallback(() => setCount(initialValue), [initialValue])

  return { count, increment, decrement, reset }
}

// useCounter.test.tsx
import { renderHook, act } from '@testing-library/react'
import { useCounter } from './useCounter'

describe('useCounter', () => {
  it('initializes with default value', () => {
    const { result } = renderHook(() => useCounter())
    expect(result.current.count).toBe(0)
  })

  it('initializes with custom value', () => {
    const { result } = renderHook(() => useCounter(10))
    expect(result.current.count).toBe(10)
  })

  it('increments count', () => {
    const { result } = renderHook(() => useCounter())
    
    act(() => {
      result.current.increment()
    })
    
    expect(result.current.count).toBe(1)
  })

  it('decrements count', () => {
    const { result } = renderHook(() => useCounter(5))
    
    act(() => {
      result.current.decrement()
    })
    
    expect(result.current.count).toBe(4)
  })

  it('resets to initial value', () => {
    const { result } = renderHook(() => useCounter(10))
    
    act(() => {
      result.current.increment()
      result.current.increment()
    })
    
    expect(result.current.count).toBe(12)
    
    act(() => {
      result.current.reset()
    })
    
    expect(result.current.count).toBe(10)
  })
})`}</CodeBlock>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Testing with Context</h2>
          <CodeBlock language="typescript">{`// Create a wrapper for context providers
import { ReactNode } from 'react'
import { render } from '@testing-library/react'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { UserProvider } from '@/contexts/UserContext'

function AllProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <UserProvider>
        {children}
      </UserProvider>
    </ThemeProvider>
  )
}

// Custom render function
function renderWithProviders(ui: React.ReactElement, options = {}) {
  return render(ui, { wrapper: AllProviders, ...options })
}

// Export custom render
export { renderWithProviders as render }
export * from '@testing-library/react'

// Usage in tests
import { render, screen } from '@/test-utils'

test('component uses theme context', () => {
  render(<MyComponent />)
  // Component has access to ThemeContext and UserContext
})`}</CodeBlock>
        </section>

        <div className="bg-linear-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mt-8">
          <h3 className="text-xl font-bold mb-3 text-yellow-900">🎯 Key Takeaways</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Use React Testing Library + Jest for React testing</li>
            <li>• Query by role/accessibility attributes, not implementation details</li>
            <li>• Use userEvent for realistic user interactions</li>
            <li>• Mock fetch/APIs with jest.fn() or MSW</li>
            <li>• Test hooks with renderHook from @testing-library/react</li>
            <li>• Create custom render with providers for context testing</li>
          </ul>
        </div>

        <Quiz questions={quizQuestions} title="Lesson 15 Quiz" lessonId="testing-react-basics" />
      </div>
    </LessonLayout>
  );
}
