// pages/index.js
import React from 'react';
import LanguageSelector from '../components/LanguageSelector';

export default function HomePage() {
  return (
    <div className="py-4">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">
          <i className="fas fa-code me-3 text-brunei"></i>
          CodeLearn AI
        </h1>
        <p className="lead text-muted">
          Master programming through interactive tutorials with AI-powered assistance
        </p>
        <div className="mt-3 p-3 bg-light rounded">
          <p className="mb-0">
            <img 
              src="/images/ubd-logo-transparent.png" 
              alt="UBD Logo" 
              style={{ height: '24px', width: 'auto', marginRight: '8px' }}
            />
            <strong className="text-dark">School of Digital Science, UBD</strong> - Empowering the next generation of digital innovators
          </p>
        </div>
      </div>
      
      <LanguageSelector />
      
      <div className="row mt-5">
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm hover-card">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-question-circle text-brunei me-2"></i>
                What, Why, How
              </h5>
              <p className="card-text">
                Each concept is explained through three perspectives: what it is, why you need it, and how to implement it.
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm hover-card">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-laptop-code text-brunei me-2"></i>
                Hands-on Practice
              </h5>
              <p className="card-text">
                Practice coding directly in your browser with side-by-side examples and instant feedback.
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm hover-card">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-robot text-brunei me-2"></i>
                AI Assistance
              </h5>
              <p className="card-text">
                Get AI-powered suggestions, code fixes, and completions to accelerate your learning.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="row mt-4">
        <div className="col-12">
          <div className="alert alert-brunei" role="alert">
            <h5 className="alert-heading">
              <i className="fas fa-university me-2"></i>
              Proudly Hosted by School of Digital Science, UBD
            </h5>
            <p className="mb-0">
              <img 
                src="/images/ubd-logo-transparent.png" 
                alt="UBD Logo" 
                style={{ height: '20px', width: 'auto', marginRight: '6px' }}
              />
              <span className="text-dark">This educational platform is maintained by the School of Digital Science at Universiti Brunei Darussalam 
              to support programming education in Brunei.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}