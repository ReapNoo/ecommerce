import { useState, useEffect } from 'react';
import PurchaseModal from '../components/PurchaseModal';
import './Grid.css';

export default function Clothing() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null); // Tracks which item is clicked

  useEffect(() => {
    // Fetch all products from your local Node API
    fetch('http://localhost:3000/api/products')
      .then((res) => res.json())
      .then((data) => {
        // Filter out everything except clothing items (shirts, shorts, briefs)
        setProducts(data.filter(item => item.category === 'clothing'));
        setLoading(false);
      })
      .catch((error) => console.error('Error fetching clothing data:', error));
  }, []);

  if (loading) return <h2 className="page-container">Loading Engine...</h2>;

  return (
    <div className="page-container">
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.product_id} className="product-card">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            {/* Opens the modal when clicked */}
            <button className="buy-button" onClick={() => setSelectedProduct(product)}>
              PURCHASE
            </button>
          </div>
        ))}
      </div>

      {/* Conditionally renders the exact 75% dark overlay blur modal */}
      {selectedProduct && (
        <PurchaseModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}