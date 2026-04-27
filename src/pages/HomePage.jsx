import '../css/HomePage.css';
import { useState, useRef } from 'react';
import productsData from '../data/products.json';

function HomePage() {

  const [products] = useState(productsData);
  const [sortBy, setSortBy] = useState("name-asc");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [ratingFilters, setRatingFilters] = useState({
    "5": false,
    "4": false,
    "3": false
  });

  const minPrice = 0;
  const maxPrice = 3000;
  const step = 50;
  const [priceRange, setPriceRange] = useState({ min: 0, max: 3000 });

  const sliderRef = useRef(null);

  const getPercent = (value) => {
    return ((value - minPrice) / (maxPrice - minPrice)) * 100;
  };

  const getValueFromPosition = (clientX) => {
    const track = sliderRef.current;
    if (!track) return 0;
    
    const rect = track.getBoundingClientRect();
    let percent = (clientX - rect.left) / rect.width;
    percent = Math.max(0, Math.min(1, percent));
    
    let value = Math.round((percent * (maxPrice - minPrice) + minPrice) / step) * step;
    value = Math.max(minPrice, Math.min(maxPrice, value));
    
    return value;
  };

  const handleTrackClick = (e) => {
    const value = getValueFromPosition(e.clientX);
    
    const distToMin = Math.abs(value - priceRange.min);
    const distToMax = Math.abs(value - priceRange.max);
    
    if (distToMin <= distToMax) {
      const newMin = Math.min(value, priceRange.max - step);
      setPriceRange({ ...priceRange, min: newMin });
    } else {
      const newMax = Math.max(value, priceRange.min + step);
      setPriceRange({ ...priceRange, max: newMax });
    }
  };

  const toggleRatingFilter = (rating) => {
    setRatingFilters({
      ...ratingFilters,
      [rating]: !ratingFilters[rating]
    });
  };

  const clearAllFilters = () => {
    setRatingFilters({ "5": false, "4": false, "3": false });
    setPriceRange({ min: 0, max: 3000 });
  };

  const getFilteredProducts = () => {
    const activeFilters = Object.keys(ratingFilters).filter(
      (key) => ratingFilters[key]
    );

    let filtered = [...products];

    if (activeFilters.length > 0) {
      filtered = filtered.filter((product) => {
        return activeFilters.some((minRating) => {
          return product.rating >= Number(minRating);
        });
      });
    }

    filtered = filtered.filter((product) => {
      return product.price >= priceRange.min && product.price <= priceRange.max;
    });

    if (sortBy === "name-asc") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "name-desc") {
      filtered.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  };

  const filteredProducts = getFilteredProducts();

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
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      );
    }

    return stars;
  };

  const FiltersContent = () => (
    <>
      <h2 className="home-page__sidebar-title">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="21" x2="14" y1="4" y2="4"/>
          <line x1="10" x2="3" y1="4" y2="4"/>
          <line x1="21" x2="12" y1="12" y2="12"/>
          <line x1="8" x2="3" y1="12" y2="12"/>
          <line x1="21" x2="16" y1="20" y2="20"/>
          <line x1="12" x2="3" y1="20" y2="20"/>
          <line x1="14" x2="14" y1="2" y2="6"/>
          <line x1="8" x2="8" y1="10" y2="14"/>
          <line x1="16" x2="16" y1="18" y2="22"/>
        </svg>
        Filters
      </h2>
      
      <div className="home-page__filter-group">
        <h3 className="home-page__filter-name">Rating</h3>
        <div className="home-page__filter-options">
          {["5", "4", "3"].map((rating) => (
            <div 
              key={rating}
              className="home-page__checkbox-row"
              onClick={() => toggleRatingFilter(rating)}
            >
              <div className={`home-page__check-box ${ratingFilters[rating] ? 'home-page__check-box--active' : ''}`}>
                {ratingFilters[rating] && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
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
            <button className="home-page__filter-btn" onClick={() => setMobileFiltersOpen(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="21" x2="14" y1="4" y2="4"/>
                <line x1="10" x2="3" y1="4" y2="4"/>
                <line x1="21" x2="12" y1="12" y2="12"/>
                <line x1="8" x2="3" y1="12" y2="12"/>
                <line x1="21" x2="16" y1="20" y2="20"/>
                <line x1="12" x2="3" y1="20" y2="20"/>
                <line x1="14" x2="14" y1="2" y2="6"/>
                <line x1="8" x2="8" y1="10" y2="14"/>
                <line x1="16" x2="16" y1="18" y2="22"/>
              </svg>
              Filters
            </button>
            <span className="home-page__count">{filteredProducts.length} products</span>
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
                  <button className="home-page__mobile-close" onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                  <FiltersContent />
                </div>
              </div>
            )}

            <div className="home-page__products">
              {filteredProducts.map((product) => (
                <a key={product.id} href={`/product/${product.id}`} className="product-card">
                  <div className="product-card__img">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div className="product-card__body">
                    <h3 className="product-card__title">{product.title}</h3>
                    <div className="home-page__rating">
                      {renderStars(product.rating)}
                      <span className="home-page__rating-value">({product.rating})</span>
                    </div>
                    <div className="product-card__footer">
                      <span className="product-card__price">${product.price}</span>
                      <span className="product-card__category">{product.category}</span>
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