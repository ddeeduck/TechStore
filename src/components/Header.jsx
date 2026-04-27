import '../css/Header.css';
import { useState, useEffect, useRef } from 'react';
import products from '../data/products.json';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const searchInputRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const updateCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const count = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(count);
    };
    
    updateCount();
    window.addEventListener('cart-updated', updateCount);
    return () => window.removeEventListener('cart-updated', updateCount);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setSearchResults([]);
      return;
    }
    const filtered = products.filter(p => 
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
    setSearchResults(filtered);
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__inner">

          <a className="header__logo" href="/">
            <div className="header__logo-icon">
              <span className="header__logo-letter">T</span>
            </div>
            <span className="header__logo-text">TechStore</span>
          </a>

          <nav className="header__nav">
            <a className="header__nav-link" href="/products">Products</a>
            <a className="header__nav-link" href="/categories">Categories</a>
            <a className="header__nav-link" href="/deals">Deals</a>
            <a className="header__nav-link" href="/about">About</a>
          </nav>

          <div className="header__actions">
            <button 
              className="header__icon-btn" 
              aria-label="Search"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            <a className="header__icon-btn header__cart-btn" href="/cart" aria-label="Shopping cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              {cartCount > 0 && (
                <span className="header__cart-badge">{cartCount}</span>
              )}
            </a>

            <button
              className="header__icon-btn header__burger"
              aria-label="Menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
          </div>

        </div>

        {searchOpen && (
          <div className="header__search" ref={searchRef}>
            <div className="header__search-inner">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input 
                ref={searchInputRef}
                type="text"
                className="header__search-input"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />
              <button 
                className="header__search-close"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            {searchResults.length > 0 && (
              <div className="header__search-results">
                {searchResults.map(product => (
                  <a 
                    key={product.id} 
                    href={`/product/${product.id}`} 
                    className="header__search-result-item"
                    onClick={() => setSearchOpen(false)}
                  >
                    <img src={product.image} alt={product.title} />
                    <div>
                      <p className="header__search-result-title">{product.title}</p>
                      <p className="header__search-result-category">{product.category} — ${product.price}</p>
                    </div>
                  </a>
                ))}
              </div>
            )}
            {searchQuery && searchResults.length === 0 && (
              <div className="header__search-results">
                <p className="header__search-no-results">No products found</p>
              </div>
            )}
          </div>
        )}

        {menuOpen && (
          <nav className="header__mobile-nav">
            <a className="header__mobile-link" href="/products" onClick={() => setMenuOpen(false)}>Products</a>
            <a className="header__mobile-link" href="/categories" onClick={() => setMenuOpen(false)}>Categories</a>
            <a className="header__mobile-link" href="/deals" onClick={() => setMenuOpen(false)}>Deals</a>
            <a className="header__mobile-link" href="/about" onClick={() => setMenuOpen(false)}>About</a>
          </nav>
        )}

      </div>
    </header>
  );
}

export default Header;