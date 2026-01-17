# 🌤️ Weather App (Redux)

Bu proje, Patika.dev kapsamında geliştirilen **Intermediate seviye Weather App** çalışmasıdır.  
Uygulama, seçilen şehre göre **gerçek zamanlı hava durumu verilerini** gösterir ve **Redux Toolkit** kullanılarak state yönetimi yapılır.

---

## 🎯 Projenin Amacı

- Redux Toolkit kullanımını pekiştirmek
- Asenkron API çağrılarını (`createAsyncThunk`) öğrenmek
- Gerçek API verileriyle çalışan bir uygulama geliştirmek
- Component – Redux – UI zincirini doğru kurmak

---

## 🛠️ Kullanılan Teknolojiler

- React
- Redux Toolkit
- React Redux
- Open-Meteo API
- CSS (Flexbox)

---

## 📌 Uygulama Özellikleri

- Varsayılan olarak seçili şehir için hava durumu gösterilir
- Dropdown üzerinden şehir seçimi yapılabilir
- Seçilen şehir değiştiğinde veriler otomatik güncellenir
- Güncel hava durumu (bugün)
- 7 günlük hava durumu tahmini
- Yükleniyor ve hata durumları kullanıcıya gösterilir
- Modern ve sade bir arayüz

---

## 🌍 Kullanılan API

- **Geocoding API** (şehir → koordinat)
- **Open-Meteo Forecast API** (hava durumu)

API verileri tamamen gerçeği yansıtmaktadır.

---

## 🧠 Redux Yapısı

- `weatherSlice`
  - `selectedCity`
  - `cityList`
  - `current`
  - `daily`
  - `loading`
  - `error`

Asenkron işlemler `createAsyncThunk` ile yönetilmiştir.

---

## 🚀 Kurulum ve Çalıştırma

```bash
npm install
npm run dev