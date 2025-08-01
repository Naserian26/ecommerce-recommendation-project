import React, { useContext, useState } from 'react';
import { StoreContext } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Cart.css';

const Cart = () => {
  const {
    addToCart,
    cartItems,
    removeFromCart,
    getTotalCartAmount,
    foods,
    clearCart,
    setPurchaseCompleted,
    token,
  } = useContext(StoreContext);

  const [promo, setPromo] = useState('');
  const navigate = useNavigate();
  const totalAmount = getTotalCartAmount();
  const finalAmount = promo === 'SAVE10' ? totalAmount * 0.9 : totalAmount;

  const handleCheckout = async () => {
    if (Object.keys(cartItems).length > 0 && totalAmount > 0) {
      const itemsToSend = Object.keys(cartItems).map(id => {
        const product = foods.find(p => p._id === id);
        return { _id: id, quantity: cartItems[id], name: product.name };
      });

      await fetch('http://localhost:5000/purchase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ items: itemsToSend }),
      });

      alert('✅ Order placed successfully!');
      clearCart();
      setPurchaseCompleted(true);
      navigate('/order');
    } else {
      alert('🛒 Your cart is empty.');
    }
  };

  return (
    <div className="cart-page">
      <h2>🛒 Your Cart</h2>

      {Object.keys(cartItems).length === 0 ? (
        <p style={{ textAlign: 'center' }}>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            <div className="cart-items-header">
              <p>Image</p>
              <p>Name</p>
              <p>Price</p>
              <p>Quantity</p>
              <p>Total</p>
              <p>Remove</p>
            </div>
            <hr />
            {foods.map(product =>
              cartItems[product._id] > 0 && (
                <div key={product._id} className="cart-item">
                  <img src={product.image} alt={product.name} />
                  <p>{product.name}</p>
                  <p>${product.price}</p>
                  <p>{cartItems[product._id]}</p>
                  <p>${(product.price * cartItems[product._id]).toFixed(2)}</p>
                  <p className="remove-btn" onClick={() => removeFromCart(product._id)}>x</p>
                </div>
              )
            )}
          </div>

          <div className="cart-summary">
            <div className="summary-box">
              <h3>Cart Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              {promo === 'SAVE10' && (
                <div className="summary-row promo-applied">
                  <span>Promo Applied (SAVE10)</span>
                  <span>-10%</span>
                </div>
              )}
              <div className="summary-row total">
                <strong>Total</strong>
                <strong>${finalAmount.toFixed(2)}</strong>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>
            </div>

            <div className="promo-code">
              <p>Got a promo code?</p>
              <input
                type="text"
                placeholder="Enter promo code"
                value={promo}
                onChange={e => setPromo(e.target.value)}
              />
              <button onClick={() =>
                alert(promo === 'SAVE10' ? 'Promo applied!' : 'Invalid promo')
              }>
                Apply
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
