import React from 'react';
import { offers } from '../Restorant/RestorantData'; // Проверь правильность пути к файлу!
import './Offers.css';

const Offers = () => {
  
  const handleAddOffer = (offer) => {
    // Логика: если это бесплатное мороженое (-100%), цена 0. 
    // Если скидка -20%, то в реальном проекте это обычно промокод, 
    // но для простоты добавим в корзину товар с пометкой.
    
    const cartItem = {
      ...offer,
      id: `offer-${offer.id}`, // создаем уникальный ID
      price: offer.discount === "-100%" ? 0 : 0, // Установи цену
      qty: 1,
      isOffer: true
    };

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Обновляем шапку
    window.dispatchEvent(new Event('cartUpdated'));
    alert(`Акция "${offer.title}" добавлена!`);
  };

  return (
    <section className="offers-section">
      <h2 className="section-title">Все предложения от McDonald's</h2>
      <div className="offers-grid">
        {offers.map((offer) => (
          <div 
            key={offer.id} 
            className="offer-card" 
            style={{ backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%), url(${offer.img})` }}
          >
            {/* Черный бейдж в углу */}
            <div className="offer-discount-badge">{offer.discount}</div>
            
            <div className="offer-content">
              <p className="offer-subtitle">Макдоналдс, Восточный Лондон</p>
              <h3 className="offer-title">{offer.title}</h3>
            </div>

            {/* Белая круглая кнопка с зеленым плюсом */}
            <button className="offer-plus-btn" onClick={() => handleAddOffer(offer)}>
              +
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Offers;