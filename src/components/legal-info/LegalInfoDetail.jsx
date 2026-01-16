// ============================================
// FIXED LegalInfoDetail.jsx
// ============================================
// src/components/legal-info/LegalInfoDetail.jsx

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaClock, FaBookOpen, FaShare } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { legalInfoService } from '../../services/legalInfoService';
import { formatters } from '../../utils/formatters';
import LegalInfoCard from './LegalInfoCard';
import Loader from '../common/Loader';

const LegalInfoDetail = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticle();
    fetchRelatedArticles();
  }, [id]);

  const fetchArticle = async () => {
    try {
      setLoading(true);
      const response = await legalInfoService.getArticleById(id);
      setArticle(response.data);
    } catch (error) {
      toast.error('Failed to load article');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedArticles = async () => {
    try {
      const response = await legalInfoService.getRelatedArticles(id);
      setRelatedArticles(response.data.slice(0, 3));
    } catch (error) {
      console.error('Failed to load related articles:', error);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.summary,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  if (loading) {
    return <Loader text="Loading article..." />;
  }

  if (!article) {
    return (
      <div className="empty-state">
        <h2>Article Not Found</h2>
        <Link to="/legal-info" className="btn btn-primary">
          Back to Articles
        </Link>
      </div>
    );
  }

  return (
    <div className="legal-info-detail">
      <div className="article-container">
        <Link to="/legal-info" className="back-link">
          <FaArrowLeft /> Back to Articles
        </Link>

        <article className="article-content">
          <div className="article-header">
            <span className="article-category">{article.category}</span>
            <h1 className="article-title">{article.title}</h1>
            
            <div className="article-meta">
              <span className="meta-item">
                <FaClock /> {article.readTime || 5} min read
              </span>
              <span className="meta-item">
                <FaBookOpen /> {article.views || 0} views
              </span>
              <span className="meta-item">
                {formatters.formatDate(article.createdAt)}
              </span>
            </div>

            <button className="share-btn" onClick={handleShare}>
              <FaShare /> Share
            </button>
          </div>

          <div className="article-summary">
            <strong>Summary:</strong> {article.summary}
          </div>

          <div 
            className="article-body"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {article.tags && article.tags.length > 0 && (
            <div className="article-tags">
              <strong>Tags:</strong>
              {article.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          )}
        </article>

        {relatedArticles.length > 0 && (
          <div className="related-articles">
            <h2>Related Articles</h2>
            <div className="related-articles-grid">
              {relatedArticles.map(relatedArticle => (
                <LegalInfoCard key={relatedArticle.id} article={relatedArticle} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Add both named and default export
export { LegalInfoDetail };
export default LegalInfoDetail;