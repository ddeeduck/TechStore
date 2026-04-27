import '../css/Footer.css';

function Footer() {
    return (
      <footer className="footer">
        <div className="footer__wrapper">
          
          <div className="footer__grid">
            
            <div className="footer__column">
              <div className="footer__brand">
                <div className="footer__brand-icon">T</div>
                <span className="footer__brand-name">TechStore</span>
              </div>
              <p className="footer__description">
                Your trusted destination for premium electronics and tech accessories. Quality products, competitive prices, exceptional service.
              </p>
              <div className="footer__socials">
                <a href="#" className="footer__social-btn" aria-label="Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                  </svg>
                </a>
                <a href="#" className="footer__social-btn" aria-label="Twitter">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                  </svg>
                </a>
                <a href="#" className="footer__social-btn" aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                </a>
                <a href="#" className="footer__social-btn" aria-label="YouTube">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
                    <path d="m10 15 5-3-5-3z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer__column">
              <h3 className="footer__title">Quick Links</h3>
              <ul className="footer__list">
                <li><a className="footer__link" href="/">Shop All Products</a></li>
                <li><a className="footer__link" href="/deals">Special Deals</a></li>
                <li><a className="footer__link" href="/about">About Us</a></li>
                <li><a className="footer__link" href="/contact">Contact Support</a></li>
              </ul>
            </div>

            <div className="footer__column">
              <h3 className="footer__title">Customer Service</h3>
              <ul className="footer__list">
                <li><a href="#" className="footer__link">Shipping Information</a></li>
                <li><a href="#" className="footer__link">Returns & Exchanges</a></li>
                <li><a href="#" className="footer__link">FAQ</a></li>
                <li><a href="#" className="footer__link">Track Order</a></li>
              </ul>
              <div className="footer__support">
                <p className="footer__support-label">Customer Support:</p>
                <p className="footer__support-phone">1-800-TECH-SHOP</p>
                <p className="footer__support-email">support@techstore.com</p>
              </div>
            </div>

            <div className="footer__column">
              <h3 className="footer__title">Newsletter</h3>
              <p className="footer__newsletter-text">
                Subscribe to get special offers, free giveaways, and updates.
              </p>
              <form className="footer__form">
                <input type="email" className="footer__input" placeholder="Enter your email" />
                <button type="submit" className="footer__button">Subscribe</button>
              </form>
            </div>

          </div>

          <div className="footer__bottom">
            <p className="footer__copyright">© 2026 TechStore. All rights reserved.</p>
            <div className="footer__bottom-links">
              <a href="#" className="footer__bottom-link">Privacy Policy</a>
              <a href="#" className="footer__bottom-link">Terms of Service</a>
              <a href="#" className="footer__bottom-link">Cookie Policy</a>
            </div>
          </div>

        </div>
      </footer>
    );
  }
  
  export default Footer;