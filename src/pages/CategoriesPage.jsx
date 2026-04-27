// pages/CategoriesPage.jsx
import '../css/CategoriesPage.css';
import products from '../data/products.json';

function CategoriesPage() {

  const categoriesMap = {};
  products.forEach(p => {
    if (!categoriesMap[p.category]) {
      categoriesMap[p.category] = {
        name: p.category,
        count: 0,
        image: p.image
      };
    }
    categoriesMap[p.category].count++;
  });
  const categories = Object.values(categoriesMap);

  return (
    <div className="categories-page">
      <div className="categories-page__wrapper">
        
        <h1 className="categories-page__title">Product Categories</h1>
        <p className="categories-page__subtitle">
          Browse our wide selection of premium electronics by category
        </p>

        <div className="categories-page__grid">
          
          {categories.map((category) => (
            <a key={category.name} href={`/products?category=${category.name}`} className="categories-page__card">
              <img 
                src={category.image} 
                alt={category.name} 
                className="categories-page__card-img" 
              />
              <div className="categories-page__card-overlay">
                <div className="categories-page__card-info">
                  <h3 className="categories-page__card-name">{category.name}</h3>
                  <p className="categories-page__card-count">{category.count} product{category.count !== 1 ? 's' : ''}</p>
                </div>
              </div>
            </a>
          ))}

        </div>

      </div>
    </div>
  );
}

export default CategoriesPage;