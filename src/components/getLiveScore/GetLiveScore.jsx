import { Button , Box} from '@mui/material'
import React from 'react'

const GetLiveScore = ({handleGetLiveScore}) => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
        <Button 
          variant='contained'
          onClick={handleGetLiveScore}
          sx={{
            borderRadius: '50px',
            padding: '12px 40px',
            fontSize: '16px',
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #FFD700 30%, #FFA500 90%)',
            boxShadow: '0 4px 15px rgba(255, 215, 0, 0.4)',
            color: '#004A99',
            textTransform: 'none',
            transition: 'all 0.3s ease',
            '&:hover': {
              background: 'linear-gradient(45deg, #FFC700 30%, #FF9500 90%)',
              boxShadow: '0 6px 20px rgba(255, 215, 0, 0.6)',
              transform: 'translateY(-3px)',
            },
            '&:active': {
              transform: 'translateY(0)',
            }
          }}
        >
          🔄 Get Live Score
        </Button>
    </Box>
  )
}

export default GetLiveScore
