import { Typography, Box, ToggleButtonGroup, ToggleButton, CircularProgress, Skeleton } from "@mui/material";
import React from "react";
import CurrentMatches from "../../components/currentMatches/CurrentMatchesCard";
import GetLiveScore from "../../components/getLiveScore/GetLiveScore";
import AllMatches from "../../components/allMatches/AllMatches";
import UpcomingMatchesCard from "../../components/upcomingMatches/UpcomingMatchesCard";
import { useCricketScore } from "../CricketScoreProvider";
import { styles } from "./Home.styles";

const Home = () => {

  const { allMatches, currentMatches, loading, refreshCurrentMatches } = useCricketScore();
  
  const [filter, setFilter] = React.useState('all'); // 'all', 'current', or 'upcoming'
  
  const upcomingMatches = React.useMemo(() => {
    return allMatches.filter(match => match.ms === 'fixture');
  }, [allMatches]);

  const handleGetLiveScore = async () => {
    await refreshCurrentMatches();
  };

  const handleFilterChange = (event, newFilter) => {
    if (newFilter !== null) {
      setFilter(newFilter);
    }
  };

  if (loading) {
    return (
      <Box sx={styles.loadingContainer}>
        <CircularProgress size={60} sx={styles.loadingSpinner} />
      </Box>
    );
  }

  return (
    <Box sx={styles.mainContainer}>
      <Box sx={styles.headerContainer}>
        <Typography 
          variant="h2" 
          component="h1" 
          align="center"
          sx={styles.mainTitle}
        >
         IPL 2026 LIVE
        </Typography>
        <Typography 
          variant="h6" 
          align="center"
          sx={styles.subtitle}
        >
          Your Ultimate Cricket Scorecard ⚡
        </Typography>
      </Box>

      <Box sx={styles.filterContainer}>
        <Box sx={styles.filterButtonContainer}>
          <ToggleButtonGroup
            value={filter}
            exclusive
            onChange={handleFilterChange}
            sx={styles.toggleButtonGroup}
          >
            <ToggleButton 
              value="all"
              sx={{ ...styles.toggleButtonBase, ...styles.toggleButtonAll }}
            >
              🏆 All Matches
            </ToggleButton>
            <ToggleButton 
              value="current"
              sx={{ ...styles.toggleButtonBase, ...styles.toggleButtonCurrent }}
            >
              ⚡ Live Matches
            </ToggleButton>
            <ToggleButton 
              value="upcoming"
              sx={{ ...styles.toggleButtonBase, ...styles.toggleButtonUpcoming }}
            >
              📅 Upcoming Matches
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Box sx={styles.liveScoreButtonContainer}>
          <GetLiveScore handleGetLiveScore={handleGetLiveScore} />
        </Box>
      </Box>

      {filter === 'all' && <AllMatches allMatches={allMatches} />}
      {filter === 'current' && <CurrentMatches matches={currentMatches} />}
      {filter === 'upcoming' && (
        <Box sx={styles.upcomingContainer}>
          <UpcomingMatchesCard matches={upcomingMatches} showHeader={false} />
        </Box>
      )}
    </Box>
  );
};

export default Home;
