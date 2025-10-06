// components/Layout.js
import React from 'react';
import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <nav className="navbar navbar-expand-lg navbar-dark bg-brunei">
        <div className="container">
          <div className="d-flex align-items-center">
            <Link className="navbar-brand d-flex align-items-center" href="/">
              <i className="fas fa-code me-2"></i>
              <span className="fs-4">CodeLearn AI</span>
            </Link>
            <div className="vr text-white mx-3 opacity-50"></div>
            <div className="d-flex align-items-center">
              <img 
                src="/images/ubd-logo-transparent.png" 
                alt="UBD Logo" 
                style={{ height: '40px', width: 'auto', marginRight: '15px' }}
              />
              <span className="text-dark fs-5">School of Digital Science, UBD</span>
            </div>
          </div>
          <div className="navbar-nav ms-auto">
            <Link className="nav-link fs-6" href="/">
              Home
            </Link>
          </div>
        </div>
      </nav>

      <main className="container py-4 flex-grow-1">
        {children}
      </main>

      <footer className="bg-dark text-light py-4 mt-auto">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} CodeLearn AI - Interactive Programming Tutorials with AI Assistance
            </p>
            <div className="d-flex align-items-center">
              <img 
                src="/images/ubd-logo-transparent.png" 
                alt="UBD Logo" 
                style={{ height: '25px', width: 'auto', marginRight: '10px' }}
              />
              <span className="text-dark">School of Digital Science, UBD</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}