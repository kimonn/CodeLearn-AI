// components/ConceptNavigation.js
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function ConceptNavigation({ concepts, currentConcept, learningPaths }) {
  const router = useRouter();
  const { language } = router.query;

  // If we have learning paths, use them for navigation
  if (learningPaths && learningPaths.length > 0) {
    return (
      <div className="card mb-4 concept-nav">
        <div className="card-header">
          <h3 className="mb-0">Learning Path</h3>
        </div>
        <div className="list-group list-group-flush">
          {learningPaths.map((path) => (
            <div key={path.id}>
              <div className="list-group-item list-group-item-action bg-light fw-bold">
                {path.title}: {path.description}
              </div>
              <div className="ps-3">
                {path.topics.map((topic) => {
                  // Find the corresponding concept for this topic or create a placeholder
                  const concept = concepts.find(c => c.id === topic.id) || 
                                 { id: topic.id, title: topic.title };
                  return (
                    <Link
                      key={concept.id}
                      href={`/tutorial/${language}?concept=${concept.id}`}
                      className={`list-group-item list-group-item-action ${
                        currentConcept === concept.id ? 'active' : ''
                      }`}
                    >
                      {concept.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
          <Link
            href={`/tutorial/${language}?concept=reference`}
            className={`list-group-item list-group-item-action ${
              currentConcept === 'reference' ? 'active' : ''
            }`}
          >
            <i className="fas fa-book me-2"></i>
            Common Statements & Functions
          </Link>
        </div>
      </div>
    );
  }

  // Fallback to the original concepts-based navigation
  return (
    <div className="card mb-4 concept-nav">
      <div className="card-header">
        <h3 className="mb-0">Topics</h3>
      </div>
      <div className="list-group list-group-flush">
        {concepts.map((concept) => (
          <Link
            key={concept.id}
            href={`/tutorial/${language}?concept=${concept.id}`}
            className={`list-group-item list-group-item-action ${
              currentConcept === concept.id ? 'active' : ''
            }`}
          >
            {concept.title}
          </Link>
        ))}
        <Link
          href={`/tutorial/${language}?concept=reference`}
          className={`list-group-item list-group-item-action ${
            currentConcept === 'reference' ? 'active' : ''
          }`}
        >
          <i className="fas fa-book me-2"></i>
          Common Statements & Functions
        </Link>
      </div>
    </div>
  );
}