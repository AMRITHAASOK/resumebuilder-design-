import { Box, Stack } from '@mui/material'
import React from 'react'
import Steps from './Steps'
import Preview from './Preview'

function Forms() {
  return (
    <div>

      <Stack direction="row" spacing={4}  sx={{   justifyContent: "space-around",   alignItems: "center", padding:'80px 10px'}} >
        <Box>
          <Steps />
        </Box>
        <Box>
          <Preview />
        </Box>
      </Stack>

    </div>
  )
}

export default Forms
