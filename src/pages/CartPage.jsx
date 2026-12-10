import '../css/CartPage.css';
import { useState, useEffect } from 'react';
import { apiRequest, getToken } from '../api/client';

function CartPage() {
  const [cart, setCart] = useState({ items: [], total_price: 0 });
  const [loading, setLoading] = useState(true);
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoData, setPromoData] = useState(null);

  const loadCart = async () => {
    if (!getToken()) {
      setLoading(false);
      return;
    }
    try {
      const data = await apiRequest('/cart');
      setCart(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const updateQuantity = async (itemId, newQty) => {
    try {
      const updated = await apiRequest(`/cart/items/${itemId}`, {
        method: 'PATCH',
        body: JSON.stringify({ quantity: newQty }),
      });
      setCart(updated);
      setPromoData(null);
      window.dispatchEvent(new Event('cart-updated'));
    } catch (err) {
      alert(err.message);
    }
  };

  const removeItem = async (itemId) => {
    try {
      const updated = await apiRequest(`/cart/items/${itemId}`, {
        method: 'DELETE',
      });
      setCart(updated);
      setPromoData(null);
      window.dispatchEvent(new Event('cart-updated'));
    } catch (err) {
      alert(err.message);
    }
  };

  const applyPromoCode = async () => {
    if (promoCode.trim() === '') return;
    try {
      const res = await apiRequest('/cart/apply-promo', {
        method: 'POST',
        body: JSON.stringify({ code: promoCode }),
      });
      setPromoData(res);
      setPromoError('');
    } catch (err) {
      setPromoData(null);
      setPromoError(err.message || 'Invalid promo code');
    }
  };

  if (!getToken()) {
    return (
      <div className="page-bg">
        <div className="page-wrapper">
          <div className="cart-page__empty">
            <h1 className="cart-page__empty-title">Please Sign In</h1>
            <p className="cart-page__empty-text">Sign in to view and manage your shopping cart.</p>
            <a href="/auth" className="cart-page__empty-btn">Sign In</a>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page-bg">
        <div className="page-wrapper"><p>Loading cart...</p></div>
      </div>
    );
  }

  if (!cart.items || cart.items.length === 0) {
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

  const subtotal = cart.total_price || 0;
  const discount = promoData ? promoData.discount_amount : 0;
  const total = promoData ? promoData.final_price : subtotal;

  return (
    <div className="page-bg">
      <div className="page-wrapper">
        <h1 className="cart-page__title">Shopping Cart</h1>

        <div className="cart-page__content">
          <div className="cart-page__items">
            {cart.items.map((item) => (
              <div key={item.id} className="cart-page__item">
                <div className="cart-page__item-img">
                  <img src={item.product.images?.[0]} alt={item.product.title} />
                </div>

                <div className="cart-page__item-body">
                  <div className="cart-page__item-header">
                    <div>
                      <a href={`/product/${item.product.id}`} className="cart-page__item-title">
                        {item.product.title}
                      </a>
                    </div>
                    <button
                      className="cart-page__item-remove"
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove item"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="cart-page__item-footer">
                    <div className="cart-page__quantity">
                      <button
                        className="cart-page__qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        −
                      </button>
                      <span className="cart-page__qty-value">{item.quantity}</span>
                      <button
                        className="cart-page__qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-page__item-price">
                      <p className="cart-page__item-total">${(item.product.price * item.quantity).toFixed(2)}</p>
                      <p className="cart-page__item-each">${item.product.price.toFixed(2)} each</p>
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
                    <span className="cart-page__summary-label">Discount ({promoData.code})</span>
                    <span className="cart-page__summary-value">-${discount.toFixed(2)}</span>
                  </div>
                )}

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
                  />
                  <button className="cart-page__promo-btn" onClick={applyPromoCode}>
                    Apply
                  </button>
                </div>
                {promoData && <p className="cart-page__promo-success">Promo code applied successfully!</p>}
                {promoError && <p className="cart-page__promo-error">{promoError}</p>}
                {!promoData && !promoError && <p className="cart-page__promo-hint">Try code "SAVE10" for 10% off</p>}
              </div>

              <button className="cart-page__checkout-btn">Proceed to Checkout</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
