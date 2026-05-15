export const styles = {
  container: {
    marginBottom: '40px'
  },

  headerTitle: {
    fontFamily: "'Playfair Display', serif",
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: '20px',
    textAlign: 'center',
    textShadow: '3px 3px 10px rgba(0,0,0,0.5)',
    fontSize: { xs: '1.75rem', sm: '2.25rem' },
    background: 'rgba(25, 118, 210, 0.2)',
    padding: '15px',
    borderRadius: '12px',
    border: '2px solid rgba(255, 255, 255, 0.3)'
  },

  divider: {
    marginBottom: '20px',
    borderColor: 'rgba(74, 144, 226, 0.3)',
    borderWidth: '2px'
  },

  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
    gap: '20px',
    padding: '10px'
  },

  matchCard: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    margin: '10px',
    transition: 'transform 0.2s, box-shadow 0.2s',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
    }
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
    fontFamily: "'Poppins', sans-serif",
    fontWeight: 'bold',
    color: '#004A99',
    textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
    minWidth: '55px',
    textAlign: 'center'
  },

  matchTitle: {
    fontFamily: "'Poppins', sans-serif",
    color: 'text.primary',
    fontWeight: 'bold',
    textAlign: 'center'
  },

  dateText: {
    fontFamily: "'Poppins', sans-serif",
    color: 'text.success',
    paddingTop: '8px',
    fontWeight: 'bold'
  },

  statusText: {
    fontFamily: "'Poppins', sans-serif",
    paddingTop: '8px',
    fontWeight: 'bold'
  },

  noMatchesText: {
    fontFamily: "'Poppins', sans-serif",
    color: '#ffffff',
    textAlign: 'center',
    padding: '40px'
  }
};
