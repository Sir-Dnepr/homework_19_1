"use strict";

// window.env = {
//    API_BASE_URL: "4e5f7ab02c1ebb78b12379e693c890ce"
// };
//
// // 4e5f7ab02c1ebb78b12379e693c890ce
// // documentation: https://openweathermap.org/api/one-call-3
// const API_CALL_URL_CONSTRUCT =
//     'https://api.openweathermap.org/data/2.5/onecall?q=Dnipro,ua&exclude={part}&appid={api_key}&mode={mode}';

const API_CALL_URL_CONSTRUCT = 'https://api.openweathermap.org/data/2.5/weather?q=Dnipro,ua&appid={api_key}&mode={mode}';

const API_KEY = 'ddc167e13cc58343da91d96a37a10574' || false;
const LAT = 48.447751;
const LON = 35.0425421;
const MODE = 'html';

const reloadWeatherElement = document.getElementsByClassName('reload-weather');

const getApiUrl = () => {
   let apiUrl = API_CALL_URL_CONSTRUCT;
   apiUrl = apiUrl.replace('{lat}', LAT);
   apiUrl = apiUrl.replace('{lon}', LON);
   apiUrl = apiUrl.replace('{api_key}', API_KEY);
   apiUrl = apiUrl.replace('{mode}', MODE);

   return apiUrl;
};

reloadWeatherElement[0].addEventListener('click',async (e) => {
   const { currentTarget } = e;
   if (!currentTarget.classList.contains('loading')) {
      currentTarget.classList.add('loading');
      await loadWidget();
      currentTarget.classList.remove('loading'); // зніметься завжди
   }
});

const loadWidget = async () => {
   const response = await fetch(getApiUrl());
   const weatherWidgetBlock = document.getElementById('weather-widget');
   weatherWidgetBlock.innerText = 'Weather loading...';
   weatherWidgetBlock.classList.remove('error-load');

   await new Promise(resolve => setTimeout(resolve, 2000));

   if (!response.ok) {
      alert(`Помилка отримання віджету погоди. Статус ${response.status}`);
      weatherWidgetBlock.innerText = 'Weather get error';
      weatherWidgetBlock.classList.add('error-load');

      return;
   }

   const responseHTML = await response.text();
   if (weatherWidgetBlock && responseHTML) {
      weatherWidgetBlock.innerHTML = responseHTML;
   }
};

document.addEventListener('DOMContentLoaded', () => {
   // init widget
   loadWidget();
});
