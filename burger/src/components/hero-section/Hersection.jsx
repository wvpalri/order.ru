import React from 'react'
import './Hero-section.css'
import gerl from '../../assets/gerls.png'

const mockupsData = [
    {
        id: 1,
        // Используем HTML для вставки иконки, если она нужна
        headerText: "We've Received your order!",
        detailText: "Awaiting Restaurant acceptance",
        notificationClass: "status-1"
    },
    {
        id: 2,
        headerText: 'Order Accepted! <i class="fas fa-check-circle check-icon"></i>',
        detailText: "Your order will be delivered shortly",
        notificationClass: "status-2"
    },
    {
        id: 3,
        headerText: `Your rider's nearby <i class="fas fa-motorcycle rider-icon"></i>`,
        detailText: "They're almost there - get ready!",
        notificationClass: "status-3"
    }
];

// --- ВЛОЖЕННЫЙ КОМПОНЕНТ ДЛЯ МОКАПА УВЕДОМЛЕНИЯ ---
const OrderStatusMockup = ({ headerText, detailText, notificationClass }) => {
    // Вставляем HTML, содержащий иконки
    return (
        <div className={`status-notification ${notificationClass}`}>
            <div className="order-header">
                Order<span className="now">now</span>
            </div>
            {/* ВНИМАНИЕ: dangerouslySetInnerHTML используется для вставки иконок. 
               Используйте его только для доверенных статических данных. */}
            <p dangerouslySetInnerHTML={{ __html: headerText }} />
            <p className="detail">{detailText}</p>
        </div>
    );
};


function Hersection() {

    // --- ОБРАБОТЧИК ФОРМЫ (без логики бэкенда) ---
    const handleSubmit = (e) => {
        e.preventDefault();
        // Здесь можно добавить логику валидации или просто вывод в консоль
        const postcode = e.target.elements.postcode.value;
        alert(`Ищем рестораны по индексу: ${postcode}`);
    };
  return (
   <main className="hero-section">
            
            {/* -------------------- 1. Левая колонка (Текст и Форма) -------------------- */}
          <div className="blok-hero">
              <div className="hero-content">
                <p className="pre-header">Order Restaurant food, takeaway and groceries.</p>
                
                <h1 className="main-headline">
                    Feast Your <br />Senses,<br/>
                    <span className="highlight">Fast and <br /> Fresh</span>
                </h1>
                
                {/* Компонент Формы */}
                <>
                    <p className="cta-text">Enter a postcode to see what we deliver</p>
                    
                    <form className="search-form" onSubmit={handleSubmit}>
                        <input 
                            type="text" 
                            name="postcode" 
                            placeholder="e.g. EC4R 3TE" 
                            className="postcode-input"
                            aria-label="Enter postcode"
                        />
                        <button type="submit" className="search-btn">Search</button>
                    </form>
                </>
            </div>

            {/* -------------------- 2. Правая колонка (Визуальные элементы) -------------------- */}
            <div className="hero-visuals">
                <div className="visual-container">
                    
                 

                    {/* Декоративные оранжевые элементы (1, 2, 3) */}
                    <div className="orange-overlay">
                        {mockupsData.map(data => (
                            <div key={data.id} className="number">{data.id}</div>
                        ))}
                    </div>

                    {/* Рендеринг мокапов статусов заказа */}
                    {mockupsData.map(data => (
                        <OrderStatusMockup 
                            key={data.id}
                            headerText={data.headerText}
                            detailText={data.detailText}
                            notificationClass={data.notificationClass}
                        />
                    ))}
                </div>
            </div>
          </div>
        </main>
  )
}

export default Hersection
