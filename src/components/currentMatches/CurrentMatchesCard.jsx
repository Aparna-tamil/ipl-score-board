import { Card, Box,CardActionArea, CardMedia,CardContent,Typography, CardActions, Button } from '@mui/material'
import React from 'react'
import { format } from 'date-fns'
import { formatDateWithOrdinal, getHighQualityImage } from '../../utils/util';
import { styles } from './CurrentMatchesCard.styles';

const CurrentMatches = ({ matches = [] }) => {

  const getOrderedTeamInfo = (match) => {
    if (!match.teams || !match.teamInfo) return match.teamInfo || [];
    
    return match.teams.map(teamName => 
      match.teamInfo.find(info => info.name === teamName)
    ).filter(Boolean);
  };

  return (
    <div style={styles.gridContainer}>
        {matches && matches.length > 0 ? matches.map((match)=>{
          const orderedTeamInfo = getOrderedTeamInfo(match);
          
          return (
    <Card key={match.id} sx={styles.matchCard}>
      <CardActionArea>
        <div style={styles.imageContainer}>
        <CardMedia
          component="img"
          image={getHighQualityImage(orderedTeamInfo?.[0]?.img)}
          alt={orderedTeamInfo?.[0]?.name || 'Team 1'}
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
          image={getHighQualityImage(orderedTeamInfo?.[1]?.img)}
          alt={orderedTeamInfo?.[1]?.name || 'Team 2'}
          sx={styles.teamImage}
        />
        </div>
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={styles.matchTitle}>
               {orderedTeamInfo?.[0]?.shortname} vs {orderedTeamInfo?.[1]?.shortname}
          </Typography>
          <Typography variant="body2" sx={styles.matchName}>
            {match.name} 
          </Typography>
          <Typography variant="body2" sx={styles.ongoingText}>
            {match.matchStarted && !match.matchEnded && 'Match is ongoing'} 
          </Typography>
         <Typography variant="body2" sx={styles.dateText}>
             { match.date && formatDateWithOrdinal(match.date)} 
          </Typography>
           <Typography variant="body2" sx={styles.venueText}>
            Venue: {match.venue} 
          </Typography>
          <Typography variant="body1" color='success' sx={styles.statusText}>
            {match.status}
          </Typography>
          {match.score &&  match.score.length > 0 &&    
          <Box sx={styles.scoreContainer}>
            <h2>Score details</h2>
          <Typography variant="body2" sx={styles.scoreText}>
            {orderedTeamInfo?.[0]?.shortname} - {match.score[0]?.r}-{match.score[0]?.w} ({match.score[0]?.o})
          </Typography>
          {match.score[1] ?    <Typography variant="body2" sx={styles.scoreText}>
            {orderedTeamInfo?.[1]?.shortname} - {match.score[1]?.r}-{match.score[1]?.w} ({match.score[1]?.o})
          </Typography>  : <Typography variant="body2" sx={styles.scoreText}>Yet to bat</Typography>}
          </Box>}
        </CardContent>
      </CardActionArea>
    </Card>
          )}) : <Typography variant="body2" sx={styles.loadingText}>Loading...</Typography>
        }
  
    </div>
  )
}

export default CurrentMatches
