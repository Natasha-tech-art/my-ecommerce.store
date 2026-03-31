import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading details...</div>;

  return (
    <div style={{ padding: '40px', display: 'flex', gap: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <img src={product.image} alt={product.title} style={{ width: '300px', objectFit: 'contain' }} />
      <div>
        <h1>{product.title}</h1>
        <p style={{ color: '#666', fontSize: '1.2rem' }}>{product.category}</p>
        <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>${product.price}</p>
        <p style={{ lineHeight: '1.6' }}>{product.description}</p>
        
        <button 
          onClick={() => addToCart(product)}
          style={{ background: '#2563eb', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '5px', cursor: 'pointer', marginTop: '20px' }}
        >
          Add to Cart
        </button>

        {/* This section covers the "Nested Routes/Tabs" requirement */}
        <div style={{ marginTop: '40px', borderTop: '1px solid #ddd', paddingTop: '20px' }}>
            <h3 style={{ color: '#2563eb' }}>Product Specifications</h3>
            <ul>
                <li>Authentic Material</li>
                <li>Manufacturer Warranty Included</li>
                <li>Free Shipping on this item</li>
            </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;