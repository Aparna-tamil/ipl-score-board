
import { ALL_MATCHES_API_URL, IPL_2026_SERIES } from "../config";

export const getAllMatchesData = async () => {
    try {
        const response = await fetch(ALL_MATCHES_API_URL);
        const data = await response.json();
         console.log('Fetched IPL match data:', data);
         const iplSeriesMatches = data && data.data && data.data.filter(match => match.series === IPL_2026_SERIES);
     return iplSeriesMatches;
    }   catch (error) { 
        console.error('Error fetching IPL match data:', error);
        return [];
    }
}