import React from "react";
import { useSelector } from "react-redux";
import "../style/Week.css";

function WeekCard() {
  const { daily } = useSelector((state) => state.weather);

  // veri gelmeden render olursa hata vermesin
  if (!daily || !daily.time) return null;

  const days = daily.time.map((dateStr, idx) => {
    return {
      dateStr, // ✅ burada dateStr dedik (dataStr değil)
      code: daily.weathercode?.[idx],
      max: daily.temperature_2m_max?.[idx],
      min: daily.temperature_2m_min?.[idx],
    };
  });

  // Gün ismi TR
  const getDayNameTR = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("tr-TR", { weekday: "short" }); // Pzt, Sal, Çar...
  };

  // basit emoji/icon
  const getIcon = (code) => {
    if (code === 0) return "☀️";
    if ([1, 2].includes(code)) return "🌤️";
    if (code === 3) return "☁️";
    if ([45, 48].includes(code)) return "🌫️";
    if ([51, 53, 55, 56, 57].includes(code)) return "🌦️";
    if ([61, 63, 65, 66, 67].includes(code)) return "🌧️";
    if ([71, 73, 75, 77].includes(code)) return "❄️";
    if ([80, 81, 82].includes(code)) return "🌧️";
    if ([95, 96, 99].includes(code)) return "⛈️";
    return "🌡️";
  };

  return (
    <div className="week">
      <h3 className="week__title">7 Günlük Tahmin</h3>

      <div className="week__grid"> {/* ✅ gird değil grid */}
        {days.map((item, idx) => (
          <div className="dayCard" key={`${item.dateStr}-${idx}`}> {/* ✅ sağlam key */}
            <div className="dayCard__top">
              <span className="dayCard__day">{getDayNameTR(item.dateStr)}</span>
              <span className="dayCard__icon">{getIcon(item.code)}</span>
            </div>

            <div className="dayCard__temps">
              <span className="dayCard__max">{Math.round(item.max)}°</span>
              <span className="dayCard__min">{Math.round(item.min)}°</span>
            </div>

            <div className="dayCard__date">
              {new Date(item.dateStr).toLocaleDateString("tr-TR", {
                day: "2-digit",
                month: "2-digit",
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeekCard;