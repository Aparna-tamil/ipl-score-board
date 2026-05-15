import { Card, Box, CardActionArea, CardContent, CardMedia, Typography, Divider } from '@mui/material'
import React from 'react'
import { formatDateWithOrdinal, getHighQualityImage, getTeamShortName } from '../../utils/util'
import { styles } from './UpcomingMatchesCard.styles'

const UpcomingMatchesCard = ({ matches = [], showHeader = true }) => {
  
  const sortedMatches = React.useMemo(() => {
    return [...matches].sort((a, b) => {
      const dateA = new Date(a.dateTimeGMT);
      const dateB = new Date(b.dateTimeGMT);
      return dateA - dateB;
    });
  }, [matches]);

  const renderMatchCard = (match) => (
    <Card key={match.id} sx={styles.matchCard}>
      <CardActionArea>
        <div style={styles.imageContainer}>
        <CardMedia
          component="img"
          image={getHighQualityImage(match.t1img)}
          alt={match.t1 || 'Team 1'}
          sx={styles.teamImage}
        />
        <Typography 
          variant="h6" 
          sx={styles.vsText}
        >
          VS
        </Typography>
        <CardMedia
          component="img"
          image={getHighQualityImage(match.t2img)}
          alt={match.t2 || 'Team 2'}
          sx={styles.teamImage}
        />
        </div>
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={styles.matchTitle}>
               {getTeamShortName(match.t1)} vs {getTeamShortName(match.t2)}
          </Typography>
   
         <Typography variant="body2" sx={styles.dateText}>
             📅 {formatDateWithOrdinal(match.dateTimeGMT)} 
          </Typography>

          <Typography variant="body1" color='success' sx={styles.statusText}>
            {match.status}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );

  if (matches.length === 0) {
    return (
      <Typography variant="h6" sx={styles.noMatchesText}>
        No upcoming matches found
      </Typography>
    );
  }

  return (
    <Box sx={styles.container}>
      {showHeader && (
        <>
          <Typography variant="h4" sx={styles.headerTitle}>
            🔜 Upcoming Matches
          </Typography>
          <Divider sx={styles.divider} />
        </>
      )}
      <div style={styles.gridContainer}>
        {sortedMatches.map(renderMatchCard)}
      </div>
    </Box>
  );
};

export default UpcomingMatchesCard;
