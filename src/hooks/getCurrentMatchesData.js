import { CURRENT_MATCHES_API_URL, IPL_2026_SERIES_ID } from "../config";


export const getCurrentMatchesData = async () => {
    try {
        const response = await fetch(CURRENT_MATCHES_API_URL);
        const data = await response.json();
         console.log('Fetched IPL match data:', data);
         const iplSeriesMatches = data.data.filter(match => match.series_id === IPL_2026_SERIES_ID);
           return iplSeriesMatches;
    }   catch (error) { 
        console.error('Error fetching IPL match data:', error);
        return [];
    }
}