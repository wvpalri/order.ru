import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';
import { FaSquareInstagram } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";
import { FaSquareWhatsapp } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Логотип и приложения */}
        <div className="footer-brand">
          <h2 className="footer-logo">Order<span>¥</span></h2>
          <div className="app-buttons">
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" />
          </div>
          <p className="company-info">ОсОО "Ордер КейДжи", <br/> г.  г. Бишкек.</p>
        </div>

        {/* Рассылка */}
       <div className="footer-subscribe">
  <h4>Эксклюзивные акции на почту</h4>
  <form className="subscribe-form">
    <input type="email" placeholder="youremail@gmail.com" required />
    {/* Меняем "Подписаться" на более активный призыв */}
    <button type="submit" className="btn-subscribe">Узнавать об акциях</button>
  </form>
  {/* Добавляем текст, который снимает страх спама */}
  <p className="no-spam-text">Никакого спама. Только купоны и скидки раз в неделю.</p>
  <div className="social-links">
    <a href="https://www.instagram.com/wvpalri?igsh=MTFqdXk4bWU3OG4yag%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="social-icon inst"><FaSquareInstagram /></a>
    <a href="https://t.me/wvpalrii" target="_blank" rel="noreferrer" className="social-icon tg"><FaTelegram /></a>
    <a href="" target="_blank" rel="noreferrer" className="social-icon yt "><FaSquareWhatsapp /></a>
  </div>
</div>

        {/* Юридическая информация */}
        <div className="footer-links">
          <h3>Информация</h3>
          <ul>
           <li><Link to="/about-us">О нас</Link></li>
          <li><Link to="/faq">Вопросы и ответы</Link></li>
          <li><Link to="/support">Помощь и поддержка</Link></li>
          <li><Link to="/all-reviews">Отзывы о нас</Link></li>
          </ul>
        </div>

        {/* Важные ссылки */}
        <div className="footer-links">
          <h3>Меню сайта</h3>
          <ul>
           <li><Link to="/signup-partner">Стать партнером</Link></li>
    <li><Link to="/signup-courier">Стать курьером</Link></li>
            <li><a href="#">Бизнес-аккаунт</a></li>
            <li><Link to="/about">О нас</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>© 2026 Order¥ Delivery. Все права защищены.</p>
          <div className="payment-methods">
            {/* Иконки платежных систем */}
            <span>VISA</span>
            <span>MasterCard</span>
            <span>Элкарт</span>
            <span className="mbank-tag">M-Bank</span>
          </div>
          <div className="footer-bottom-links">
            <a href="#">Условия</a>
            <a href="#">Цены</a>
            <a href="#">Карта сайта</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;