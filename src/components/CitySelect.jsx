import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedCity } from "../redux/weatherSlice";
import '../style/City.css'

/*
  CitySelect bileşeni:
  - Şehir listesini Redux'tan alır
  - Seçili şehri Redux'tan alır
  - Kullanıcı seçim yapınca Redux state'i günceller
*/

function CitySelect() {
  // Redux'a veri göndermek için
  const dispatch = useDispatch();

  // Redux'tan gerekli state'leri çekiyoruz
  const selectedCity = useSelector((state) => state.weather.selectedCity);
  const cityList = useSelector((state) => state.weather.cityList);

  // Kullanıcı select'te şehir değiştirdiğinde çalışır
  const handleChange = (event) => {
    const newCity = event.target.value;

    // Redux'a "seçili şehir değişti" diyoruz
    dispatch(setSelectedCity(newCity));
  };

  return (
    <div className="citySelect">
      <label className="citySelect__label">
        Şehir:
      </label>

      <select
        className="citySelect__select"
        value={selectedCity}     // 🔹 Redux'taki seçili şehir
        onChange={handleChange} // 🔹 Değişince Redux'a yaz
      >
        {cityList.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CitySelect;
