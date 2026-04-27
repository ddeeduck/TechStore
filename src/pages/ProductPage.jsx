import '../css/ProductPage.css';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import products from '../data/products.json';

function ProductPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  const [currentImage, setCurrentImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [accordionOpen, setAccordionOpen] = useState(false);

  if (!product) {
    return (
      <div className="page-bg">
        <div className="page-wrapper">
          <h1 className="page-title">Product not found</h1>
          <a href="/" className="btn btn--primary mt-4">Back to catalog</a>
        </div>
      </div>
    );
  }

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
        quantity: quantity
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + product.images.length) % product.images.length);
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
        <svg key={`full-${i}`} width="20" height="20" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    }

    if (hasHalf) {
      stars.push(
        <svg key="half" width="20" height="20" viewBox="0 0 24 24">
          <defs>
            <clipPath id={`half-clip-product-${product.id}`}>
              <rect x="0" y="0" width="12" height="24" />
            </clipPath>
          </defs>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1" clipPath={`url(#half-clip-product-${product.id})`} />
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="none" stroke="#e5e7eb" strokeWidth="1" />
        </svg>
      );
    }

    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e5e7eb" strokeWidth="1">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    }

    return stars;
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 1);

  return (
    <div className="page-bg">
      <div className="page-wrapper">

        <nav className="product-page__breadcrumb">
          <a href="/" className="product-page__breadcrumb-link">Products</a>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
          <span className="product-page__breadcrumb-link">{product.category}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
          <span className="product-page__breadcrumb-current">{product.title}</span>
        </nav>

        <div className="product-page__main">

          <div className="product-page__gallery">
            <div className="product-page__main-img">
              <img src={product.images[currentImage]} alt={`${product.title} - ${currentImage + 1}`} />
              <button className="product-page__arrow product-page__arrow--left" onClick={prevImage} aria-label="Previous image">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button className="product-page__arrow product-page__arrow--right" onClick={nextImage} aria-label="Next image">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
            <div className="product-page__thumbs">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  className={`product-page__thumb ${index === currentImage ? 'product-page__thumb--active' : ''}`}
                  onClick={() => setCurrentImage(index)}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="product-page__info">

            <div>
              <h1 className="product-page__title">{product.title}</h1>

              <div className="product-page__rating-row">
                <div className="product-page__rating">
                  {renderStars(product.rating)}
                  <span className="product-page__rating-value">({product.rating})</span>
                </div>
                <p className="product-page__reviews">Based on 327 reviews</p>
              </div>

              <div className="product-page__price-row">
                <span className="product-page__price">${product.price}</span>
                <span className="product-page__shipping">Free shipping</span>
              </div>
            </div>

            <div className="product-page__highlights">
              <h3 className="product-page__highlights-title">Key Highlights</h3>
              <ul className="product-page__highlights-list">
                {product.highlights.map((item, index) => (
                  <li key={index}>
                    <span className="product-page__highlight-dot"></span>
                    <span><span className="product-page__highlight-label">{item.label}</span> {item.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="product-page__desc">
              <h2>Description</h2>
              <p>{product.description}</p>
            </div>

            <div className="product-page__qty">
              <label>Quantity</label>
              <div className="product-page__qty-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            <button className="product-page__add-btn" onClick={addToCart}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              Add to Cart
            </button>

            <div className="product-page__accordion">
              <button
                className="product-page__accordion-btn"
                onClick={() => setAccordionOpen(!accordionOpen)}
              >
                <span>Technical Specifications</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  className={`product-page__accordion-arrow ${accordionOpen ? 'product-page__accordion-arrow--open' : ''}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {accordionOpen && (
                <div className="product-page__accordion-content">
                  {product.specs.map((spec, index) => (
                    <div key={index} className="product-page__spec-row">
                      <span className="product-page__spec-label">{spec.label}</span>
                      <span className="product-page__spec-value">{spec.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

        {relatedProducts.length > 0 && (
          <div className="product-page__related">
            <h2>Related Products</h2>
            <div className="product-page__related-grid">
              {relatedProducts.map(p => (
                <a key={p.id} href={`/product/${p.id}`} className="product-card">
                  <div className="product-card__img">
                    <img src={p.image} alt={p.title} />
                  </div>
                  <div className="product-card__body">
                    <h3 className="product-card__title">{p.title}</h3>
                    <div className="home-page__rating">
                      {renderStars(p.rating)}
                      <span className="home-page__rating-value">({p.rating})</span>
                    </div>
                    <div className="product-card__footer">
                      <span className="product-card__price">${p.price}</span>
                      <span className="product-card__category">{p.category}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default ProductPage;