import { useState } from 'react';
import '../styles/Products.css';
import cup1 from '../assets/capp.jpg';
import cup2 from '../assets/americano.jpg';
import cup3 from '../assets/latte.jpg';
import cup4 from '../assets/mocha.jpg';
import cup5 from '../assets/turkish.jpg';
import cup6 from '../assets/caramel.jpg';
import bake1 from '../assets/croissant.jpg';
import bake2 from '../assets/choco.jpg';
import bake3 from '../assets/muffin.jpg';

//products el mawgodyn
const products = [
  {
    id: 1,
    name: 'Classic Cappuccino',
    description: 'Rich espresso with thick foam layer.',
    price: 'EGP 100',
    category: 'Hot Coffee',
    image: cup1
  },
  {
    id: 2,
    name: 'Caramel Macchiato',
    description: 'Special taste of espresso with touch of caramel.',
    price: 'EGP 120',
    category: 'Hot Coffee',
    image: cup6
  },
  {
    id: 3,
    name: 'Origin Turkish Coffee',
    description: 'Taste of traditional Turkish coffee with a modern twist.',
    price: 'EGP 70',
    category: 'Hot Coffee',
    image: cup5
  },
  {
    id: 4,
    name: 'Noir Ice Americano',
    description: 'Classic esspresso shot over ice for strong flavor.',
    price: 'EGP 85',
    category: 'Iced Coffee',
    image: cup2
  },
  {
    id: 5,
    name: 'Noir Ice Latte',
    description: 'Morning latte for a classic start.',
    price: 'EGP 100',
    category: 'Iced Coffee',
    image: cup3
  },
  {
    id: 6,
    name: 'Mocha Frappe',
    description: 'Rich chocolate flavor with special espresso shot.',
    price: 'EGP 120',
    category: 'Iced Coffee',
    image: cup4
  },
  {
    id: 7,
    name: 'Turkey Croissant',
    description: 'Flaky golden croissant with turkey filling.',
    price: 'EGP 140',
    category: 'Bakery',
    image: bake1
  },
  {
    id: 8,
    name: 'Pain au Chocolat',
    description: 'French taste of a chocolate-filled pastry.',
    price: 'EGP 120',
    category: 'Bakery',
    image: bake2
  },
  {
    id: 9,
    name: 'Blueberry Muffin',
    description: 'Fresh blueberries baked into a moist muffin.',
    price: 'EGP 85',
    category: 'Bakery',
    image: bake3
  },
];

const categories = ['All', 'Hot Coffee', 'Iced Coffee', 'Bakery'];

function Products() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="products-page">
      <div className="container">

        {/* Header */}
        <div className="products-header">
          <h1>Our Menu</h1>
          <p>Discover our delicious range of coffees and bakeries.</p>
        </div>

        {/*  Buttons */}
        <div className="filter-section">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product */}
        <div className="row g-4">
          {filteredProducts.map(product => (
            <div className="col-md-4" key={product.id}>
              <div className="prodcard">
                <img src={product.image} alt={product.name} />
                <div className="prodcard-body">
                  <h5>{product.name}</h5>
                  <p>{product.description}</p>
                  <div className="prodfooter">
                    <span className="prodprice">{product.price}</span>
                    <span className="prodcategory-badge">{product.category}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Products;