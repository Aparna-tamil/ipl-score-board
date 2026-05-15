import { format } from "date-fns";

export const getHighQualityImage = (imageUrl) => {
    if (!imageUrl) return '/placeholder.png';
    return imageUrl.replace(/w=\d+/, 'w=1000');
  };

 export const formatDateWithOrdinal = (dateString) => {
      return dateString && format(new Date(dateString), 'EEEE do yyyy') || '';
    };

export const getTeamShortName = (teamName) => {
  if (!teamName) return '';
  const match = teamName.match(/\[(.*?)\]/);
  const result = match ? match[1] : null;
  return result || teamName;
}