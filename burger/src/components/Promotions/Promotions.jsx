import React, { useState } from 'react'; // Добавили useState
import './Promotions.css';
import myByrger from '../../assets/resto1.png'
import Kfc from '../../assets/resto2.png'
import woklag from '../../assets/resto3.png'
import halalBur from '../../assets/resto4.png'
import point from '../../assets/resto5.png'
import kulikov from '../../assets/resto6.png'
import { useNavigate } from 'react-router-dom';
const promotionsData = [
  {
    id: 1,
    restaurant: "KFC",
    logo: Kfc,
    title: "Бесплатная доставка",
    description: "Закажите любимые баскеты от 1000 сомов — и доставка за наш счет!",
    color: "#e4002b"
  },
  {
    id: 2,
    restaurant: "Kulikov",
    logo: kulikov,
    title: "Десерт в подарок",
    description: "При заказе любого горячего блюда — порция нежнейшего торта в подарок.",
    color: "#6b2d82"
  },
  {
    id: 3,
    restaurant: "Мой Бургер",
    logo: myByrger,
    title: "1+1 на все Чизбургеры",
    description: "Только по вторникам: покупай один бургер и получай второй бесплатно!",
    color: "#fc8a06"
  },
  {
    id: 4,
    restaurant: "Halal-Burger",
    logo: halalBur,
    title: "Комбо-микс для компании",
    description: "Закажите 3 любых бургера и получите большую порцию фри и литр колы в подарок!",
    color: "#009640"
  },
  {
    id: 5,
    restaurant: "Woklagan",
    logo: woklag,
    title: "Счастливые часы на WOK",
    description: "С понедельника по четверг с 15:00 до 18:00 — вторая коробочка лапши за полцены!",
    color: "#E21A22"
  },
  {
    id: 6,
    restaurant: "Point",
    logo: point,
    title: "Твой идеальный завтрак",
    description: "При покупке любого авторского кофе до 11:00 — круассан или десерт со скидкой 50%.",
    color: "#2B2B2B"
  }
];

const Promotions = () => {

  const navigate = useNavigate();
  const handleUsePromo = (promo) => {
    // Переход на страницу меню с передачей данных о выбранном ресторане
    navigate('/restaurant', { 
      state: { 
        filter: promo.restaurant, 
        targetSum: 1000 // Сумма для бесплатной доставки
      } 
    });
  };
  // Состояние для хранения выбранной акции (для модального окна)
  const [selectedPromo, setSelectedPromo] = useState(null);

  return (
    <div className="promotions-page">
      <div className="promo-container">
        <h1>Все актуальные акции</h1>
        <p className="promo-subtitle">Специальные предложения от наших партнеров. Экономьте с нами!</p>
        
        <div className="promo-list">
          {promotionsData.map((promo) => (
            <div key={promo.id} className="promo-card">
              <div className="promo-left">
                <div className="promo-logo-circle" style={{ borderColor: promo.color }}>
                  <img src={promo.logo} alt={promo.restaurant} />
                </div>
              </div>
              
              <div className="promo-info">
                <span className="promo-restaurant-name" style={{ color: promo.color }}>
                  {promo.restaurant}
                </span>
                <h2 className="promo-title">{promo.title}</h2>
                <p className="promo-description">{promo.description}</p>
              </div>

              <div className="promo-action">
                {/* Теперь кнопка вызывает функцию setSelectedPromo */}
                <button className="promo-btn"onClick={() => handleUsePromo(promo)}>
                  Воспользоваться
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* МОДАЛЬНОЕ ОКНО (рендерится только если есть выбранная акция) */}
      {selectedPromo && (
        <div className="modal-overlay" onClick={() => setSelectedPromo(null)}>
          <div className="promo-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedPromo(null)}>&times;</button>
            
            <div className="modal-content">
              <div className="modal-logo-wrap" style={{ borderColor: selectedPromo.color }}>
                 <img src={selectedPromo.logo} alt={selectedPromo.restaurant} />
              </div>
              <h2 style={{ color: selectedPromo.color }}>{selectedPromo.restaurant}</h2>
              <h3>{selectedPromo.title}</h3>
              <p>{selectedPromo.description}</p>
              
              <div className="promo-code-box">
                <small>Промокод:</small>
                <strong>ORDER-{selectedPromo.restaurant.toUpperCase()}</strong>
              </div>
              
              <button className="copy-btn" onClick={() => {
                alert('Промокод скопирован!');
                setSelectedPromo(null);
              }}>
                Применить акцию
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Promotions;