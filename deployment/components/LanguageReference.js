// components/LanguageReference.js
import React from 'react';
import { FaQuestionCircle, FaLightbulb, FaTools } from 'react-icons/fa';
import { getLanguageReference } from '../lib/languageReference';

export default function LanguageReference({ language }) {
  const referenceData = getLanguageReference(language);
  
  return (
    <div className="card mb-4">
      <div className="card-header">
        <h3 className="mb-0">
          <i className="fas fa-book me-2"></i>
          {referenceData.name} - Common Statements & Functions
        </h3>
      </div>
      <div className="card-body">
        <p className="lead">
          This reference provides an overview of common statements, functions, and syntax patterns used in {referenceData.name}.
        </p>
        
        {referenceData.commonStatements.map((statement, index) => (
          <div key={index} className="mb-4">
            <h4 className="mt-4">{statement.title}</h4>
            <hr />
            
            <div className="row g-4">
              <div className="col-md-4">
                <div className="d-flex align-items-start">
                  <div className="me-3 mt-1">
                    <FaQuestionCircle className="text-primary fs-4" />
                  </div>
                  <div>
                    <h5>Description</h5>
                    <p className="mt-2">{statement.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="d-flex align-items-start">
                  <div className="me-3 mt-1">
                    <FaLightbulb className="text-warning fs-4" />
                  </div>
                  <div>
                    <h5>Syntax</h5>
                    <pre className="bg-light p-3 mt-2 rounded">
                      <code>{statement.syntax}</code>
                    </pre>
                  </div>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="d-flex align-items-start">
                  <div className="me-3 mt-1">
                    <FaTools className="text-success fs-4" />
                  </div>
                  <div>
                    <h5>Example</h5>
                    <pre className="bg-light p-3 mt-2 rounded">
                      <code>{statement.example}</code>
                    </pre>
                    <p className="mt-2">
                      <strong>Use Case:</strong> {statement.useCase}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <div className="alert alert-info mt-4">
          <h5 className="alert-heading">
            <i className="fas fa-lightbulb me-2"></i>
            Tip
          </h5>
          <p>
            This reference covers the most commonly used statements and functions in {referenceData.name}. 
            For more detailed information, refer to the official documentation or explore the other topics in this tutorial.
          </p>
        </div>
      </div>
    </div>
  );
}