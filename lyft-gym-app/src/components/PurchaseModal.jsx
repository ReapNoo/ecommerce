import { useState } from 'react';
import './PurchaseModal.css';

export default function PurchaseModal({ product, onClose }) {
  const [memberId, setMemberId] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const handleConfirm = async () => {
    if (!memberId) return setStatusMsg('Please enter your ID');

    try {
      const res = await fetch('http://localhost:3000/api/orders/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ member_id: memberId, product_id: product.product_id })
      });
      const data = await res.json();
      
      if (res.ok) {
        alert(data.message);
        onClose(); // Close the modal window on success
      } else {
        setStatusMsg(data.error);
      }
    } catch (err) {
      setStatusMsg('Server connection failure.');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button className="modal-close-x" onClick={onClose}>×</button>
        <h2>PLACE ID TO PURCHASE</h2>
        <p className="modal-product-name">Buying: {product.name}</p>
        
        <div className="modal-input-group">
          <label>ID:</label>
          <input 
            value={memberId} 
            onChange={(e) => setMemberId(e.target.value)}
            placeholder="e.g., 1234"
          />
        </div>

        {statusMsg && <p className="modal-error-text">{statusMsg}</p>}
        
        <button className="modal-confirm-btn" onClick={handleConfirm}>CONFIRM</button>
      </div>
    </div>
  );
}