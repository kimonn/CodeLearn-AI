export const reactTutorialData = {
  name: "React",
  icon: "fab fa-react",
  color: "react",
  concepts: [
    {
      id: "installation",
      title: "Installation & Setup",
      what: "React can be added to an existing project or you can create a new React application using Create React App, which sets up a modern development environment.",
      why: "Create React App provides a preconfigured setup with webpack, Babel, ESLint, and other tools that are optimized for React development.",
      how: "Use npx to create a new React application without installing anything globally. Navigate to your project directory and start the development server.",
      example: `# Create a new React application
npx create-react-app my-react-app

# Navigate to your project directory
cd my-react-app

# Start the development server
npm start

# Your application will be available at http://localhost:3000

# Build for production
npm run build`
    },
    {
      id: "components",
      title: "Components",
      what: "Components let you split the UI into independent, reusable pieces, and think about each piece in isolation.",
      why: "Components make your code more modular, reusable, and easier to maintain. They also enable better testing and debugging.",
      how: "Create components as JavaScript functions that return JSX. Use props to pass data to components.",
      example: `// Functional Component
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Using the component
function App() {
  return (
    <div>
      <Welcome name="Alice" />
      <Welcome name="Bob" />
    </div>
  );
}

// With Hooks
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}`
    },
    {
      id: "props",
      title: "Props",
      what: "Props (short for properties) are a way to pass data from parent components to child components.",
      why: "Props enable component communication and make components reusable with different data.",
      how: "Pass data as attributes to components. Access props in functional components through the props parameter.",
      example: `// Parent component passing props
function App() {
  return (
    <div>
      <UserCard name="Alice" age={30} isActive={true} />
      <UserCard name="Bob" age={25} isActive={false} />
    </div>
  );
}

// Child component receiving props
function UserCard(props) {
  return (
    <div className="user-card">
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Status: {props.isActive ? 'Active' : 'Inactive'}</p>
    </div>
  );
}

// Destructuring props
function UserCard({ name, age, isActive }) {
  return (
    <div className="user-card">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Status: {isActive ? 'Active' : 'Inactive'}</p>
    </div>
  );
}

// Default props
UserCard.defaultProps = {
  isActive: false
};`
    },
    {
      id: "state",
      title: "State Management",
      what: "State is a built-in object that allows components to manage and update data over time.",
      why: "State is essential for creating interactive components that can change based on user actions or other events.",
      how: "Use the useState hook in functional components to manage state. Update state with the setter function it returns.",
      example: `import { useState } from 'react';

function Counter() {
  // Declare state variable and setter function
  const [count, setCount] = useState(0);
  
  // Declare multiple state variables
  const [name, setName] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>
      
      <input 
        type="text" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="Enter your name"
      />
      <p>Hello, {name}!</p>
      
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>
    </div>
  );
}

// Complex state with objects
function UserProfile() {
  const [user, setUser] = useState({
    name: '',
    email: '',
    age: 0
  });

  const updateName = (name) => {
    setUser(prevUser => ({
      ...prevUser,
      name: name
    }));
  };

  return (
    <div>
      <input 
        type="text" 
        value={user.name} 
        onChange={(e) => updateName(e.target.value)} 
      />
      <p>User: {user.name}</p>
    </div>
  );
}`
    },
    {
      id: "events",
      title: "Event Handling",
      what: "React handles events using synthetic events, which are cross-browser wrappers around browser's native events.",
      why: "Event handling is essential for creating interactive user interfaces that respond to user actions.",
      how: "Attach event handlers to JSX elements using camelCase event names. Pass functions (not function calls) as event handlers.",
      example: `function Button() {
  // Event handler function
  const handleClick = () => {
    alert('Button clicked!');
  };

  // Event handler with parameters
  const handleDelete = (id) => {
    return () => {
      console.log('Deleting item:', id);
    };
  };

  // Event handler with event object
  const handleChange = (event) => {
    console.log('Input value:', event.target.value);
  };

  return (
    <div>
      {/* Basic event handling */}
      <button onClick={handleClick}>
        Click me
      </button>
      
      {/* Event handling with parameters */}
      <button onClick={handleDelete(123)}>
        Delete item
      </button>
      
      {/* Form events */}
      <input 
        type="text" 
        onChange={handleChange} 
        placeholder="Type something..."
      />
      
      {/* Preventing default behavior */}
      <a href="https://example.com" onClick={(e) => {
        e.preventDefault();
        console.log('Link clicked but navigation prevented');
      }}>
        Click me (won't navigate)
      </a>
    </div>
  );
}

// Class component event handling (for reference)
class ButtonClass extends React.Component {
  handleClick = () => {
    alert('Button clicked!');
  };

  render() {
    return (
      <button onClick={this.handleClick}>
        Click me
      </button>
    );
  }
}`
    },
    {
      id: "lifecycle",
      title: "Component Lifecycle",
      what: "Component lifecycle methods are special methods that get called at specific points during a component's existence.",
      why: "Lifecycle methods allow you to run code at specific times, such as when a component mounts, updates, or unmounts.",
      how: "Use useEffect hook in functional components to replicate lifecycle behavior. Use class component methods for class components.",
      example: `import { useState, useEffect } from 'react';

function LifecycleDemo() {
  const [count, setCount] = useState(0);

  // componentDidMount equivalent
  useEffect(() => {
    console.log('Component mounted');
    
    // componentWillUnmount equivalent
    return () => {
      console.log('Component will unmount');
    };
  }, []); // Empty dependency array means run once

  // componentDidUpdate equivalent
  useEffect(() => {
    console.log('Count updated:', count);
  }, [count]); // Run when count changes

  // Runs on every render
  useEffect(() => {
    console.log('Component rendered');
  });

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

// Fetching data with useEffect
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      try {
        const response = await fetch(\`/api/users/\${userId}\`);
        const userData = await response.json();
        setUser(userData);
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]); // Run when userId changes

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}`
    },
    {
      id: "hooks",
      title: "React Hooks",
      what: "Hooks are functions that let you 'hook into' React state and lifecycle features from functional components.",
      why: "Hooks allow you to use state and other React features without writing a class, making components simpler and more reusable.",
      how: "Use built-in hooks like useState, useEffect, useContext, etc. Create custom hooks to share stateful logic between components.",
      example: `import { useState, useEffect, useContext, useReducer } from 'react';

// useState - State management
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// useEffect - Side effects
function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <p>Timer: {seconds} seconds</p>;
}

// useContext - Context consumption
const ThemeContext = React.createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <button 
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className={theme}
    >
      Current theme: {theme}
    </button>
  );
}

// useReducer - Complex state logic
const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}`
    },
    {
      id: "forms",
      title: "Forms and Validation",
      what: "React forms handle user input and can be controlled (managed by React state) or uncontrolled (managed by the DOM).",
      why: "Forms are essential for collecting user input and enabling interactions with your application.",
      how: "Use controlled components with state to manage form inputs. Implement validation to ensure data quality.",
      example: `import { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length === 0) {
      // Form is valid, submit data
      console.log('Form submitted:', formData);
      // Reset form
      setFormData({ name: '', email: '', message: '' });
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>
      
      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      
      <div>
        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && <span className="error">{errors.message}</span>}
      </div>
      
      <button type="submit">Submit</button>
    </form>
  );
}`
    },
    {
      id: "conditional-rendering",
      title: "Conditional Rendering",
      what: "Conditional rendering allows you to display different components or elements based on certain conditions.",
      why: "Conditional rendering is essential for creating dynamic user interfaces that respond to state changes or user interactions.",
      how: "Use JavaScript operators like if, &&, and ternary operators to conditionally render components.",
      example: `function Greeting({ isLoggedIn }) {
  // Using if statement
  if (isLoggedIn) {
    return <h1>Welcome back!</h1>;
  }
  return <h1>Please sign up.</h1>;
}

function Mailbox({ unreadMessages }) {
  return (
    <div>
      <h1>Hello!</h1>
      {/* Using && operator */}
      {unreadMessages.length > 0 && (
        <h2>
          You have {unreadMessages.length} unread messages.
        </h2>
      )}
    </div>
  );
}

function LoginControl() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Using ternary operator
  return (
    <div>
      {isLoggedIn ? (
        <div>
          <h1>Welcome back!</h1>
          <button onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </div>
      ) : (
        <div>
          <h1>Please sign up.</h1>
          <button onClick={() => setIsLoggedIn(true)}>
            Login
          </button>
        </div>
      )}
    </div>
  );
}

function WarningBanner({ warn }) {
  // Returning null to prevent rendering
  if (!warn) {
    return null;
  }

  return (
    <div className="warning">
      Warning!
    </div>
  );
}

function Page() {
  const [showWarning, setShowWarning] = useState(true);

  return (
    <div>
      <WarningBanner warn={showWarning} />
      <button onClick={() => setShowWarning(!showWarning)}>
        {showWarning ? 'Hide' : 'Show'} warning
      </button>
    </div>
  );
}`
    },
    {
      id: "context",
      title: "Context API",
      what: "Context provides a way to pass data through the component tree without having to pass props down manually at every level.",
      why: "Context is useful for sharing global data like user authentication, themes, or preferences across many components.",
      how: "Create a context with createContext, provide values with Context.Provider, and consume them with useContext hook.",
      example: `import { createContext, useContext, useState } from 'react';

// Create context
const ThemeContext = createContext();
const UserContext = createContext();

// Provider component
export function AppProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <UserContext.Provider value={{ user, setUser }}>
        {children}
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}

// Custom hooks for consuming context
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

// Components that consume context
function ThemedButton() {
  const { theme, setTheme } = useTheme();
  
  return (
    <button 
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className={theme}
    >
      Toggle theme
    </button>
  );
}

function UserProfile() {
  const { user } = useUser();
  
  if (!user) {
    return <div>Please log in</div>;
  }
  
  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
    </div>
  );
}

// App component using providers
function App() {
  return (
    <AppProvider>
      <div>
        <ThemedButton />
        <UserProfile />
      </div>
    </AppProvider>
  );
}`
    },
    {
      id: "refs",
      title: "Refs and DOM Access",
      what: "Refs provide a way to access DOM nodes or React elements created in the render method.",
      why: "Refs are useful for managing focus, text selection, or triggering animations directly on DOM elements.",
      how: "Use useRef hook to create refs and attach them to JSX elements with the ref attribute.",
      example: `import { useRef, useEffect } from 'react';

function TextInputWithFocusButton() {
  const inputRef = useRef(null);

  const focusInput = () => {
    // Access the DOM node directly
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>
        Focus the input
      </button>
    </div>
  );
}

function MeasureExample() {
  const divRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (divRef.current) {
      const { offsetWidth, offsetHeight } = divRef.current;
      setDimensions({ width: offsetWidth, height: offsetHeight });
    }
  }, []);

  return (
    <div>
      <div ref={divRef} style={{ width: 200, height: 100, backgroundColor: 'lightblue' }}>
        Resize me!
      </div>
      <p>Width: {dimensions.width}px</p>
      <p>Height: {dimensions.height}px</p>
    </div>
  );
}

function VideoPlayer() {
  const videoRef = useRef(null);

  const play = () => {
    videoRef.current.play();
  };

  const pause = () => {
    videoRef.current.pause();
  };

  return (
    <div>
      <video ref={videoRef} width="400" controls>
        <source src="movie.mp4" type="video/mp4" />
      </video>
      <div>
        <button onClick={play}>Play</button>
        <button onClick={pause}>Pause</button>
      </div>
    </div>
  );
}`
    },
    {
      id: "portals",
      title: "Portals",
      what: "Portals provide a way to render children into a DOM node that exists outside the DOM hierarchy of the parent component.",
      why: "Portals are useful for components like modals, tooltips, and dropdowns that need to break out of their container's overflow or z-index context.",
      how: "Use ReactDOM.createPortal to render children into a different DOM node.",
      example: `import { useState } from 'react';
import { createPortal } from 'react-dom';

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <h1>My App</h1>
      <button onClick={() => setIsModalOpen(true)}>
        Open Modal
      </button>
      
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
      >
        <h2>Modal Title</h2>
        <p>This is modal content!</p>
      </Modal>
    </div>
  );
}

// CSS for modal
/*
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
*/`
    },
    {
      id: "error-boundaries",
      title: "Error Boundaries",
      what: "Error boundaries are React components that catch JavaScript errors anywhere in their child component tree, log those errors, and display a fallback UI.",
      why: "Error boundaries prevent the entire application from crashing when a component throws an error, providing a better user experience.",
      how: "Create a class component with componentDidCatch and getDerivedStateFromError lifecycle methods to implement an error boundary.",
      example: `import React from 'react';

// Error boundary component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to an error reporting service
    console.error("Error caught by boundary:", error, errorInfo);
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      // Render fallback UI
      return (
        <div>
          <h2>Something went wrong.</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo.componentStack}
          </details>
        </div>
      );
    }

    return this.props.children;
  }
}

// Component that throws an error
function BuggyCounter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    
    // Throw an error when count reaches 5
    if (count === 4) {
      throw new Error('I crashed!');
    }
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
}

// App component using error boundary
function App() {
  return (
    <div>
      <h1>Error Boundary Example</h1>
      <ErrorBoundary>
        <BuggyCounter />
      </ErrorBoundary>
    </div>
  );
}`
    },
    {
      id: "performance",
      title: "Performance Optimization",
      what: "Performance optimization techniques help improve the speed and responsiveness of React applications.",
      why: "Optimized applications provide better user experiences and can handle larger amounts of data more efficiently.",
      how: "Use React.memo, useMemo, useCallback, and lazy loading to optimize performance.",
      example: `import { useState, memo, useMemo, useCallback } from 'react';

// React.memo for component memoization
const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {
  console.log('ExpensiveComponent rendered');
  
  // Expensive computation
  const result = data.map(item => item.value * 2);
  
  return (
    <div>
      {result.map((value, index) => (
        <span key={index}>{value}</span>
      ))}
    </div>
  );
});

// useMemo for expensive calculations
function FibonacciCalculator() {
  const [count, setCount] = useState(10);
  
  // Memoize expensive calculation
  const fibonacci = useMemo(() => {
    console.log('Calculating Fibonacci');
    const fib = (n) => {
      if (n <= 1) return n;
      return fib(n - 1) + fib(n - 2);
    };
    return fib(count);
  }, [count]); // Only recalculate when count changes
  
  return (
    <div>
      <p>Fibonacci of {count} is {fibonacci}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// useCallback for function memoization
function ParentComponent() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // Memoize callback function
  const handleClick = useCallback(() => {
    console.log('Button clicked');
    setCount(count + 1);
  }, [count]); // Only recreate when count changes
  
  return (
    <div>
      <input 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="Type something"
      />
      <ChildComponent onClick={handleClick} />
      <p>Count: {count}</p>
    </div>
  );
}

const ChildComponent = memo(function ChildComponent({ onClick }) {
  console.log('ChildComponent rendered');
  return (
    <button onClick={onClick}>
      Click me
    </button>
  );
});

// Code splitting with lazy loading
import { lazy, Suspense } from 'react';

// Lazy load component
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  const [showComponent, setShowComponent] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowComponent(true)}>
        Load Heavy Component
      </button>
      
      {showComponent && (
        <Suspense fallback={<div>Loading...</div>}>
          <HeavyComponent />
        </Suspense>
      )}
    </div>
  );
}`
    },
    {
      id: "custom-hooks",
      title: "Custom Hooks",
      what: "Custom hooks are JavaScript functions that allow you to extract component logic into reusable functions.",
      why: "Custom hooks help you share stateful logic between components without duplicating code or adding unnecessary nesting.",
      how: "Create functions that use built-in hooks and follow the naming convention useSomething.",
      example: `import { useState, useEffect } from 'react';

// Custom hook for form handling
function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (onSubmit) => (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      onSubmit(values);
    }
  };

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit
  };
}

// Usage of custom form hook
function ContactForm() {
  const validate = (values) => {
    const errors = {};
    if (!values.email) errors.email = 'Email is required';
    if (!values.message) errors.message = 'Message is required';
    return errors;
  };

  const {
    values,
    errors,
    handleChange,
    handleSubmit
  } = useForm({ email: '', message: '' }, validate);

  const onSubmit = (formData) => {
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        name="email"
        value={values.email}
        onChange={handleChange}
        placeholder="Email"
      />
      {errors.email && <span>{errors.email}</span>}
      
      <textarea
        name="message"
        value={values.message}
        onChange={handleChange}
        placeholder="Message"
      />
      {errors.message && <span>{errors.message}</span>}
      
      <button type="submit">Submit</button>
    </form>
  );
}

// Custom hook for data fetching
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

// Usage of custom fetch hook
function UserProfile({ userId }) {
  const { data: user, loading, error } = useFetch(\`/api/users/\${userId}\`);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}`
    },
    {
      id: "ssr",
      title: "Server-Side Rendering",
      what: "Server-side rendering (SSR) is the ability to render React components on the server and send the HTML to the client.",
      why: "SSR improves initial load performance, enables better SEO, and provides a better user experience for users with slow devices or connections.",
      how: "Use frameworks like Next.js that provide built-in SSR capabilities, or implement SSR manually with ReactDOMServer.",
      example: `// Example with Next.js (getServerSideProps)
export async function getServerSideProps(context) {
  // Fetch data on the server
  const res = await fetch(\`https://api.example.com/user/\${context.params.id}\`);
  const user = await res.json();

  // Pass data to the page via props
  return {
    props: {
      user,
    },
  };
}

export default function UserProfile({ user }) {
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}

// Manual SSR implementation (Node.js)
import React from 'react';
import { renderToString } from 'react-dom/server';
import express from 'express';

// App component
function App({ data }) {
  return (
    <html>
      <head>
        <title>SSR Example</title>
      </head>
      <body>
        <div id="root">
          <h1>Hello {data.name}!</h1>
          <p>Your data: {data.content}</p>
        </div>
      </body>
    </html>
  );
}

// Server setup
const app = express();

app.get('/', async (req, res) => {
  // Fetch data on server
  const data = await fetchData(); // Your data fetching logic
  
  // Render component to string
  const html = renderToString(<App data={data} />);
  
  // Send HTML response
  res.send(\`
    <!DOCTYPE html>
    \${html}
  \`);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

// Static site generation with Next.js (getStaticProps)
export async function getStaticProps() {
  // Fetch data at build time
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return {
    props: {
      posts,
    },
    // Revalidate every 60 seconds
    revalidate: 60,
  };
}

export default function Blog({ posts }) {
  return (
    <div>
      <h1>Blog Posts</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}`
    },
    {
      id: "testing",
      title: "Advanced Testing Patterns",
      what: "Advanced testing patterns help ensure your React components work correctly in various scenarios and edge cases.",
      why: "Comprehensive testing increases confidence in your code, reduces bugs, and makes refactoring safer.",
      how: "Use testing libraries like React Testing Library, Jest, and testing utilities to write effective tests.",
      example: `// __tests__/components/Button.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import Button from '../../components/Button';

describe('Button component', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Click me</Button>);
    expect(screen.getByText('Click me')).toBeDisabled();
  });

  it('has correct CSS classes', () => {
    render(<Button variant="primary">Click me</Button>);
    expect(screen.getByText('Click me')).toHaveClass('btn', 'btn-primary');
  });
});

// __tests__/components/Form.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactForm from '../../components/ContactForm';

describe('ContactForm component', () => {
  it('validates required fields', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    
    // Try to submit empty form
    await user.click(screen.getByText('Submit'));
    
    // Check for error messages
    expect(await screen.findByText('Email is required')).toBeInTheDocument();
    expect(await screen.findByText('Message is required')).toBeInTheDocument();
  });

  it('submits form with valid data', async () => {
    const user = userEvent.setup();
    const mockSubmit = jest.fn();
    render(<ContactForm onSubmit={mockSubmit} />);
    
    // Fill in form
    await user.type(screen.getByLabelText('Email'), 'test@example.com');
    await user.type(screen.getByLabelText('Message'), 'Hello world');
    
    // Submit form
    await user.click(screen.getByText('Submit'));
    
    // Check if submit handler was called
    expect(mockSubmit).toHaveBeenCalledWith({
      email: 'test@example.com',
      message: 'Hello world'
    });
  });
});

// __tests__/hooks/useCounter.test.js
import { renderHook, act } from '@testing-library/react';
import useCounter from '../../hooks/useCounter';

describe('useCounter hook', () => {
  it('initializes with correct default value', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it('initializes with provided initial value', () => {
    const { result } = renderHook(() => useCounter(5));
    expect(result.current.count).toBe(5);
  });

  it('increments count correctly', () => {
    const { result } = renderHook(() => useCounter());
    
    act(() => {
      result.current.increment();
    });
    
    expect(result.current.count).toBe(1);
  });

  it('decrements count correctly', () => {
    const { result } = renderHook(() => useCounter(5));
    
    act(() => {
      result.current.decrement();
    });
    
    expect(result.current.count).toBe(4);
  });

  it('resets count to initial value', () => {
    const { result } = renderHook(() => useCounter(10));
    
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.reset();
    });
    
    expect(result.current.count).toBe(10);
  });
});

// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '^@/components/(.*)$': '<rootDir>/src/components/$1',
    '^@/hooks/(.*)$': '<rootDir>/src/hooks/$1',
  },
};

// jest.setup.js
import '@testing-library/jest-dom';`
    }
  ],
  learningPaths: [
    {
      id: "beginner",
      title: "Beginner",
      description: "Start your React journey with the basics",
      topics: [
        { id: "components", title: "Components and JSX" },
        { id: "props", title: "Props" },
        { id: "state", title: "State Management" },
        { id: "events", title: "Event Handling" }
      ]
    },
    {
      id: "intermediate",
      title: "Intermediate",
      description: "Build on your foundation with core React concepts",
      topics: [
        { id: "lifecycle", title: "Component Lifecycle" },
        { id: "hooks", title: "React Hooks" },
        { id: "forms", title: "Forms and Validation" },
        { id: "conditional-rendering", title: "Conditional Rendering" }
      ]
    },
    {
      id: "advanced",
      title: "Advanced",
      description: "Master advanced React features and patterns",
      topics: [
        { id: "context", title: "Context API" },
        { id: "refs", title: "Refs and DOM Access" },
        { id: "portals", title: "Portals" },
        { id: "error-boundaries", title: "Error Boundaries" }
      ]
    },
    {
      id: "expert",
      title: "Expert",
      description: "Deep dive into advanced concepts and optimizations",
      topics: [
        { id: "performance", title: "Performance Optimization" },
        { id: "custom-hooks", title: "Custom Hooks" },
        { id: "ssr", title: "Server-Side Rendering" },
        { id: "testing", title: "Advanced Testing Patterns" }
      ]
    }
  ]
};