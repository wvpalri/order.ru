import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Korzina() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    console.log('Loaded cart from localStorage:', storedCart); // Добавь для отладки
    setCart(storedCart);
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const increaseQty = (id) => {
    const updatedCart = cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    );
    updateCart(updatedCart);
  };
   const decreaseQty = (id) => {
    const updatedCart = cart.map(item =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty - 1) } : item
    );
    updateCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    updateCart(updatedCart);
  };

  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseFloat(item.price.replace('сом', '')) || 0;
      return total + price * item.qty;
    }, 0);
  };
  return (
    <div className="cart-page">
      <h1>Корзина</h1>
      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.img} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p>Цена: {item.price}</p>
                <div className="qty-controls">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>Qty: {item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                  <button onClick={() => removeItem(item.id)}>Удалить</button>
                  ывапрол
                </div>
                <p>Итого: {parseFloat(item.price.replace('сом', '')) * item.qty} сом</p>
              </div>
            </div>
          ))}
          <div className="cart-total">
            <h2>Общий итог: {getTotal()} сом</h2>
            <button onClick={() => navigate('/checkout')}>Оформить заказ</button> {/* Если есть checkout */}
          </div>
        </div>
      )}
      <button onClick={() => navigate('/')}>Назад</button>
    </div>
  );
}
export default Korzina;