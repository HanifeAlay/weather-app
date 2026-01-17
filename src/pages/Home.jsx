import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchWeather } from '../redux/weatherSlice';
import Header from '../components/Header'
import CitySelect from '../components/CitySelect'
import TodayCard from '../components/TodayCard';
import WeekCard from '../components/WeekCard';

function Home() {
  const dispatch = useDispatch();

  // Reduxtan state çekiyourz 
  const { selectedCity, current, daily, loading, error } = useSelector ((state) => state.weather);

  // sayfa ilk açılınca veriyi çek 
  useEffect(() => {
    if(!selectedCity) return;
    dispatch(fetchWeather(selectedCity));
  }, [dispatch, selectedCity]);

  return (
    <div className='container'>
      <Header/>

      <CitySelect/>


      {loading && <p style={{ marginTop: 12}}>Yükleniyor...</p>}
      {error && <p style={{ marginTop: 12, color: "crimson" }}>{error}</p>}

      {!loading && !error && current && daily && (
        <>
          <TodayCard/>
          <WeekCard/>
        </>
      )}
    </div>
  );
}

export default Home
