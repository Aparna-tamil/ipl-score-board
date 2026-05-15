import React, { createContext, useContext, useState, useEffect } from 'react'
import { getAllMatchesData } from '../hooks/getAllMatchesData';
import { getCurrentMatchesData } from '../hooks/getCurrentMatchesData';

const DEFAULT_CONTEXT = {
    allMatches: [],
    currentMatches: [],
    loading: true,
    error: null,
    refreshCurrentMatches: () => {}
}

export const CricketScoreContext = createContext(DEFAULT_CONTEXT);

export const useCricketScore = () => {
  const context = useContext(CricketScoreContext);
  if (!context) {
    throw new Error('useCricketScore must be used within CricketScoreProvider');
  }
  return context;
};

const CricketScoreProvider = ({ children }) => {
  const [allMatches, setAllMatches] = useState([]);
  const [currentMatches, setCurrentMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);

        const [allMatchesData, currentMatchesData] = await Promise.all([
          getAllMatchesData(),
          getCurrentMatchesData()
        ]);

        setAllMatches(allMatchesData);
        setCurrentMatches(currentMatchesData);
        console.log('currentMatchesData',currentMatchesData)
        console.log('allMatchesData',allMatchesData)
      } catch (err) {

        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  // Manual refresh for "Get Live Score" button
  const refreshCurrentMatches = async () => {
    try {

      const currentMatchesData = await getCurrentMatchesData();
      setCurrentMatches(currentMatchesData);
      return currentMatchesData;
    } catch (err) {

      setError(err.message);
      throw err;
    }
  };
3
  const value = {
    allMatches,
    currentMatches,
    loading,
    error,
    refreshCurrentMatches
  };

  return (
    <CricketScoreContext.Provider value={value}>
      {children}
    </CricketScoreContext.Provider>
  )
}

export default CricketScoreProvider
