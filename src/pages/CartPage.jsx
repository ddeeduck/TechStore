import '../css/CartPage.css';
import { useState, useEffect } from 'react';

function CartPage() {
  const [cart, setCart] = useState([]);
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
  }, [cart]);

  const updateQuantity = (id, delta) => {
    setCart(prevCart => 
      prevCart
        .map(item => {
          if (item.id === id) {
            const newQuantity = item.quantity + delta;
            if (newQuantity < 1) return null;
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeItem = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const applyPromoCode = () => {
    if (promoCode.trim() === '') return;
    
    if (promoCode.toUpperCase() === 'SAVE10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Invalid promo code');
    }
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const taxableAmount = subtotal - discount;
  const tax = taxableAmount * 0.08;
  const total = taxableAmount + tax;

  if (cart.length === 0) {
    return (
      <div className="page-bg">
        <div className="page-wrapper">
          <div className="cart-page__empty">
            <h1 className="cart-page__empty-title">Your Cart is Empty</h1>
            <p className="cart-page__empty-text">Add some amazing products to get started!</p>
            <a href="/" className="cart-page__empty-btn">Continue Shopping</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-bg">
      <div className="page-wrapper">
        
        <h1 className="cart-page__title">Shopping Cart</h1>

        <div className="cart-page__content">
          
          <div className="cart-page__items">
            {cart.map(item => (
              <div key={item.id} className="cart-page__item">
                
                <div className="cart-page__item-img">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="cart-page__item-body">
                  <div>
                    <div className="cart-page__item-header">
                      <div>
                        <a href={`/product/${item.id}`} className="cart-page__item-title">
                          {item.title}
                        </a>
                        <p className="cart-page__item-category">{item.category}</p>
                      </div>
                      <button 
                        className="cart-page__item-remove"
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove item"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 6h18"/>
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                          <line x1="10" x2="10" y1="11" y2="17"/>
                          <line x1="14" x2="14" y1="11" y2="17"/>
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="cart-page__item-footer">
                    <div className="cart-page__quantity">
                      <button 
                        className="cart-page__qty-btn"
                        onClick={() => updateQuantity(item.id, -1)}
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14"/>
                        </svg>
                      </button>
                      <span className="cart-page__qty-value">{item.quantity}</span>
                      <button 
                        className="cart-page__qty-btn"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14"/>
                          <path d="M12 5v14"/>
                        </svg>
                      </button>
                    </div>

                    <div className="cart-page__item-price">
                      <p className="cart-page__item-total">${(item.price * item.quantity).toFixed(2)}</p>
                      <p className="cart-page__item-each">${item.price.toFixed(2)} each</p>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

          <div className="cart-page__sidebar">
            
            <div className="cart-page__summary">
              <h2 className="cart-page__summary-title">Order Summary</h2>
              
              <div className="cart-page__summary-rows">
                <div className="cart-page__summary-row">
                  <span className="cart-page__summary-label">Subtotal</span>
                  <span className="cart-page__summary-value">${subtotal.toFixed(2)}</span>
                </div>

                {discount > 0 && (
                  <div className="cart-page__summary-row cart-page__summary-row--discount">
                    <span className="cart-page__summary-label">Discount (SAVE10)</span>
                    <span className="cart-page__summary-value">-${discount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="cart-page__summary-row">
                  <span className="cart-page__summary-label">Tax (8%)</span>
                  <span className="cart-page__summary-value">${tax.toFixed(2)}</span>
                </div>

                <div className="cart-page__summary-row cart-page__summary-row--total">
                  <span className="cart-page__summary-label">Total</span>
                  <span className="cart-page__summary-value">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="cart-page__promo">
                <label className="cart-page__promo-label">Promo Code</label>
                <div className="cart-page__promo-row">
                  <input 
                    type="text"
                    className="cart-page__promo-input"
                    placeholder="Enter code"
                    value={promoCode}
                    onChange={(e) => {
                      setPromoCode(e.target.value);
                      setPromoError('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        applyPromoCode();
                      }
                    }}
                    disabled={promoApplied}
                  />
                  <button 
                    className="cart-page__promo-btn"
                    onClick={applyPromoCode}
                    disabled={promoApplied}
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="cart-page__promo-success">Promo code applied successfully!</p>
                )}
                {promoError && (
                  <p className="cart-page__promo-error">{promoError}</p>
                )}
                {!promoApplied && !promoError && (
                  <p className="cart-page__promo-hint">Try code "SAVE10" for 10% off</p>
                )}
              </div>

              <button className="cart-page__checkout-btn">
                Proceed to Checkout
              </button>
            </div>

            <div className="cart-page__shipping">
              <h3 className="cart-page__shipping-title">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
                  <path d="M15 18H9"/>
                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
                  <circle cx="17" cy="18" r="2"/>
                  <circle cx="7" cy="18" r="2"/>
                </svg>
                Shipping Information
              </h3>

              <div className="cart-page__shipping-content">
                <div className="cart-page__shipping-row">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <div>
                    <p className="cart-page__shipping-label">Delivery Address</p>
                    <p className="cart-page__shipping-text">123 Tech Street</p>
                    <p className="cart-page__shipping-text">San Francisco, CA 94105</p>
                  </div>
                </div>

                <div className="cart-page__shipping-divider"></div>

                <div>
                  <p className="cart-page__shipping-label">Estimated Delivery</p>
                  <p className="cart-page__shipping-text">3-5 business days</p>
                  <p className="cart-page__shipping-green">Free shipping on orders over $50</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default CartPage;