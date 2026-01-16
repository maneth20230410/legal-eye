// ============================================
// FIXED LegalInfoSearch.jsx
// ============================================
// src/components/legal-info/LegalInfoSearch.jsx

import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { legalInfoService } from '../../services/legalInfoService';
import { useDebounce } from '../../hooks/useDebounce';
import LegalInfoCard from './LegalInfoCard';
import Loader from '../common/Loader';

const LegalInfoSearch = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const debouncedSearch = useDebounce(searchTerm, 500);

  const categories = [
    'Criminal Law',
    'Civil Law',
    'Family Law',
    'Corporate Law',
    'Property Law',
    'Immigration',
    'Employment Law',
    'Consumer Rights'
  ];

  useEffect(() => {
    fetchArticles();
  }, [debouncedSearch, selectedCategory]);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      let response;

      if (debouncedSearch) {
        response = await legalInfoService.searchArticles(debouncedSearch);
      } else if (selectedCategory) {
        response = await legalInfoService.getArticlesByCategory(selectedCategory);
      } else {
        response = await legalInfoService.getAllArticles();
      }

      setArticles(response.data.articles || response.data);
    } catch (error) {
      console.error('Failed to fetch articles:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="legal-info-search">
      <div className="search-section">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search legal topics, terms, or questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="category-filter">
        <button 
          className={selectedCategory === '' ? 'category-btn active' : 'category-btn'}
          onClick={() => setSelectedCategory('')}
        >
          All Topics
        </button>
        {categories.map(category => (
          <button
            key={category}
            className={selectedCategory === category ? 'category-btn active' : 'category-btn'}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="search-results">
        <h2>
          {loading ? 'Searching...' : `${articles.length} Article${articles.length !== 1 ? 's' : ''} Found`}
        </h2>

        {loading ? (
          <Loader text="Loading articles..." />
        ) : articles.length > 0 ? (
          <div className="articles-grid">
            {articles.map(article => (
              <LegalInfoCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <FaSearch className="empty-icon" />
            <h3>No Articles Found</h3>
            <p>Try different keywords or browse all categories</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Add both named and default export
export { LegalInfoSearch };
export default LegalInfoSearch;