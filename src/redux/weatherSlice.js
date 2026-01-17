import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


// Dropdown için şehir listesi
export const cities = [
    "Istanbul",
    "Ankara",
    "Izmir",
    "Bursa",
    "Antalya",
    "Adana",
    "Konya",
    "Kayseri",
    "Trabzon",
    "Gaziantep",
    "Kocaeli",
    "Sakarya",
    "Eskişehir",
    "Urfa",
];
// Şehir adına koorddinate çeviren fonksiyon
async function geocodeCity(city) {
     const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    city
  )}&count=1&language=tr`;

  // fetch API den veri çekme 
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Şehir bulunamadı (geocoding).");
  }
  const data = await res.json();

  // Soonuç donmediyse
  if (!data.results || data.results.length === 0){
    throw new Error("Şehir bulunamadı.");
  }

  // ilk sonuç 
  const r = data.results[0];
  return {
    latitude: r.latitude,
    longitude: r.longitude,
    name: r.name
  };
} 
/* Koordinatla hava durumu çeken fonksiyon (Forecast)
   - daily: 7 günlük veriler (max/min sıcaklık, weathercode vs.)
   - current_weather: "şu an" sıcaklık, rüzgar gibi bilgiler
   - timezone=auto: kullanıcıya uygun saat dilimiyle döndürür
*/
async function fetchForecast({ latitude, longitude }) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weathercode,temperature_2m_max,temperature_2m_min&current_weather=true&timezone=auto`;

    const res = await fetch(url);

    if (!res.ok) {
        throw new Error("Hava durumu verisi alınamadı.");
    }
    return await res.json();
}

/*  Async Thunk: API çağrısını Redux içinde yönetmek
   - createAsyncThunk bize otomatik 3 durum üretir:
     1) pending   -> istek başladı (loading=true)
     2) fulfilled -> istek başarılı (veriyi state’e yaz)
     3) rejected  -> istek hata verdi (error yaz)

   - Parametre olarak city alıyoruz: fetchWeather("Istanbul") gibi
*/
export const fetchWeather = createAsyncThunk (
    "weather/fetchWeather",
    async ( city, { rejectWihtValue }) => {
        try {
            const geo = await geocodeCity(city);

            const forecast = await fetchForecast(geo);

            return {
                city: geo.name,
                latitude: geo.latitude,
                longitude: geo.longitude,
                current: forecast.current_weather,
                daily: forecast.daily,
            };
        } catch (err) {
            return rejectWihtValue(err.message || "Bir hata oluştu");
        }
    }
);
/* initialState: uygulama ilk açıldığında state’in başlangıç hali
   Burada şu soruları sor:
   - UI hangi bilgileri gösterecek?
   - Kullanıcı hangi seçimleri yapacak?
   - Loading ve error olacak mı?

   Bizim state’imiz:
   - selectedCity: seçili şehir
   - cityList: dropdown listesi
   - current: bugün/şu an verileri
   - daily: 7 gün verisi
   - loading & error: kullanıcıya durum göstermek için
*/
const initialState = {
    selectedCity: "Istanbul",
    cityList: cities,
    current: null,
    daily: null,
    loading: false,
    error: "",
};

const weatherSlice = createSlice ({
    name: "weather",
    initialState,
    reducers: {
        setSelectedCity: (state, action) => {
            state.selectedCity = action.payload;
            state.error = "";
        },
    },

    extraReducers: (builder) => {
        builder 
        // aPI çağrısı başlat
        .addCase(fetchWeather.pending, (state) => {
            state.loading = true;
            state.error = "";
        })

        //API başarılı gelen verileri state yaz 
        .addCase(fetchWeather.fulfilled, (state, action) => {
            state.loading = false;

            // action.payload thunk return ettiğimiz obje
            state.current = action.payload.current;
            state.daily = action.payload.daily;
        })
        // API başarısızsa
        .addCase(fetchWeather.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload || "Bir hata oluştu.";
        });
    },
});

export const {  setSelectedCity } = weatherSlice.actions;
export default weatherSlice.reducer;

