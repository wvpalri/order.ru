import React, { useEffect, useState } from 'react'
import './Header.css'
import { useNavigate, Link } from 'react-router-dom';
import log from '../../assets/login.png'
import { NavLink } from 'react-router-dom';

// ИСПРАВЛЕННЫЕ ИМПОРТЫ ИКОНОК
import { FaLocationDot, FaArrowRightToBracket } from "react-icons/fa6";
import { FaTrashAlt } from "react-icons/fa"; // FaTrashAlt живет здесь
import { GrBasket } from "react-icons/gr";

function Header({ onOpenDelivery }) {
    const [cartOpen, setCartOpen] = useState(false)
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    const [cartData, setCartData] = useState({ count: 0, total: 0 });
    const [items, setItems] = useState([]);

    const calculateCart = () => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        setItems(cart);
        const count = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
        const total = cart.reduce((sum, item) => {
            const rawPrice = item.price || 0;
            const price = typeof rawPrice === 'string' 
                ? parseFloat(rawPrice.replace(/[^\d.]/g, '')) 
                : parseFloat(rawPrice);
            return sum + (price * (item.qty || 1));
        }, 0);
        setCartData({ count, total });
    };

    useEffect(() => {
        calculateCart();
        const savedUser = localStorage.getItem('userEmail');
        if (savedUser) setUser(savedUser);

        window.addEventListener('cartUpdated', calculateCart);
        return () => window.removeEventListener('cartUpdated', calculateCart);
    }, []);

    const handleLogin = (e) => {
        e.preventDefault();
        if (email) {
            localStorage.setItem('userEmail', email);
            setUser(email);
            setIsLoginOpen(false);
            setEmail('');
            // Небольшая задержка перед обновлением для стабильности
            setTimeout(() => window.location.reload(), 100);
        }
    };

    const handleLogout = () => {
        if (window.confirm("Выйти из аккаунта?")) {
            localStorage.removeItem('userEmail');
            setUser(null);
            window.location.reload();
        }
    };

    const removeFromHeader = (id) => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const updated = cart.filter(item => item.id !== id);
        localStorage.setItem('cart', JSON.stringify(updated));
        calculateCart();
        window.dispatchEvent(new Event('cartUpdated'));
    };

    return (
        <div>
            <header className="site-header">
                <div className="header-top-bar">
                    <div className="promo-info">
                        <span className="star-icon">☀️</span>
                        <span>Доставка по Бишкеку за 30-40 минут. Закажи прямо сейчас!</span>
                    </div>

                    <div className="location-info">
                        <div className="ikons"><FaLocationDot /></div>
                        <span>Доставка по всему Бишкеку и пригородам</span>
                        <span className="change-location" style={{cursor:'pointer', marginLeft:'10px', textDecoration:'underline'}}></span>
                    </div>

                    <div className="cart-details">
                        <div className="cart-icon-wrapper">
                            <GrBasket onClick={() => setCartOpen(!cartOpen)} className={`shop-cart ${cartOpen ? 'active' : ''}`} />
                            
                            {cartOpen && (
                                <div className='shop-cart-modal'>
                                    <div className="basket-header">
                                        <GrBasket className='basket-icon' />
                                        <h2>Моя корзина</h2>
                                    </div>
                                    <div className="basket-items-list">
                                        {items.length > 0 ? items.map((item) => (
                                            <div key={item.id} className="basket-item">
                                                <img src={item.img} alt={item.name} className="basket-item-img" />
                                                <div className="item-details">
                                                    <div className="item-price">{item.price} сом</div>
                                                    <div className="item-name">{item.name}</div>
                                                </div>
                                                <button className="item-remove-btn" onClick={() => removeFromHeader(item.id)}>
                                                    <FaTrashAlt />
                                                </button>
                                            </div>
                                        )) : <p className="empty-txt">Корзина пуста</p>}
                                    </div>
                                    <div className="total-to-pay-block">
                                        <span>Сумма заказа</span>
                                        <span>{cartData.total} сом</span>
                                    </div>
                                    <button className="checkout-btn" onClick={() => { setCartOpen(false); navigate('/checkout'); }}>
                                        <FaArrowRightToBracket /> К оплате
                                    </button>
                                </div>
                            )}
                            <span className="item-count">{cartData.count} блюд</span>
                        </div>
                        <div className="cart-amount">
                            <span>{cartData.total} сом</span>
                        </div>
                    </div>
                </div>

                <nav className="header-main-nav">
                    <div className="logo" onClick={() => navigate('/')} style={{cursor:'pointer'}}>
                        <h1>Order<span className="logo-icon">¥</span></h1>
                    </div>

                      <ul className="nav-list">
                        <li><NavLink to="/home" className={({ isActive }) => isActive ? "active" : ""}>Главная</NavLink></li>
                        <li><NavLink to="/restaurant" className={({ isActive }) => isActive ? "active" : ""}>Меню</NavLink></li>
                        <li><NavLink to="/promotions" className={({ isActive }) => isActive ? "active" : ""}>Акции</NavLink></li>
                        <li><NavLink to="/restaurant" className={({ isActive }) => isActive ? "active" : ""}>Рестораны</NavLink></li>
                        <li><NavLink to="/checkout" className={({ isActive }) => isActive ? "active" : ""}>Заказы</NavLink></li>
                    </ul>

                    {user ? (
                        <div className="login-signup-btn logged-in" onClick={handleLogout} style={{cursor: 'pointer', background: '#333', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 20px', borderRadius: '25px'}}>
                            <div className="login"><img src={log} alt="User" style={{filter: 'brightness(0) invert(1)', width: '20px'}} /></div>
                            <span style={{fontWeight: 'bold'}}>{user.split('@')[0]}</span>
                        </div>
                    ) : (
                        <button className="login-signup-btn" onClick={() => setIsLoginOpen(true)} style={{border:'none', cursor:'pointer'}}>
                            <div className="login"><img src={log} alt="Login" /></div>
                            Вход/Регистрация
                        </button>
                    )}
                </nav>

                {isLoginOpen && (
                    <div className="modal-overlay-react" onClick={() => setIsLoginOpen(false)}>
                        <div className="modal-content-react" onClick={(e) => e.stopPropagation()}>
                            <button className="close-button-react" onClick={() => setIsLoginOpen(false)}>&times;</button>
                            <div className="login-header">
                                <h3>Вход в систему</h3>
                                <p>Введите ваш Email для входа</p>
                            </div>
                            <form className='login-form' onSubmit={handleLogin}>
                                <input 
                                    type="email" 
                                    placeholder="Email" 
                                    required 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={{width: '100%', padding: '10px', margin: '10px 0', borderRadius: '5px', border: '1px solid #ccc'}}
                                />
                                <button type="submit" className="submit-login-btn" style={{width: '100%', padding: '10px', background: '#fc8019', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer'}}>Войти</button>
                            </form>
                        </div>
                    </div>
                )}
            </header>
        </div>
    )
}

export default Header;   