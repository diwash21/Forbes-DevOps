import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function WelcomePage() {
  return (
    <div className="App">
      <header className="App-header">
        <nav className="navbar">
          <Link to="/login" className="login-button">
            Login
          </Link>
        </nav>
      </header>
      <main>
        <h1>Welcome to Our Application</h1>
      </main>
    </div>
  );
}

export default WelcomePage;
