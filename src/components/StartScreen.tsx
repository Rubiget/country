import React from "react";
import { Logo } from "./UI/Logo";
import "../styles/start.css";

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="start-screen">
      {/* Фоновая анимация (градиентные пятна) */}
      <div className="bg-glow bg-glow-red"></div>
      <div className="bg-glow bg-glow-white"></div>

      <div className="start-content">
        {/* Логотип и Название */}
        <div className="start-logo-container">
          <Logo width={80} height={80} />
          <h1 className="start-title">World Ruler</h1>
          <p className="start-subtitle">Глобальная стратегия нового поколения</p>
        </div>

        {/* Кнопки меню */}
        <div className="start-menu">
          <button className="menu-btn primary" onClick={onStart}>
            Играть
          </button>
          <button className="menu-btn" onClick={() => alert("Настройки в разработке")}>
            Настройки
          </button>
          <button className="menu-btn" onClick={() => alert("Выход...")}>
            Выход
          </button>
        </div>
      </div>

      {/* Подвал */}
      <div className="start-footer">
        <span>v0.1.0 Alpha</span>
        <span>2026</span>
      </div>
    </div>
  );
};