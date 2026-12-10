import '../css/CategoriesPage.css';
import { useState, useEffect } from 'react';
import { apiRequest } from '../api/client';

function detectCategory(title) {
  const t = title.toLowerCase();
  if (t.includes('headphone') || t.includes('speaker')) return 'Audio';
  if (t.includes('laptop') || t.includes('computer')) return 'Computers';
  if (t.includes('watch')) return 'Wearables';
  if (t.includes('camera')) return 'Photography';
  if (t.includes('tablet')) return 'Tablets';
  return 'Electronics';
}

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/products?limit=50')
      .then((data) => {
        const categoriesMap = {};
        (data.items || []).forEach((p) => {
          const catName = detectCategory(p.title);
          if (!categoriesMap[catName]) {
            categoriesMap[catName] = {
              name: catName,
              count: 0,
              image: p.images?.[0] || '',
            };
          }
          categoriesMap[catName].count++;
        });
        setCategories(Object.values(categoriesMap));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="categories-page">
      <div className="categories-page__wrapper">
        <h1 className="categories-page__title">Product Categories</h1>
        <p className="categories-page__subtitle">
          Browse our wide selection of premium electronics by category
        </p>

        {loading ? (
          <p>Loading categories...</p>
        ) : (
          <div className="categories-page__grid">
            {categories.map((category) => (
              <a key={category.name} href="/products" className="categories-page__card">
                <img
                  src={category.image}
                  alt={category.name}
                  className="categories-page__card-img"
                />
                <div className="categories-page__card-overlay">
                  <div className="categories-page__card-info">
                    <h3 className="categories-page__card-name">{category.name}</h3>
                    <p className="categories-page__card-count">
                      {category.count} product{category.count !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CategoriesPage;
