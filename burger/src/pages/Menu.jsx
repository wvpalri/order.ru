import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { allItems } from './Restorant/RestorantData';
import './Menu.css';

const Menu = ({ onAddToCart }) => {
    const location = useLocation();
    const navigate = useNavigate();

    // 1. Состояние фильтра
    const [activeFilter, setActiveFilter] = useState(location.state?.filter || 'all');
    
    // 2. Состояние корзины (инициализация из localStorage)
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // 3. Синхронизация с Хедером: если удалили товар там, полоска обновится тут
    useEffect(() => {
        const syncCart = () => {
            const savedCart = localStorage.getItem('cart');
            setCart(savedCart ? JSON.parse(savedCart) : []);
        };
        window.addEventListener('cartUpdated', syncCart);
        return () => window.removeEventListener('cartUpdated', syncCart);
    }, []);

    // 4. Расчет суммы именно для товаров KFC (или другого акционного ресторана)
    const cartTotal = cart.reduce((sum, item) => {
        // Мы считаем сумму только для тех блюд, которые участвуют в акции (например, KFC)
        if (item.restaurantName === "KFC") {
            const price = typeof item.price === 'string' ? parseFloat(item.price) : item.price;
            return sum + (price * (item.qty || 1));
        }
        return sum;
    }, 0);
    
    const neededSum = 1000;
    
    // Акция видна, если выбран фильтр KFC или если мы смотрим "Все" блюда
    const isPromoEligible = activeFilter === 'KFC' || activeFilter === 'all' || activeFilter === location.state?.filter;
    const isDeliveryFree = cartTotal >= neededSum;

    // 5. Функция добавления
    const handleAddClick = (product) => {
        const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItemIndex = currentCart.findIndex(item => item.id === product.id);

        if (existingItemIndex > -1) {
            currentCart[existingItemIndex].qty = (currentCart[existingItemIndex].qty || 1) + 1;
        } else {
            currentCart.push({ ...product, qty: 1 });
        }

        // Сохраняем в localStorage для Хедера
        localStorage.setItem('cart', JSON.stringify(currentCart));
        
        // Обновляем локальное состояние для мгновенного движения полоски
        setCart(currentCart);

        // Оповещаем Хедер (чтобы там тоже изменились цифры)
        window.dispatchEvent(new Event('cartUpdated'));

        // Вызываем внешнюю функцию, если она есть
        if (onAddToCart) {
            onAddToCart(product);
        }
    };

    const handleGoToCheckout = () => {
        navigate('/checkout', { 
            state: { 
                items: cart, 
                total: cartTotal,
                freeDelivery: isDeliveryFree,
                restaurant: "KFC"
            } 
        });
    };

    const filteredItems = activeFilter === 'all' 
        ? allItems 
        : allItems.filter(item => item.restaurantName === activeFilter);

    const restaurants = ["Kulikov", "KFC", "Halal-Burger", "Woklagan", "Point", "Мой Бургер"];

    return (
        <div className="menu-page">
            <div className="menu-container">
                
                {/* Индикатор акции (теперь он будет заполняться!) */}
                {isPromoEligible && (
                    <div className="promo-progress-banner">
                        <h3>Акция: Бесплатная доставка от KFC</h3>
                        <p>{isDeliveryFree 
                            ? "✅ Условие выполнено! Доставка 0 сом" 
                            : `Добавьте блюда KFC еще на ${neededSum - cartTotal} сом`}
                        </p>
                        <div className="progress-bar-bg">
                            <div 
                                className="progress-bar-fill" 
                                style={{ 
                                    width: `${Math.min((cartTotal / neededSum) * 100, 100)}%`,
                                    transition: 'width 0.3s ease-in-out' // Плавная анимация полоски
                                }}
                            ></div>
                        </div>
                    </div>
                )}

                <h1 className="menu-title">Меню {activeFilter !== 'all' ? `(${activeFilter})` : ''}</h1>

                <div className="filter-bar">
                    <button 
                        className={activeFilter === 'all' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setActiveFilter('all')}
                    >Все</button>
                    {restaurants.map(name => (
                        <button 
                            key={name}
                            className={activeFilter === name ? 'filter-btn active' : 'filter-btn'}
                            onClick={() => setActiveFilter(name)}
                        >{name}</button>
                    ))}
                </div>

                <div className="food-grid">
                    {filteredItems.map(item => (
                        <div key={item.id} className="food-card">
                            <div className="res-tag">{item.restaurantName}</div>
                            <div className="food-image-container">
                                <img src={item.img} alt={item.name} />
                            </div>
                            <div className="food-info">
                                <h3>{item.name}</h3>
                                <p>{item.description}</p>
                                <div className="food-price-row">
                                    <span className="food-price">{item.price} с</span>
                                    <button 
                                        className="add-to-cart" 
                                        onClick={() => handleAddClick(item)}
                                    >+</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Menu;