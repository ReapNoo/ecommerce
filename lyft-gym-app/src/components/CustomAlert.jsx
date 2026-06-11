import './CustomAlert.css';

export default function CustomAlert({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="alert-overlay">
      <div className="alert-box">
        <button className="alert-close-x" onClick={onClose}>×</button>
        <h2>SYSTEM ALERT</h2>
        <p className="alert-message">{message}</p>
        <button className="alert-confirm-btn" onClick={onClose}>ACKNOWLEDGE</button>
      </div>
    </div>
  );
}