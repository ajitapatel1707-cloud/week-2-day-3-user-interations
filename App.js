import React, { useState } from 'react';
import './App.css'; // Assuming you have a basic App.css

// --- 1. Like Button Task ---
function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);

  const handleLikeToggle = () => {
    setIsLiked(!isLiked);
  };

  return (
    <div className="task-container">
      <h2>1. Like Button</h2>
      <button onClick={handleLikeToggle} style={{ padding: '8px', cursor: 'pointer' }}>
        {isLiked ? '❤️ Liked' : '🤍 Like'}
      </button>
    </div>
  );
}

// --- 2. Mark as Done/Completed Task ---
function TaskItem({ taskName }) {
  const [isCompleted, setIsCompleted] = useState(false);

  const handleToggleDone = () => {
    setIsCompleted(!isCompleted);
  };

  return (
    <div className="task-container">
      <h2>2. Mark as Done/Completed</h2>
      <p style={{ textDecoration: isCompleted ? 'line-through' : 'none', fontWeight: 'bold' }}>
        Task: {taskName}
      </p>
      <button onClick={handleToggleDone} style={{ cursor: 'pointer' }}>
        {isCompleted ? 'Undo' : 'Mark as Done'}
      </button>
    </div>
  );
}

// --- 3. Expand/Collapse Details Task ---
function DetailsComponent() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggleDetails = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="task-container">
      <h2>3. Expand/Collapse Details</h2>
      <button onClick={handleToggleDetails} style={{ cursor: 'pointer' }}>
        {isExpanded ? 'Collapse ▲' : 'Expand ▼'}
      </button>
      {/* Conditional Rendering */}
      {isExpanded && (
        <p style={{ marginTop: '10px', backgroundColor: '#f0f0f0', padding: '10px' }}>
          This is the detailed information that appears only when the state (isExpanded) is true.
        </p>
      )}
    </div>
  );
}

// --- 4. Increment/Decrement Quantity Task ---
function QuantityCounter() {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    setQuantity(prevQuantity => prevQuantity + 1);
  };

  const handleDecrement = () => {
    // Prevent quantity from going below 1
    if (quantity > 1) {
      setQuantity(prevQuantity => prevQuantity - 1);
    }
  };

  return (
    <div className="task-container">
      <h2>4. Increment/Decrement Quantity</h2>
      <button onClick={handleDecrement} style={{ cursor: 'pointer' }}>-</button>
      <span style={{ margin: '0 15px', fontSize: '1.2em' }}>Quantity: *{quantity}*</span>
      <button onClick={handleIncrement} style={{ cursor: 'pointer' }}>+</button>
    </div>
  );
}

// --- 5. Theme Toggle (Light/Dark) Task ---
function ThemeSwitcher() {
  // Use 'light' as the initial state
  const [theme, setTheme] = useState('light'); 

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // Styles based on the current theme state
  const themeStyle = {
    backgroundColor: theme === 'dark' ? '#333' : '#FFF',
    color: theme === 'dark' ? '#FFF' : '#333',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #ccc'
  };

  return (
    <div style={themeStyle}>
      <h2>5. Theme Toggle ({theme.toUpperCase()} Mode)</h2>
      <button onClick={toggleTheme} style={{ cursor: 'pointer' }}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </div>
  );
}

// --- Main App Component ---
function App() {
  return (
    <div className="App" style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Day 3 Tasks: State and User Interactions</h1>
      <p>All interactions implemented using the useState React Hook.</p>
      
      <hr style={{ margin: '20px 0' }} />
      <LikeButton />
      
      <hr style={{ margin: '20px 0' }} />
      <TaskItem taskName="Master React State" /> 
      
      <hr style={{ margin: '20px 0' }} />
      <DetailsComponent />
      
      <hr style={{ margin: '20px 0' }} />
      <QuantityCounter />
      
      <hr style={{ margin: '20px 0' }} />
      <ThemeSwitcher />
      
    </div>
  );
}

export default App;