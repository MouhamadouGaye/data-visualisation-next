// utils/api.ts

const BASE_URL = 'https://api.worldbank.org/v2';

// Define interfaces for the types we are working with
interface Country {
  id: string;
  name: string;
}

interface IndicatorData {
  indicator: { value: string };
  country: { id: string; value: string };
  date: string;
  value: number | null;
}

// Fetch indicator data by country and indicator code
export async function fetchIndicatorData(countryCode: string, indicatorCode: string): Promise<IndicatorData | null> {
  const url = `${BASE_URL}/country/${countryCode}/indicator/${indicatorCode}?format=json&per_page=1`;
  const response = await fetch(url);
  const data = await response.json();
  return data[1] ? data[1][0] as IndicatorData : null;
}

// Search countries by name
export async function searchCountry(query: string): Promise<Country[]> {
  const url = `${BASE_URL}/country?format=json&per_page=10&name=${query}`;
  const response = await fetch(url);
  const data = await response.json();
  return data[1] ? data[1] as Country[] : [];
}

// utils/api.ts

// const BASE_URL = 'https://api.worldbank.org/v2';

// interface Country {
//   id: string;
//   name: string;
// }

// interface IndicatorData {
//   indicator: { value: string };
//   country: { id: string; value: string };
//   date: string;
//   value: number | null;
// }

// // Fetch countries by query (name or code)
// export async function searchCountry(query: string): Promise<Country[]> {
//   const url = `${BASE_URL}/country?format=json&per_page=10&name=${query}`;
//   const response = await fetch(url);
//   const data = await response.json();
//   return data[1] ? data[1] as Country[] : [];
// }
