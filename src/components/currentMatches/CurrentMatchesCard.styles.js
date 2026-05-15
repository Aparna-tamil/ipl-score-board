export const styles = {
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    padding: '10px',
    maxWidth: '1600px',
    margin: '0 auto'
  },

  matchCard: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  },

  imageContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 'auto',
    padding: '10px',
    backgroundColor: '#f5f5f5'
  },

  teamImage: {
    width: '150px',
    height: '130px',
    objectFit: 'contain',
    borderRadius: '8px'
  },

  vsText: {
    fontWeight: 'bold',
    color: '#2435cd',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
    minWidth: '55px',
    textAlign: 'center'
  },

  matchTitle: {
    color: 'text.primary',
    fontWeight: 'bold',
    textAlign: 'center'
  },

  matchName: {
    color: 'text.success'
  },

  ongoingText: {
    textAlign: 'center',
    paddingTop: '10px'
  },

  dateText: {
    color: 'text.success',
    paddingTop: '8px',
    fontWeight: 'bold'
  },

  venueText: {
    color: 'text.success',
    fontWeight: 'bold',
    paddingTop: '8px'
  },

  statusText: {
    paddingTop: '8px',
    fontWeight: 'bold'
  },

  scoreContainer: {
    paddingTop: '16px'
  },

  scoreText: {
    color: 'text.secondary'
  },

  loadingText: {
    color: 'text.secondary'
  }
};
