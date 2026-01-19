import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavbarModern from './components/Navbar-modern';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home-new';
import Menu from './pages/Menu-new';
import About from './pages/About';
import Specialties from './pages/Specialties';
import Reservation from './pages/Reservation-new';
import Gallery from './pages/Gallery-new';
import Contact from './pages/Contact-new';
import CafSpecial from './pages/CafSpecial-new';
import OrderSummary from './pages/OrderSummary';
import { CartProvider } from './contexts/CartContext';
import './index.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="relative min-h-screen flex flex-col">
          <NavbarModern />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/caf-special" element={<CafSpecial />} />
              <Route path="/about" element={<About />} />
              <Route path="/specialties" element={<Specialties />} />
              <Route path="/reservation" element={<Reservation />} />
              <Route path="/order-summary" element={<OrderSummary />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
