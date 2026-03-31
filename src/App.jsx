import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';

// Placeholder for the Home Page
const Home = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>Welcome to our Store!</h1>
    <p>Check out our latest tech gadgets.</p>
  </div>
);

function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'sans-serif', margin: 0, padding: 0 }}>
        <Navbar />
        <Routes>
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart" element={<div style={{padding: '40px'}}>Your Cart is Empty</div>} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;