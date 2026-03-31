import { Link } from 'react-router-dom';
import { ShoppingCart, Home, Store } from 'lucide-react';
import { useCart } from '../context/CartContext'; // Ensure this path is exactly like this

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 2rem', background: '#2563eb', color: 'white', alignItems: 'center' }}>
      <h1 style={{ margin: 0 }}>MyStore</h1>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Home size={20} /> Home
        </Link>
        <Link to="/products" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Store size={20} /> Shop
        </Link>
        <Link to="/cart" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShoppingCart size={24} />
          <span style={{ background: 'white', color: '#2563eb', borderRadius: '50%', padding: '2px 8px', fontSize: '12px', fontWeight: 'bold' }}>
            {cartCount}
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;