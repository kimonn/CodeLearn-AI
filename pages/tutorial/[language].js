// pages/tutorial/[language].js
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { getTutorialData } from '../../lib/tutorialData';
import ConceptNavigation from '../../components/ConceptNavigation';
import ExplanationSection from '../../components/ExplanationSection';
import CodeEditor from '../../components/CodeEditor';
import AIAssistant from '../../components/AIAssistant';
import LanguageReference from '../../components/LanguageReference';

export default function TutorialPage() {
  const router = useRouter();
  const { language, concept: conceptParam } = router.query;
  
  const [currentConcept, setCurrentConcept] = useState(null);
  const [userCode, setUserCode] = useState('');
  const [tutorialData, setTutorialData] = useState(null);

  useEffect(() => {
    if (language) {
      const data = getTutorialData(language);
      setTutorialData(data);
      
      // Set current concept
      let conceptId = conceptParam;
      if (!conceptId) {
        // If no concept param, use the first available concept
        if (data.learningPaths && data.learningPaths.length > 0) {
          conceptId = data.learningPaths[0].topics[0].id;
        } else if (data.concepts.length > 0) {
          conceptId = data.concepts[0].id;
        }
      }
      
      // Handle the special "reference" concept
      if (conceptId === 'reference') {
        setCurrentConcept({ id: 'reference', title: 'Common Statements & Functions' });
        setUserCode('// Language reference content');
      } else {
        // Find the concept in either learning path topics or regular concepts
        let concept = null;
        
        // First, try to find the concept in the regular concepts array
        const exactConcept = data.concepts.find(c => c.id === conceptId);
        if (exactConcept) {
          concept = exactConcept;
        } else if (data.learningPaths && data.learningPaths.length > 0) {
          // Look for the topic in learning paths
          for (const path of data.learningPaths) {
            const topic = path.topics.find(t => t.id === conceptId);
            if (topic) {
              // Check if there's a concept with the same ID
              const matchingConcept = data.concepts.find(c => c.id === topic.id);
              if (matchingConcept && matchingConcept.example) {
                concept = matchingConcept;
              } else {
                // Create a concept object from the topic with placeholder example
                concept = {
                  id: topic.id,
                  title: topic.title,
                  example: matchingConcept?.example || `// Example code for ${topic.title}\n// TODO: Add specific example code for this topic.`
                };
              }
              break;
            }
          }
        }
        
        // Fallback to first concept if nothing found
        if (!concept && data.concepts.length > 0) {
          concept = data.concepts[0];
        }
        
        // If still no concept, create a minimal one
        if (!concept) {
          concept = {
            id: conceptId || 'unknown',
            title: conceptId ? conceptId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Unknown Concept',
            example: '// No example code available'
          };
        }
        
        setCurrentConcept(concept);
        setUserCode(concept.example || '// No example code available');
      }
    }
  }, [language, conceptParam]);

  const handleCodeChange = (newValue) => {
    setUserCode(newValue);
  };

  const handleRunCode = async (codeToRun) => {
    try {
      // Call our secure backend API for code execution
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: codeToRun || userCode,
          language: language
        }),
      });
      
      const result = await response.json();
      return result;
    } catch (error) {
      return {
        success: false,
        error: 'Network error',
        message: error.message
      };
    }
  };

  const handleReset = () => {
    if (currentConcept && currentConcept.id !== 'reference') {
      setUserCode(currentConcept.example);
    }
  };

  if (!tutorialData || !currentConcept) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border text-brunei" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Render the language reference when the "reference" concept is selected
  if (currentConcept.id === 'reference') {
    return (
      <div className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <Link href="/" className="btn btn-outline-primary mb-2">
              <i className="fas fa-arrow-left me-2"></i>
              Back to Languages
            </Link>
            <h2>
              <i className={`me-2 ${tutorialData.icon}`}></i>
              {tutorialData.name} Tutorial
              <span className={`language-badge ms-2 ${tutorialData.color}`}>
                {tutorialData.name}
              </span>
            </h2>
          </div>
          <div className="d-none d-md-block">
            <div className="d-flex align-items-center">
              <img 
                src="/images/ubd-logo-transparent.png" 
                alt="UBD Logo" 
                style={{ height: '30px', width: 'auto', marginRight: '10px' }}
              />
              <small className="text-dark">School of Digital Science, UBD</small>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-3">
            <ConceptNavigation 
              concepts={tutorialData.concepts} 
              currentConcept={currentConcept.id} 
              learningPaths={tutorialData.learningPaths}
            />
          </div>
          
          <div className="col-lg-9">
            <LanguageReference language={language} />
            
            <div className="alert alert-warning mt-4">
              <h5 className="alert-heading">
                <i className="fas fa-info-circle me-2"></i>
                Reference Information
              </h5>
              <p>
                This page provides reference information about common statements and functions in {tutorialData.name}. 
                You cannot run code examples directly on this page, but you can use the code editor in other topics 
                to experiment with these concepts.
              </p>
            </div>
          </div>
        </div>
        
        <div className="row mt-4">
          <div className="col-12">
            <div className="alert alert-success-brunei" role="alert">
              <p className="mb-0 text-center">
                <img 
                  src="/images/ubd-logo-transparent.png" 
                  alt="UBD Logo" 
                  style={{ height: '20px', width: 'auto', marginRight: '6px' }}
                />
                <strong className="text-dark">School of Digital Science, Universiti Brunei Darussalam</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <Link href="/" className="btn btn-outline-primary mb-2">
            <i className="fas fa-arrow-left me-2"></i>
            Back to Languages
          </Link>
          <h2>
            <i className={`me-2 ${tutorialData.icon}`}></i>
            {tutorialData.name} Tutorial
            <span className={`language-badge ms-2 ${tutorialData.color}`}>
              {tutorialData.name}
            </span>
          </h2>
        </div>
        <div className="d-none d-md-block">
          <div className="d-flex align-items-center">
            <img 
              src="/images/ubd-logo-transparent.png" 
              alt="UBD Logo" 
              style={{ height: '30px', width: 'auto', marginRight: '10px' }}
            />
            <small className="text-dark">School of Digital Science, UBD</small>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-3">
          <ConceptNavigation 
            concepts={tutorialData.concepts} 
            currentConcept={currentConcept.id} 
            learningPaths={tutorialData.learningPaths}
          />
        </div>
        
        <div className="col-lg-9">
          <ExplanationSection concept={currentConcept} />
          
          <AIAssistant 
            code={userCode} 
            language={language} 
            onCodeUpdate={setUserCode} 
          />
          
          <CodeEditor
            exampleCode={currentConcept.example}
            userCode={userCode}
            onCodeChange={handleCodeChange}
            onRunCode={handleRunCode}
            onReset={handleReset}
            language={language}
          />
        </div>
      </div>
      
      <div className="row mt-4">
        <div className="col-12">
          <div className="alert alert-success-brunei" role="alert">
            <p className="mb-0 text-center">
              <img 
                src="/images/ubd-logo-transparent.png" 
                alt="UBD Logo" 
                style={{ height: '20px', width: 'auto', marginRight: '6px' }}
              />
              <strong className="text-dark">School of Digital Science, Universiti Brunei Darussalam</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}