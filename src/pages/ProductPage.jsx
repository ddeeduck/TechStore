import '../css/ProductPage.css';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiRequest, getToken } from '../api/client';

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [accordionOpen, setAccordionOpen] = useState(true);
  const [addedMsg, setAddedMsg] = useState('');

  useEffect(() => {
    apiRequest(`/products/${id}`)
      .then((data) => setProduct(data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="page-bg">
        <div className="page-wrapper"><p>Loading product...</p></div>
      </div>
    );
  }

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

  const addToCart = async () => {
    if (!getToken()) {
      navigate('/auth');
      return;
    }
    try {
      await apiRequest('/cart/items', {
        method: 'POST',
        body: JSON.stringify({ product_id: product.id, quantity }),
      });
      window.dispatchEvent(new Event('cart-updated'));
      setAddedMsg('Added to cart!');
      setTimeout(() => setAddedMsg(''), 2000);
    } catch (err) {
      alert(err.message);
    }
  };

  const images = Array.isArray(product.images) && product.images.length > 0 ? product.images : [''];
  const nextImage = () => setCurrentImage((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + images.length) % images.length);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.round(rating);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill={i < fullStars ? '#f59e0b' : 'none'} stroke={i < fullStars ? '#f59e0b' : '#e5e7eb'} strokeWidth="1">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className="page-bg">
      <div className="page-wrapper">
        <nav className="product-page__breadcrumb">
          <a href="/" className="product-page__breadcrumb-link">Products</a>
          <span> / </span>
          <span className="product-page__breadcrumb-current">{product.title}</span>
        </nav>

        <div className="product-page__main">
          <div className="product-page__gallery">
            <div className="product-page__main-img">
              <img src={images[currentImage]} alt={`${product.title} - ${currentImage + 1}`} />
              <button className="product-page__arrow product-page__arrow--left" onClick={prevImage}>‹</button>
              <button className="product-page__arrow product-page__arrow--right" onClick={nextImage}>›</button>
            </div>
            <div className="product-page__thumbs">
              {images.map((img, index) => (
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
                <p className="product-page__reviews">In stock: {product.stock_quantity} pcs</p>
              </div>
              <div className="product-page__price-row">
                <span className="product-page__price">${product.price}</span>
                <span className="product-page__shipping">Free shipping</span>
              </div>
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
              {addedMsg || 'Add to Cart'}
            </button>

            <div className="product-page__accordion">
              <button className="product-page__accordion-btn" onClick={() => setAccordionOpen(!accordionOpen)}>
                <span>Extended Description</span>
                <span>{accordionOpen ? '▲' : '▼'}</span>
              </button>
              <div className={`product-page__accordion-content ${accordionOpen ? 'product-page__accordion-content--open' : ''}`}>
                <div className="product-page__accordion-content-inner">
                  <p>{product.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
