// components/AIAssistant.js
import React, { useState } from 'react';
import { getAISuggestions } from '../lib/aiService';
import { FaMagic, FaWrench, FaExpand } from 'react-icons/fa';

export default function AIAssistant({ code, language, onCodeUpdate }) {
  const [suggestions, setSuggestions] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAISuggestion = async (action) => {
    setIsLoading(true);
    setError('');
    try {
      const result = await getAISuggestions(code, language, action);
      if (action === 'suggest') {
        setSuggestions(result);
      } else {
        // For fix and complete, update the code directly
        onCodeUpdate(result);
      }
    } catch (err) {
      setError('Failed to get AI response. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">
          <FaMagic className="me-2" />
          AI Assistant
        </h5>
        <span className="badge bg-info">Beta</span>
      </div>
      <div className="card-body">
        <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-3">
          <button
            className="btn btn-outline-primary"
            onClick={() => handleAISuggestion('suggest')}
            disabled={isLoading}
          >
            <FaMagic className="me-2" />
            {isLoading ? 'Analyzing...' : 'Get Suggestions'}
          </button>
          <button
            className="btn btn-outline-warning"
            onClick={() => handleAISuggestion('fix')}
            disabled={isLoading}
          >
            <FaWrench className="me-2" />
            Fix Code
          </button>
          <button
            className="btn btn-outline-success"
            onClick={() => handleAISuggestion('complete')}
            disabled={isLoading}
          >
            <FaExpand className="me-2" />
            Complete Code
          </button>
        </div>
        
        {error && (
          <div className="alert alert-danger mt-3">{error}</div>
        )}
        
        {suggestions && (
          <div className="ai-suggestions">
            <h5>Suggestions:</h5>
            <div dangerouslySetInnerHTML={{ __html: suggestions.replace(/\n/g, '<br>') }} />
          </div>
        )}
        
        <div className="mt-3">
          <small className="text-muted">
            <strong>Note:</strong> AI suggestions are for educational purposes. Always review code before using in production.
          </small>
        </div>
      </div>
    </div>
  );
}