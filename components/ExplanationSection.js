// components/ExplanationSection.js
import React from 'react';
import { FaQuestionCircle, FaLightbulb, FaTools } from 'react-icons/fa';

export default function ExplanationSection({ concept }) {
  // Special handling for Arduino pinouts concept to display images
  if (concept.id === 'pinouts' && concept.title === 'Arduino Pinout Diagrams') {
    return (
      <div className="card mb-4">
        <div className="card-header">
          <h3 className="mb-0">{concept.title}</h3>
        </div>
        <div className="card-body">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="d-flex align-items-start">
                <div className="me-3 mt-1">
                  <FaQuestionCircle className="text-primary fs-4" />
                </div>
                <div>
                  <h5>What</h5>
                  <div 
                    className="mt-2" 
                    dangerouslySetInnerHTML={{ __html: concept.what }} 
                  />
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="d-flex align-items-start">
                <div className="me-3 mt-1">
                  <FaLightbulb className="text-warning fs-4" />
                </div>
                <div>
                  <h5>Why</h5>
                  <div 
                    className="mt-2" 
                    dangerouslySetInnerHTML={{ __html: concept.why }} 
                  />
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="d-flex align-items-start">
                <div className="me-3 mt-1">
                  <FaTools className="text-success fs-4" />
                </div>
                <div>
                  <h5>How</h5>
                  <div 
                    className="mt-2" 
                    dangerouslySetInnerHTML={{ __html: concept.how }} 
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4">
            <h5>Arduino Uno Pinout Diagram</h5>
            <p>Official Arduino Uno pinout diagram from Arduino.cc:</p>
            <div className="text-center mb-3">
              <a href="/images/arduino-uno-pinout.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary me-2">
                Download Arduino Uno Pinout (PDF)
              </a>
            </div>
            
            <h5 className="mt-4">Arduino Nano Pinout Diagram</h5>
            <p>Official Arduino Nano pinout diagram from Arduino.cc:</p>
            <div className="text-center mb-3">
              <a href="/images/arduino-nano-pinout.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Download Arduino Nano Pinout (PDF)
              </a>
            </div>
            
            <div className="alert alert-info mt-4">
              <h6>Tip: High-Quality Pinout Diagrams</h6>
              <p>
                For high-quality PNG versions of these diagrams, we recommend visiting:
              </p>
              <ul>
                <li><a href="https://docs.arduino.cc/" target="_blank" rel="noopener noreferrer">Official Arduino Documentation</a></li>
                <li><a href="https://www.arduino.cc/reference/en/" target="_blank" rel="noopener noreferrer">Arduino Reference</a></li>
              </ul>
              <p>
                These official sources provide the most accurate and up-to-date pinout information for all Arduino boards.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card mb-4">
      <div className="card-header">
        <h3 className="mb-0">{concept.title}</h3>
      </div>
      <div className="card-body">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="d-flex align-items-start">
              <div className="me-3 mt-1">
                <FaQuestionCircle className="text-primary fs-4" />
              </div>
              <div>
                <h5>What</h5>
                <div 
                  className="mt-2" 
                  dangerouslySetInnerHTML={{ __html: concept.what }} 
                />
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="d-flex align-items-start">
              <div className="me-3 mt-1">
                <FaLightbulb className="text-warning fs-4" />
              </div>
              <div>
                <h5>Why</h5>
                <div 
                  className="mt-2" 
                  dangerouslySetInnerHTML={{ __html: concept.why }} 
                />
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="d-flex align-items-start">
              <div className="me-3 mt-1">
                <FaTools className="text-success fs-4" />
              </div>
              <div>
                <h5>How</h5>
                <div 
                  className="mt-2" 
                  dangerouslySetInnerHTML={{ __html: concept.how }} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}