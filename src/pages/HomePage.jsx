import '../css/HomePage.css';
import { useState, useEffect, useRef } from 'react';
import { apiRequest, getUser } from '../api/client';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('name-asc');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const user = getUser();

  const [ratingFilters, setRatingFilters] = useState({
    '5': false,
    '4': false,
    '3': false,
  });

  const minPrice = 0;
  const maxPrice = 3000;
  const step = 50;
  const [priceRange, setPriceRange] = useState({ min: 0, max: 3000 });
  const sliderRef = useRef(null);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', '1');
      params.set('limit', '50');
      params.set('min_price', String(priceRange.min));
      params.set('max_price', String(priceRange.max));

      const activeRatings = Object.keys(ratingFilters).filter((k) => ratingFilters[k]).map(Number);
      if (activeRatings.length > 0) {
        params.set('min_rating', String(Math.min(...activeRatings)));
      }

      if (sortBy === 'name-asc') {
        params.set('sort_by', 'title');
        params.set('order', 'asc');
      } else if (sortBy === 'name-desc') {
        params.set('sort_by', 'title');
        params.set('order', 'desc');
      } else if (sortBy === 'price-asc') {
        params.set('sort_by', 'price');
        params.set('order', 'asc');
      } else if (sortBy === 'price-desc') {
        params.set('sort_by', 'price');
        params.set('order', 'desc');
      }

      const data = await apiRequest(`/products?${params.toString()}`);
      setProducts(data.items || []);
      setTotalItems(data.meta?.total_items || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [sortBy, ratingFilters, priceRange]);

  const handleDeleteProduct = async (e, productId) => {
    e.preventDefault();
    if (!window.confirm('Удалить товар из базы данных?')) return;
    try {
      await apiRequest(`/products/${productId}`, { method: 'DELETE' });
      loadProducts();
    } catch (err) {
      alert(err.message);
    }
  };

  const getPercent = (value) => ((value - minPrice) / (maxPrice - minPrice)) * 100;

  const getValueFromPosition = (clientX) => {
    const track = sliderRef.current;
    if (!track) return 0;
    const rect = track.getBoundingClientRect();
    let percent = (clientX - rect.left) / rect.width;
    percent = Math.max(0, Math.min(1, percent));
    let value = Math.round((percent * (maxPrice - minPrice) + minPrice) / step) * step;
    return Math.max(minPrice, Math.min(maxPrice, value));
  };

  const handleTrackClick = (e) => {
    const value = getValueFromPosition(e.clientX);
    const distToMin = Math.abs(value - priceRange.min);
    const distToMax = Math.abs(value - priceRange.max);
    if (distToMin <= distToMax) {
      setPriceRange({ ...priceRange, min: Math.min(value, priceRange.max - step) });
    } else {
      setPriceRange({ ...priceRange, max: Math.max(value, priceRange.min + step) });
    }
  };

  const toggleRatingFilter = (rating) => {
    setRatingFilters({ ...ratingFilters, [rating]: !ratingFilters[rating] });
  };

  const clearAllFilters = () => {
    setRatingFilters({ '5': false, '4': false, '3': false });
    setPriceRange({ min: 0, max: 3000 });
  };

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
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    }
    if (hasHalf) {
      stars.push(
        <svg key="half" width="16" height="16" viewBox="0 0 24 24">
          <defs>
            <clipPath id={`half-clip-${rating}`}>
              <rect x="0" y="0" width="12" height="24" />
            </clipPath>
          </defs>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1" clipPath={`url(#half-clip-${rating})`} />
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="none" stroke="#e5e7eb" strokeWidth="1" />
        </svg>
      );
    }
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e5e7eb" strokeWidth="1">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    }
    return stars;
  };

  const FiltersContent = () => (
    <>
      <h2 className="home-page__sidebar-title">Filters</h2>
      <div className="home-page__filter-group">
        <h3 className="home-page__filter-name">Rating</h3>
        <div className="home-page__filter-options">
          {['5', '4', '3'].map((rating) => (
            <div key={rating} className="home-page__checkbox-row" onClick={() => toggleRatingFilter(rating)}>
              <div className={`home-page__check-box ${ratingFilters[rating] ? 'home-page__check-box--active' : ''}`}>
                {ratingFilters[rating] && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
              <span>{rating}+ Stars</span>
            </div>
          ))}
        </div>
      </div>

      <div className="home-page__filter-group">
        <h3 className="home-page__filter-name">Price Range</h3>
        <div className="home-page__price-range">
          <div className="home-page__slider-track" ref={sliderRef} onMouseDown={handleTrackClick}>
            <div className="home-page__slider-fill" style={{ left: `${getPercent(priceRange.min)}%`, right: `${100 - getPercent(priceRange.max)}%` }}></div>
            <div className="home-page__slider-thumb" style={{ left: `${getPercent(priceRange.min)}%` }}></div>
            <div className="home-page__slider-thumb" style={{ left: `${getPercent(priceRange.max)}%` }}></div>
          </div>
          <div className="home-page__price-values">
            <span>${priceRange.min}</span>
            <span>${priceRange.max}</span>
          </div>
        </div>
      </div>

      <button className="home-page__clear-btn" onClick={clearAllFilters}>Clear All Filters</button>
    </>
  );

  return (
    <div className="page-bg">
      <div className="page-wrapper">
        <div className="home-page__header">
          <h1 className="page-title">Premium Electronics</h1>
          <p className="page-subtitle">Discover our curated collection of high-quality tech products</p>
        </div>

        <div className="home-page__toolbar">
          <div className="home-page__toolbar-left">
            <button className="home-page__filter-btn" onClick={() => setMobileFiltersOpen(true)}>Filters</button>
            <span className="home-page__count">{loading ? 'Loading...' : `${totalItems} products`}</span>
          </div>
          <div className="home-page__toolbar-right">
            <span className="home-page__sort-label">Sort by:</span>
            <select className="home-page__sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
            </select>
          </div>
        </div>

        <div className="home-page__content-wrapper">
          <div className="home-page__content">
            <aside className="home-page__sidebar">
              <div className="home-page__sidebar-inner">
                <FiltersContent />
              </div>
            </aside>

            {mobileFiltersOpen && (
              <div className="home-page__mobile-overlay" onClick={() => setMobileFiltersOpen(false)}>
                <div className="home-page__mobile-panel" onClick={(e) => e.stopPropagation()}>
                  <button className="home-page__mobile-close" onClick={() => setMobileFiltersOpen(false)}>✕</button>
                  <FiltersContent />
                </div>
              </div>
            )}

            <div className="home-page__products">
              {products.map((product) => (
                <a key={product.id} href={`/product/${product.id}`} className="product-card">
                  <div className="product-card__img">
                    <img src={product.images?.[0]} alt={product.title} />
                  </div>
                  <div className="product-card__body">
                    <h3 className="product-card__title">{product.title}</h3>
                    <div className="home-page__rating">
                      {renderStars(product.rating)}
                      <span className="home-page__rating-value">({product.rating})</span>
                    </div>
                    <div className="product-card__footer">
                      <span className="product-card__price">${product.price}</span>
                      {user?.role === 'admin' ? (
                        <button
                          onClick={(e) => handleDeleteProduct(e, product.id)}
                          style={{
                            background: '#ef4444',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '4px 10px',
                            cursor: 'pointer',
                            fontSize: '12px',
                          }}
                        >
                          Delete
                        </button>
                      ) : (
                        <span className="product-card__category">In stock: {product.stock_quantity}</span>
                      )}
                    </div>
                  </div>
                </a>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
