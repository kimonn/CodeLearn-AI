// components/CodeEditor.js
import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { FaPlay, FaRedo } from 'react-icons/fa';

// Dynamically import Monaco Editor to avoid SSR issues
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { 
  ssr: false,
  loading: () => <div className="editor-placeholder">Loading editor...</div>
});

export default function CodeEditor({ 
  exampleCode, 
  userCode, 
  onCodeChange, 
  onRunCode, 
  onReset, 
  language 
}) {
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [editorLoaded, setEditorLoaded] = useState(false);

  // Map language to Monaco editor language
  const getMonacoLanguage = (lang) => {
    switch (lang) {
      case 'javascript':
        return 'javascript';
      case 'python':
        return 'python';
      case 'java':
        return 'java';
      case 'nextjs':
      case 'react':
      case 'react-native':
        return 'javascript';
      case 'php':
        return 'php';
      default:
        return 'plaintext';
    }
  };

  const monacoLanguage = getMonacoLanguage(language);

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput('');
    try {
      // Use the passed in onRunCode function if available
      if (onRunCode) {
        const result = await onRunCode(userCode);
        if (result.success) {
          setOutput(result.output);
        } else {
          setOutput(`Error: ${result.error}\n${result.message || ''}`);
        }
      } else {
        // Fallback to simple execution
        setOutput('Code executed successfully!');
      }
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  // Handle editor loading
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setEditorLoaded(true);
    }
  }, []);

  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Try It Yourself</h5>
        <div>
          <button
            className="btn btn-success btn-sm me-2"
            onClick={handleRunCode}
            disabled={isRunning}
          >
            <FaPlay className="me-1" />
            {isRunning ? 'Running...' : 'Run Code'}
          </button>
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={onReset}
          >
            <FaRedo className="me-1" />
            Reset
          </button>
        </div>
      </div>
      <div className="card-body">
        <div className="row g-3">
          <div className="col-md-6">
            <h6>Example:</h6>
            <div className="editor-container">
              {editorLoaded ? (
                <MonacoEditor
                  height="100%"
                  language={monacoLanguage}
                  value={exampleCode || '// No example code available'}
                  options={{
                    readOnly: true,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    fontSize: 14,
                    wordWrap: 'on',
                    automaticLayout: true
                  }}
                />
              ) : (
                <div className="editor-placeholder">Loading editor...</div>
              )}
            </div>
          </div>
          <div className="col-md-6">
            <h6>Your Code:</h6>
            <div className="editor-container">
              {editorLoaded ? (
                <MonacoEditor
                  height="100%"
                  language={monacoLanguage}
                  value={userCode || '// Start coding here...'}
                  onChange={onCodeChange}
                  options={{
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    fontSize: 14,
                    wordWrap: 'on',
                    automaticLayout: true,
                    tabSize: 2
                  }}
                />
              ) : (
                <div className="editor-placeholder">Loading editor...</div>
              )}
            </div>
          </div>
        </div>
        
        <div className="mt-3">
          <h6>Output:</h6>
          <div className="output-container">
            {output || <span className="text-muted">Run your code to see output here...</span>}
          </div>
        </div>
      </div>
    </div>
  );
}