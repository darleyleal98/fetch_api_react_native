import axios from "axios";
import { Root } from "../utils/WeatherData";

const API_KEY = '590723ffc9cf40d9a7f110653250911';
const BASE_URL = 'https://api.weatherapi.com/v1';

export const getCurrentWeather = async (): Promise<Root> => {
    try {
        const response = await axios.get<Root>(`${BASE_URL}/current.json`, {
            params: {
                key: API_KEY,
                q: 'Curitiba',
                lang: 'pt'
            }
        })
        return response.data;
    } catch(e: any) {
        console.log('Error in fetch data from API', e)
        throw e;
    }
}