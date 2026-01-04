import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DealCard.css';

// Импорты для верхних картинок (акций) остаются как есть


function DealCard() {
  const [categories, setCategories] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
    const fetchData = async () => {
        try {
            // Имитируем задержку сети 500мс
            await new Promise(resolve => setTimeout(resolve, 500)); 
            
            const response = await fetch('/db.json'); 
            const data = await response.json();

            setCategories(data.categories);
            setRestaurants(data.restaurants);
            setLoading(false);
        } catch (error) {
            console.error("Ошибка:", error);
            setLoading(false);
        }
    };
    fetchData();
}, []);

  if (loading) return <div className="loader">Загрузка...</div>;

  return (
    <div className="deal-section">
      {/* Секция акций */}
      {/* <div className="deal-menu">
        <div className="deal-text">
          <h1>Эксклюзивные предложения до -40%</h1>
        </div>
        <div className="menuu">
           <li><a href="">Веганская</a></li>
           <li><a href="">Суши</a></li>
           <li><a href="">Фастфуд</a></li>
           <li><a href="">Другое</a></li>
        </div>
      </div> */}

    

      {/* КАТЕГОРИИ ИЗ "API" */}
      <div className="categoris">
        <div className="text-categor">
          <h1>Order.uk Популярные категории🤩</h1>
        </div>
        <div className="categori-menu">
          {categories.map((cat) => (
            <div key={cat.id} className="cati">
              <Link to="/restaurant">
                {/* Картинки берем из папки assets */}
                <img src={`/src/assets/${cat.img}`} alt={cat.name} />
                <h1>{cat.name}</h1>
                <p>{cat.count}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* РЕСТОРАНЫ ИЗ "API" */}
     <div className="popular-rest">
  <div className="text-popular">
    <h1>Популярные рестораны</h1>
  </div>
  <div className="pop-rest-menu">
    {restaurants.map((rest, index) => {
      // Сопоставляем твои картинки с адресами ресторанов по порядку
      // 1-я картинка (Мой Бургер) -> my-burger, 2-я (KFC) -> kfc и т.д.
      const slugs = ["my-burger", "kfc", "w-chili", "halal-burger", "point-b", "og-resto"];
      const currentSlug = slugs[index] || "mcdonalds";

      return (
        <div key={rest.id} className="res-pop">
          {/* ТЕПЕРЬ ССЫЛКА ДИНАМИЧЕСКАЯ */}
          <Link to={`/restaurant/${currentSlug}`}>
            <img src={`/src/assets/${rest.img}`} alt={rest.name} />
          </Link>
        </div>
      );
    })}
  </div>
</div>
    </div>
  );
}

export default DealCard;