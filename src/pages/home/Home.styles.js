export const styles = {
  loadingContainer: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #4A90E2 0%, #5BA3E8 50%, #FFD700 100%)',
  },
  
  loadingSpinner: {
    color: '#FFD700'
  },

  mainContainer: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #4A90E2 0%, #5BA3E8 35%, #7EC8E3 65%, #FFD700 100%)',
    backgroundAttachment: 'fixed',
    paddingBottom: '20px',
    fontFamily: "'Poppins', sans-serif"
  },

  headerContainer: {
    padding: "40px 20px 20px",
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(15px)',
    borderBottom: '3px solid rgba(255, 215, 0, 0.3)',
    marginBottom: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
  },

  mainTitle: {
    fontFamily: "'Playfair Display', serif",
    fontWeight: 900,
    color: '#ffffff',
    textShadow: '3px 3px 12px rgba(0,0,0,0.6), 0 0 25px rgba(255,215,0,0.5)',
    letterSpacing: '3px',
    marginBottom: '10px',
    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' }
  },

  subtitle: {
    fontFamily: "'Poppins', sans-serif",
    color: '#ffffff',
    fontWeight: '600',
    textShadow: '0 2px 10px rgba(0, 74, 153, 0.8)',
    letterSpacing: '2px',
    fontSize: { xs: '1rem', sm: '1.25rem' }
  },

  filterContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingX: '20px',
    gap: '20px',
    flexWrap: 'wrap'
  },

  filterButtonContainer: {
    flex: 1,
    display: 'flex',
    justifyContent: { xs: 'center', md: 'center' }
  },

  toggleButtonGroup: {
    background: 'rgba(255, 255, 255, 0.9)',
    borderRadius: '50px',
    padding: '4px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },

  toggleButtonBase: {
    borderRadius: '50px',
    padding: '10px 30px',
    fontWeight: 'bold',
    fontFamily: "'Poppins', sans-serif",
    border: 'none',
    color: '#555',
  },

  toggleButtonAll: {
    '&.Mui-selected': {
      background: 'linear-gradient(45deg, #6A1B9A, #9C27B0)',
      color: 'white',
      '&:hover': {
        background: 'linear-gradient(45deg, #4A148C, #7B1FA2)',
      }
    },
    '&:hover': {
      background: 'rgba(156, 39, 176, 0.1)',
    }
  },

  toggleButtonCurrent: {
    '&.Mui-selected': {
      background: 'linear-gradient(45deg, #6A1B9A, #9C27B0)',
      color: 'white',
      '&:hover': {
        background: 'linear-gradient(45deg, #4A148C, #7B1FA2)',
      }
    },
    '&:hover': {
      background: 'rgba(156, 39, 176, 0.1)',
    }
  },

  toggleButtonUpcoming: {
    '&.Mui-selected': {
      background: 'linear-gradient(45deg, #6A1B9A, #9C27B0)',
      color: 'white',
      '&:hover': {
        background: 'linear-gradient(45deg, #4A148C, #7B1FA2)',
      }
    },
    '&:hover': {
      background: 'rgba(156, 39, 176, 0.1)',
    }
  },

  liveScoreButtonContainer: {
    display: 'flex',
    justifyContent: { xs: 'center', md: 'flex-end' }
  },

  upcomingContainer: {
    padding: '0 20px',
    maxWidth: '1600px',
    margin: '0 auto'
  }
};
