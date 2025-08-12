import Navbar from './Componenct/Navbar';
import Footer from './Componenct/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import About from './About';
import Home from './Home';
import Product from './Product';
import Contact from './Contact';

function App() {
  return (
    <>
    
    <Router>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product" element={<Product />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
