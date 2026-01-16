// src/components/client/SearchLawyers.jsx
// Search and filter interface for finding lawyers
// Includes filters by specialization, location, rating, and fee

import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter } from 'react-icons/fa';
import { lawyerService } from '../../services/lawyerService';
import { LEGAL_SPECIALIZATIONS } from '../../utils/constants';
import { useDebounce } from '../../hooks/useDebounce';
import LawyerCard from '../lawyer/LawyerCard';
import Loader from '../common/Loader';

const SearchLawyers = () => {
  const [lawyers, setLawyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    specialization: '',
    location: '',
    minRating: '',
    maxFee: '',
    sortBy: 'rating'
  });

  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    searchLawyers();
  }, [debouncedSearch, filters]);

  const searchLawyers = async () => {
    try {
      setLoading(true);
      const params = {
        search: debouncedSearch,
        ...filters
      };
      
      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (!params[key]) delete params[key];
      });

      const response = await lawyerService.searchLawyers(params);
      setLawyers(response.data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      specialization: '',
      location: '',
      minRating: '',
      maxFee: '',
      sortBy: 'rating'
    });
    setSearchTerm('');
  };

  return (
    <div className="search-lawyers">
      {/* Search Bar */}
      <div className="search-section">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, specialization, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <button 
          className="btn btn-secondary"
          onClick={() => setShowFilters(!showFilters)}
        >
          <FaFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="filters-panel">
          <div className="filters-grid">
            <div className="filter-group">
              <label>Specialization</label>
              <select
                name="specialization"
                value={filters.specialization}
                onChange={handleFilterChange}
              >
                <option value="">All Specializations</option>
                {LEGAL_SPECIALIZATIONS.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                placeholder="Enter city..."
              />
            </div>

            <div className="filter-group">
              <label>Minimum Rating</label>
              <select
                name="minRating"
                value={filters.minRating}
                onChange={handleFilterChange}
              >
                <option value="">Any Rating</option>
                <option value="3">3+ Stars</option>
                <option value="4">4+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Max Fee (LKR)</label>
              <input
                type="number"
                name="maxFee"
                value={filters.maxFee}
                onChange={handleFilterChange}
                placeholder="Enter max fee..."
                min="0"
              />
            </div>

            <div className="filter-group">
              <label>Sort By</label>
              <select
                name="sortBy"
                value={filters.sortBy}
                onChange={handleFilterChange}
              >
                <option value="rating">Highest Rating</option>
                <option value="fee-low">Lowest Fee</option>
                <option value="fee-high">Highest Fee</option>
                <option value="experience">Most Experienced</option>
              </select>
            </div>
          </div>

          <div className="filter-actions">
            <button 
              className="btn btn-secondary"
              onClick={handleClearFilters}
            >
              Clear Filters
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="search-results">
        <div className="results-header">
          <h2>
            {loading ? 'Searching...' : `${lawyers.length} Lawyer${lawyers.length !== 1 ? 's' : ''} Found`}
          </h2>
        </div>

        {loading ? (
          <Loader text="Searching for lawyers..." />
        ) : lawyers.length > 0 ? (
          <div className="lawyers-grid">
            {lawyers.map(lawyer => (
              <LawyerCard key={lawyer.id} lawyer={lawyer} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <FaSearch className="empty-icon" />
            <h3>No Lawyers Found</h3>
            <p>Try adjusting your search criteria or filters</p>
            <button 
              className="btn btn-primary"
              onClick={handleClearFilters}
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchLawyers;