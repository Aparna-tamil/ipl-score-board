import { Card, Box, CardActionArea, CardContent, CardMedia, Typography, Divider } from '@mui/material'
import React from 'react'
import { formatDateWithOrdinal, getHighQualityImage, getTeamShortName } from '../../utils/util'
import UpcomingMatchesCard from '../upcomingMatches/UpcomingMatchesCard'
import { styles } from './AllMatches.styles'

const AllMatches = ({allMatches}) => {
  const completedMatches = allMatches?.filter(match => match.ms === 'result') || [];
  const upcomingMatches = allMatches?.filter(match => match.ms === 'fixture') || [];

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
          {match.t1s && match.t2s &&    
          <Box sx={styles.scoreContainer}>
            <Typography variant="h6" sx={styles.scoreTitle}>
              📊 Score Details
            </Typography>
          <Typography variant="body2" sx={styles.scoreText}>
            {getTeamShortName(match.t1)}: {match.t1s}
          </Typography>
          <Typography variant="body2" sx={styles.scoreText}>
            {getTeamShortName(match.t2)}: {match.t2s}
          </Typography>
          </Box>}
        </CardContent>
      </CardActionArea>
    </Card>
  );

  return (
    <Box sx={styles.container}>
      {completedMatches.length > 0 && (
        <Box sx={styles.sectionContainer}>
          <Typography variant="h4" sx={styles.sectionTitle}>
            Completed Matches
          </Typography>
          <Divider sx={styles.divider} />
          <div style={styles.gridContainer}>
            {completedMatches.map(renderMatchCard)}
          </div>
        </Box>
      )}

      {upcomingMatches.length > 0 && (
        <UpcomingMatchesCard matches={upcomingMatches} showHeader={true} />
      )}

      {allMatches?.length === 0 && (
        <Typography variant="h6" sx={styles.noMatchesText}>
          No matches found
        </Typography>
      )}
    </Box>
  )
}

export default AllMatches