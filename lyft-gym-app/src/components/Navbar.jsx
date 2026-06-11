import { Link } from 'react-router-dom';
import './Navbar.css'; // This line links the styles to your HTML!

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand-logo">LYFT</Link>
      <ul className="navbar-links">
        <li><Link to="/memberships">MEMBERSHIPS</Link></li>
        <li><Link to="/supplements">SUPPLEMENTS</Link></li>
        <li><Link to="/clothing">CLOTHING</Link></li>
        <li><Link to="/about">ABOUT US</Link></li>
      </ul>
    </nav>
  );
}