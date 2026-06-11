import { useState, useEffect } from 'react';
import PurchaseModal from '../components/PurchaseModal'; // Import the new modal component
import './Grid.css';

export default function Supplements() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null); // Track item to buy

  useEffect(() => {
    fetch('http://localhost:3000/api/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.filter(item => item.category === 'supplement'));
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 className="page-container">Loading Engine...</h2>;

  return (
    <div className="page-container">
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.product_id} className="product-card">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            {/* Open modal on click */}
            <button className="buy-button" onClick={() => setSelectedProduct(product)}>
              PURCHASE
            </button>
          </div>
        ))}
      </div>

      {/* Renders the modal overlay only when a product is clicked */}
      {selectedProduct && (
        <PurchaseModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}