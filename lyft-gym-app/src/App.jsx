import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Memberships from './pages/Memberships';
import Supplements from './pages/Supplements';
import Clothing from './pages/Clothing';
import About from './pages/About';

function App() {
  return (
    <Router>
      {/* The Navbar sits outside the Routes so it always renders */}
      <Navbar /> 
      
      {/* The Routes determine which page content swaps in and out */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/memberships" element={<Memberships />} />
        <Route path="/supplements" element={<Supplements />} />
        <Route path="/clothing" element={<Clothing />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;