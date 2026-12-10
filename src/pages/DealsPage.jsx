import '../css/DealsPage.css';
import { useState, useEffect } from 'react';
import { apiRequest } from '../api/client';

function DealsPage() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/products?limit=4')
      .then((data) => {
        setDeals(data.items || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.25 && rating % 1 <= 0.75;
    const roundUp = rating % 1 > 0.75;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0) - (roundUp ? 1 : 0);
    const finalFullStars = roundUp ? fullStars + 1 : fullStars;

    for (let i = 0; i < finalFullStars; i++) {
      stars.push(
        <svg key={`full-${i}`} width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      );
    }

    if (hasHalf) {
      stars.push(
        <svg key="half" width="16" height="16" viewBox="0 0 24 24">
          <defs>
            <clipPath id={`half-clip-deals-${rating}`}>
              <rect x="0" y="0" width="12" height="24" />
            </clipPath>
          </defs>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1" clipPath={`url(#half-clip-deals-${rating})`} />
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="none" stroke="#e5e7eb" strokeWidth="1" />
        </svg>
      );
    }

    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e5e7eb" strokeWidth="1">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      );
    }

    return stars;
  };

  return (
    <div className="page-bg">
      <div className="page-wrapper">
        
        <div className="deals-page__header">
          <div className="deals-page__header-title">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/>
              <circle cx="7.5" cy="7.5" r=".5" fill="#2563eb"/>
            </svg>
            <h1 className="deals-page__title">Special Deals</h1>
          </div>
          <p className="deals-page__subtitle">
            Limited time offers on our best products - Don't miss out!
          </p>
        </div>

        <div className="deals-page__banner">
          <div className="deals-page__banner-content">
            <h2 className="deals-page__banner-title">Flash Sale Event</h2>
            <p className="deals-page__banner-text">Save up to 30% on selected items</p>
          </div>
          <div className="deals-page__banner-timer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <span>Ends in 2 days</span>
          </div>
        </div>

        {loading ? (
          <p>Loading deals...</p>
        ) : (
          <div className="deals-page__grid">
            {deals.map((product) => (
              <div key={product.id} className="deals-page__card-wrapper">
                <span className="deals-page__discount-badge">Save 20%</span>
                <a href={`/product/${product.id}`} className="product-card">
                  <div className="product-card__img">
                    <img src={product.images?.[0]} alt={product.title} />
                  </div>
                  <div className="product-card__body">
                    <h3 className="product-card__title">{product.title}</h3>
                    <div className="deals-page__rating">
                      {renderStars(product.rating)}
                      <span className="deals-page__rating-value">({product.rating})</span>
                    </div>
                    <div className="product-card__footer">
                      <span className="product-card__price">${product.price}</span>
                      <span className="product-card__category">In stock: {product.stock_quantity}</span>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        )}

        <div className="deals-page__cta">
          <p className="deals-page__cta-text">Want to see more products?</p>
          <a href="/" className="btn btn--primary deals-page__cta-btn">Browse All Products</a>
        </div>

      </div>
    </div>
  );
}

export default DealsPage;
