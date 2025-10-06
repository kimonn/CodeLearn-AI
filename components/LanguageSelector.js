// components/LanguageSelector.js
import React, { useState } from 'react';
import Link from 'next/link';
import { getAllLanguages } from '../lib/tutorialData';
import { FaSearch } from 'react-icons/fa';

export default function LanguageSelector() {
  const languages = getAllLanguages();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLanguages = languages.filter(lang =>
    lang.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="card mb-4">
      <div className="card-header">
        <h2 className="mb-0">Select Programming Language</h2>
      </div>
      <div className="card-body">
        <div className="input-group mb-3">
          <span className="input-group-text">
            <FaSearch />
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Search languages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="row g-3">
          {filteredLanguages.map((lang) => (
            <div key={lang.id} className="col-md-6 col-lg-4">
              <Link href={`/tutorial/${lang.id}`} className="text-decoration-none">
                <div className="card h-100 shadow-sm hover-card">
                  <div className="card-body d-flex flex-column align-items-center justify-content-center p-4">
                    <i className={`${lang.icon} fa-3x mb-3 text-primary`}></i>
                    <h5 className="card-title mb-0">{lang.name}</h5>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}