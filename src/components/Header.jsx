import React from "react";
import { useSelector } from "react-redux";
import "../style/Header.css";

function Header() {
  const { selectedCity, loading, error } = useSelector((state) => state.weather);

  return (
    <header className="header">
      <div className="header__left">
        <h1 className="header__title">Weather Tracker</h1>
        <p className="header__subtitle">
          {selectedCity ? `${selectedCity} için 7 günlük tahmin` : "Şehir seç"}
        </p>
      </div>

      <div className="header__right">
        {loading && <span className="header__badge">Yükleniyor…</span>}
        {!loading && error && <span className="header__badge header__badge--error">Hata</span>}
        {!loading && !error && <span className="header__badge header__badge--ok">Güncel</span>}
      </div>
    </header>
  );
}

export default Header;