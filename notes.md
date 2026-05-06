# what is React?
React is a javascript library used for building user interfaces. It allows for the creating of modular reusable components that structure an application efficently.

## JSX (Javascript XML)
JSZ enables the embeding of HTML like elements directly within JS.
eg.
```
function Welcome(){
    return <h1>Hello, React!</h1>;
}
```
## Components
- Everything in a React application revolves around components 
- A component is a reusable piece of the UI that encapsulates its own logic and rendering

## Component Composition
- Components can be nested within other components to build a more complex UI.
```
// Parent Component
function App() {
  return (
    <div>
      <h1>Nested Components Example</h1>
      <Dashboard />
    </div>
  );
}

// Dashboard Component (Parent to UserProfile)
function Dashboard() {
  return (
    <div>
      <h2>Welcome to the Dashboard</h2>
      <UserProfile />
    </div>
  );
}

// UserProfile Component (Child Component)
function UserProfile() {
  return (
    <div>
      <h3>User Profile</h3>
      <p>Name: Alice</p>
      <p>Status: Active</p>
    </div>
  );
}

export default App;
```

## State and Props
- *State* allows components to store and manage dynamic data
    - *useState(defaultVal)* accepts a default value and returns a 2 element array that is often destructed. The first element is the value being held, the second element is the setter for the value.
- *Props* enable componenets to recieve and use data from a parent component.

Example:
```
import { useState } from "react";

// Parent Component
function App() {
  return (
    <div>
      <h1>State and Props Example</h1>
      <Counter initialCount={0} />
    </div>
  );
}

// Child Component using State and Props
function Counter({ initialCount }) {
  const [count, setCount] = useState(initialCount);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}

export default App;
```

## Rendering Logic:
- Components conditionally render elements based on state or props
Example:
```
function Status({ isLoggedIn }) {
    return isLoggedIn ? <h1>Welcome Back!</h1> : <h1>Please Log In</h1>;
}
```

## Virtual DOM
React’s Virtual DOM provides superior performance for complex, high-frequency updates by batching changes and updating only modified elements in memory before syncing with the Real DOM. While direct DOM manipulation (using getElementById, etc.) is faster for single, isolated changes, it is inefficient for modern, large-scale applications due to expensive browser re-paints.