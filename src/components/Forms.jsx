import { Box, Stack } from '@mui/material'
import React, { useState } from 'react'
import Steps from './Steps'
import Preview from './Preview'

function Forms() {

    const [formData,setFormData]= useState({
      personalDetails:{
        fullName:"",
        jobTitle:"",
        location:""
      },
      contactDetails:{
        email:"",
        phoneNumber:"",
        github:"",
        linkedIn:"",
        portfolio:""
      },
      educationDetails:{
        course:"",
        college:"",
        university:"",
        year:""
      },
      professionalDetails:{
        job:"",
        company:"",
        location:"",
        duration:""
      },
      skill:[],
      summary:""
    })

  return (
    <div>

      <Stack direction="row" spacing={4}  sx={{   justifyContent: "space-around",   alignItems: "center", padding:'80px 10px'}} >
        <Box>
          <Steps  formData={formData} setFormData={setFormData} />
        </Box>
        <Box>
          <Preview />
        </Box>
      </Stack>

    </div>
  )
}

export default Forms
