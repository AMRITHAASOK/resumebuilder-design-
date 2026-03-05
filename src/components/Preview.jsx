import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

function Preview() {
  return (
    <div>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 650,
            height: 700,
          },
        }}
      >

        <Paper elevation={24} >
          <Typography variant="h4" align='center' marginTop={'50px'} component="h2">
            Full Name
          </Typography>
          <Typography variant="body1" align='center' component="h2">
            Title
          </Typography>
          <Typography variant="body1" align='center' component="h2">
            Phone Number | email | Location
          </Typography>
          <Typography variant="body1" align='center' component="h2">
            <a href="">Github</a> | <a href="">LinkedIn</a> | <a href="">Portfolio</a>
          </Typography>
          <Divider sx={{margin:'10px'}}>Summary</Divider>

          <Divider sx={{margin:'10px'}}>Education</Divider>
          <Typography variant="h5" align='center' component="h2">
            Course
          </Typography>
          <Typography variant="body1" align='center' component="h2">
            College | University | Year of Passout
          </Typography>
          <Divider sx={{margin:'10px'}}>Professional Experience</Divider>
          <Typography variant="h5" align='center' component="h2">
            Job Title
          </Typography>
          <Typography variant="body1" align='center' component="h2">
            Company | Location | Duration
          </Typography>
          <Divider sx={{margin:'10px'}}>Skills</Divider>

          <Stack direction='row' justifyContent={'space-evenly'} flexWrap={'wrap'}>
            <Button variant="contained" >React</Button>
            <Button variant="contained" >React</Button>

          </Stack>

        </Paper>

      </Box>
    </div>
  )
}

export default Preview
