import React, { useState } from 'react';
import "./Home.css";

// --- SVG Icon Components ---
const IconUser = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size}
    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const IconLock = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size}
    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const IconHome = ({ className, size = 28 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size}
    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const IconLogIn = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size}
    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
    <polyline points="10 17 15 12 10 7"></polyline>
    <line x1="15" y1="12" x2="3" y2="12"></line>
  </svg>
);

const IconUserPlus = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size}
    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="8.5" cy="7" r="4"></circle>
    <line x1="20" y1="8" x2="20" y2="14"></line>
    <line x1="17" y1="11" x2="23" y2="11"></line>
  </svg>
);

const IconLogOut = ({ className, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size}
    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
    <polyline points="16 17 21 12 16 7"></polyline>
    <line x1="21" y1="12" x2="9" y2="12"></line>
  </svg>
);

// --- Background ---
const GridBackground = () => <div className="grid-background"></div>;

// --- Home Page ---
const HomePage = ({ setView }) => (
  <div className="page home-page">
    <h1 className="page-title">Welcome to Our Platform</h1>
    <p className="page-subtitle">
      Discover a seamless experience. Join our community to unlock exclusive features and content. Get started in seconds.
    </p>
    <div className="button-row">
      <button onClick={() => setView('signin')} className="btn btn-primary">
        <IconLogIn /> Sign In
      </button>
      <button onClick={() => setView('signup')} className="btn btn-outline">
        <IconUserPlus /> Sign Up
      </button>
    </div>
  </div>
);

// --- Authenticated View ---
const AuthenticatedView = ({ handleSignOut }) => (
  <div className="page auth-page">
    <h1 className="page-title">Welcome!</h1>
    <p className="page-subtitle">You have successfully signed in.</p>
    <button onClick={handleSignOut} className="btn btn-danger">
      <IconLogOut /> Sign Out
    </button>
  </div>
);

// --- Sign In ---
const SignInPage = ({ setView, handleSignIn }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    handleSignIn();
  };

  return (
    <div className="card">
      <h2 className="card-title">Welcome Back!</h2>
      <p className="card-subtitle">Please sign in to continue.</p>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Email Address</label>
          <div className="input-wrapper">
            <IconUser className="input-icon" />
            <input type="email" placeholder="you@example.com" required />
          </div>
        </div>
        <div className="form-group">
          <label>Password</label>
          <div className="input-wrapper">
            <IconLock className="input-icon" />
            <input type="password" placeholder="••••••••" required />
          </div>
        </div>
        <button type="submit" className="btn btn-primary w-full">Sign In</button>
      </form>
      <p className="text-muted">
        Don't have an account?{' '}
        <button onClick={() => setView('signup')} className="link">Sign Up</button>
      </p>
    </div>
  );
};

// --- Sign Up ---
const SignUpPage = ({ setView, handleSignUp }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    handleSignUp();
  };

  return (
    <div className="card">
      <h2 className="card-title">Create Account</h2>
      <p className="card-subtitle">Join us and start your journey.</p>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Email Address</label>
          <div className="input-wrapper">
            <IconUser className="input-icon" />
            <input type="email" placeholder="you@example.com" required />
          </div>
        </div>
        <div className="form-group">
          <label>Password</label>
          <div className="input-wrapper">
            <IconLock className="input-icon" />
            <input type="password" placeholder="Minimum 6 characters" required />
          </div>
        </div>
        <button type="submit" className="btn btn-primary w-full">Create Account</button>
      </form>
      <p className="text-muted">
        Already have an account?{' '}
        <button onClick={() => setView('signin')} className="link">Sign In</button>
      </p>
    </div>
  );
};

// --- Main App ---
export default function App() {
  const [view, setView] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSignUp = () => setIsAuthenticated(true);
  const handleSignIn = () => setIsAuthenticated(true);
  const handleSignOut = () => {
    setIsAuthenticated(false);
    setView('home');
  };

  const goHome = () => setView('home');

  const renderView = () => {
    if (isAuthenticated) return <AuthenticatedView handleSignOut={handleSignOut} />;
    switch (view) {
      case 'signin': return <SignInPage setView={setView} handleSignIn={handleSignIn} />;
      case 'signup': return <SignUpPage setView={setView} handleSignUp={handleSignUp} />;
      case 'home':
      default: return <HomePage setView={setView} />;
    }
  };

  return (
    <div className="app">
      <GridBackground />
      <header className="header">
        <nav>
          <button onClick={goHome} className="brand">
            <IconHome className="brand-icon" /> <span>AuthHome</span>
          </button>
        </nav>
      </header>
      <main className="main">
        {renderView()}
      </main>
    </div>
  );
}
