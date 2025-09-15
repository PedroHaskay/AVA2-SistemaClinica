const axios = require('axios');
const apiKey = process.env.OPENWEATHER_API_KEY || '';

async function getCoordsByCity(city, uf) {
  const q = `${city},${uf},BR`;
  const { data } = await axios.get('http://api.openweathermap.org/geo/1.0/direct', {
    params: { q, limit: 1, appid: apiKey }
  });
  if (!Array.isArray(data) || !data.length) throw new Error('Cidade não encontrada');
  return data[0]; // { lat, lon }
}

exports.isRainingNow = async (city, uf) => {
  if (!apiKey) return false;
  const coord = await getCoordsByCity(city, uf);
  const { data } = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
    params: { lat: coord.lat, lon: coord.lon, appid: apiKey, units: 'metric', lang: 'pt_br' }
  });
  const weather = data.weather || [];
  return weather.some(w => (w.main || '').toLowerCase().includes('rain') || (w.description || '').toLowerCase().includes('chuva'));
};

exports.isRainingOnDate = async (city, uf, date) => {
  // fallback simples: usa previsão atual se não implementar forecast por data
  try {
    return await exports.isRainingNow(city, uf);
  } catch {
    return false;
  }
};
