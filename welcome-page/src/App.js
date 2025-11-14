import React from 'react';
import './App.css';

function App() {
  const handleLoginClick = () => {
    window.location.href = '/login';
  };

  return (
    <div className="App">
      <header className="App-header">
        <nav className="navbar">
          <button className="login-button" onClick={handleLoginClick}>
            Login
          </button>
        </nav>
      </header>
      <main>
        <h1>Welcome to Our Application</h1>
      </main>
    </div>
  );
}

export default App;
