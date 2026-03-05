import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Typography } from '@mui/material';
function Preview() {
  return (
    <div>
      <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 600,
          height: 600,
        },
      }}
    >
 
      <Paper elevation={3} >
        <Typography variant='h4'>
              Amritha
        </Typography>
      </Paper>

    </Box>
    </div>
  )
}

export default Preview
