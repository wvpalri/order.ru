import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

function Checkout() {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);

    // СОСТОЯНИЕ ДЛЯ АКЦИЙ (доставка и подарки)
    const [promoDetails, setPromoDetails] = useState({
        deliveryPrice: 150,
        hasGift: false,
        appliedPromoName: ''
    });

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        payment: 'cash'
    });

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(savedCart);

        // 1. Считаем чистую сумму товаров
        const suma = savedCart.reduce((acc, item) => {
            const price = parseFloat(item.price?.toString().replace(/[^\d]/g, '')) || 0;
            return acc + (price * (item.qty || 1));
        }, 0);

        // 2. Логика акций (синхронизировано с Меню: от 1000 сом)
        const isFreeDelivery = suma >= 1000;
        const delivery = isFreeDelivery ? 0 : 150; 
        const gift = suma >= 1500; // Подарок от 1500 сом

        // 3. Обновляем итоговую сумму и детали промо
        setTotal(suma + delivery);
        setPromoDetails({
            deliveryPrice: delivery,
            hasGift: gift,
            appliedPromoName: isFreeDelivery ? "Акция: Бесплатная доставка" : ""
        });
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Спасибо, ${formData.name}! Ваш заказ на сумму ${total} сом принят. Мы перезвоним вам на номер ${formData.phone}`);
        
        localStorage.removeItem('cart');
        window.dispatchEvent(new Event('cartUpdated')); 
        navigate('/'); 
    };

    return (
        <div className="checkout-container">
            <h2>Оформление заказа</h2>
            
            <div className="checkout-content">
                {/* Форма слева */}
                <form onSubmit={handleSubmit} className="checkout-form">
                    <h3>Ваши данные</h3>
                    <input 
                        type="text" 
                        placeholder="Имя" 
                        required 
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    <input 
                        type="tel" 
                        placeholder="Номер телефона" 
                        required 
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                    <input 
                        type="text" 
                        placeholder="Адрес доставки" 
                        required 
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                    />
                    
                    <h3>Способ оплаты</h3>
                    <select onChange={(e) => setFormData({...formData, payment: e.target.value})}>
                        <option value="cash">Наличными курьеру</option>
                        <option value="card">Картой онлайн</option>
                    </select>

                    <button type="submit" className="confirm-btn">Подтвердить заказ</button>
                </form>

                {/* Итог заказа справа (ЧЕК) */}
                <div className="checkout-summary">
                    <h3>Ваш заказ</h3>
                    <div className="summary-items-list">
                        {cart.map(item => (
                            <div key={item.id} className="summary-item" style={{ marginBottom: '15px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                                    <span>{item.name} x {item.qty}</span>
                                    <span>{item.price} сом</span>
                                </div>
                                
                                {item.selectedToppings && (
                                    <div style={{ fontSize: '13px', color: '#666' }}>
                                        Добавки: {item.selectedToppings}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    
                    {/* БЛОК ПРИМЕНЕННЫХ АКЦИЙ В ЧЕКЕ */}
                    <div className="promo-info-block" style={{ backgroundColor: '#f0fff4', padding: '10px', borderRadius: '8px', marginTop: '15px' }}>
                        <h4 style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#2f855a' }}>Примененные акции:</h4>
                        
                        {promoDetails.deliveryPrice === 0 && (
                            <div style={{ fontSize: '13px', color: '#2f855a', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                ✅ Бесплатная доставка (от 1000 с)
                            </div>
                        )}

                        {promoDetails.hasGift && (
                            <div style={{ fontSize: '13px', color: '#2f855a', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '3px' }}>
                                🎁 Подарок: Компот (от 1500 с)
                            </div>
                        )}
                        
                        {promoDetails.deliveryPrice !== 0 && !promoDetails.hasGift && (
                            <div style={{ fontSize: '12px', color: '#666' }}>Акций пока нет</div>
                        )}
                    </div>

                    {/* Детализация финальной цены */}
                    <div className="summary-total-details" style={{ marginTop: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#666' }}>
                            <span>Доставка:</span>
                            <span style={{ color: promoDetails.deliveryPrice === 0 ? '#27ae60' : '#666', fontWeight: 'bold' }}>
                                {promoDetails.deliveryPrice === 0 ? "БЕСПЛАТНО" : promoDetails.deliveryPrice + " сом"}
                            </span>
                        </div>

                        <hr style={{ margin: '15px 0', border: 'none', borderTop: '2px dashed #ddd' }} />
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <strong style={{ fontSize: '18px' }}>Итого к оплате:</strong>
                            <strong style={{ fontSize: '22px', color: '#fc8019' }}>{total} сом</strong>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;