import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Order.css';


const Order = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to homepage after 5 seconds
    const timer = setTimeout(() => {
      navigate('/');
    }, 5000);

    return () => clearTimeout(timer); // Cleanup on unmount
  }, [navigate]);

  return (
    <div className="order-page">
      <h2>✅ Order Confirmed!</h2>
      <p>Your order has been placed successfully.</p>
      <p>You will be redirected to the homepage shortly...</p>
    </div>
  );
};

export default Order;
