import React from "react";
import { Logo } from "./Logo";
import { playerCountryStats } from "../../game/countryStats";
import "../../styles/ui.css";

export const TopBar: React.FC = () => {
  return (
    <div className="topbar" style={{ justifyContent: "space-between" }}>
      {/* Левая часть: Лого + Название */}
      <div className="topbar-logo">
        <div className="topbar-logo-icon">
          <Logo />
        </div>
        <span>World Ruler</span>
      </div>

      {/* Правая часть: Статы */}
      <div className="stats-container">
        <div className="stat-block">
          <span className="stat-label-mini">Бюджет</span>
          <span className="stat-value-mini accent">{playerCountryStats.budget}</span>
        </div>
        <div className="stat-block">
          <span className="stat-label-mini">ВВП</span>
          <span className="stat-value-mini">{playerCountryStats.gdp}</span>
        </div>
        <div className="stat-block">
          <span className="stat-label-mini">Сила армии</span>
          <span className="stat-value-mini">{playerCountryStats.armyPower}</span>
        </div>
        <div className="stat-block">
          <span className="stat-label-mini">Технологии</span>
          <span className="stat-value-mini">{playerCountryStats.techLevel}</span>
        </div>
        <div className="stat-block">
          <span className="stat-label-mini">Население</span>
          <span className="stat-value-mini">{playerCountryStats.population}</span>
        </div>
        <div className="stat-block">
          <span className="stat-label-mini">Площадь</span>
          <span className="stat-value-mini">{playerCountryStats.area}</span>
        </div>
      </div>
    </div>
  );
};