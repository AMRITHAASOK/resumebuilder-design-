import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepButton from '@mui/material/StepButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { Stack } from '@mui/system';
import { TiDeleteOutline } from "react-icons/ti";
import { duration } from '@mui/material';
import { addResumeAPI } from '../services/allAPIs';

const steps = ['Basic Information', 'Contact Details', 'Education details', 'Work Experience', 'Skills', 'Review & Submit'];

function Steps({formData,setFormData}) {
console.log(formData);

  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState({});

  const totalSteps = () => {
    return steps.length;
  };

  const completedSteps = () => {
    return Object.keys(completed).length;
  };
  const isLastStep = () => {
    return activeStep === totalSteps() - 1;
  };

  const allStepsCompleted = () => {
    return completedSteps() === totalSteps();
  };
  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? // It's the last step, but not all steps have been completed,
        // find the first step that has been completed
        steps.findIndex((step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };
  const handleStep = (step) => () => {
    setActiveStep(step);
  };

  const handleComplete = () => {
    setCompleted({
      ...completed,
      [activeStep]: true,
    });
    handleNext();
  };
  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  const renderStepContent = (steps) => {
    switch (steps) {

      case 1: return (
        <Box>

          <Typography variant='h4' component={'div'}>
            Personal Details
          </Typography>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }} >
      
            <TextField onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,fullName:e.target.value}})} id="outlined-basic" label="Full Name" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,jobTitle:e.target.value}})}  id="outlined-basic" label="Job Title" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,location:e.target.value}})} id="outlined-basic" label="Location" variant="outlined" />
          </Stack>
        </Box>
      )
      case 2: return (
        <Box>

          <Typography variant='h4' component={'div'}>
            Contact Details
          </Typography>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }} >
            <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,email:e.target.value}})} id="outlined-basic" label="Email" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,phoneNumber:e.target.value}})} id="outlined-basic" label="Phone Number" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,github:e.target.value}})} id="outlined-basic" label="Github Link" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,linkedIn:e.target.value}})} id="outlined-basic" label="LinkedIn Link" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,portfolio:e.target.value}})} id="outlined-basic" label="Portfolio Link" variant="outlined" />
          </Stack>
        </Box>
      )
      case 3: return (
        <Box>

          <Typography variant='h4' component={'div'}>
            Education Details
          </Typography>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }} >
            <TextField onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,course:e.target.value}})} id="outlined-basic" label="Course Name" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,college:e.target.value}})}  id="outlined-basic" label="College" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,university:e.target.value}})}  id="outlined-basic" label="University" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,year:e.target.value}})}  id="outlined-basic" label="Year of Passout" variant="outlined" />
          </Stack>
        </Box>
      )
      case 4: return (
        <Box>

          <Typography variant='h4' component={'div'}>
            Professional Details
          </Typography>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }} >
            <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,job:e.target.value}})}  id="outlined-basic" label="Job or Internship" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,company:e.target.value}})}   id="outlined-basic" label="Company name" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,location:e.target.value}})}   id="outlined-basic" label="Location" variant="outlined" />
            <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,duration:e.target.value}})}   id="outlined-basic" label="Duration" variant="outlined" />
          </Stack>
        </Box>
      )
      case 5: return (
        <Box>

          <Typography variant='h4' component={'div'}>
            Skills
          </Typography>
          <Stack direction="row" spacing={2} sx={{ padding: '20px' }} >
            <TextField id="outlined-basic" label="Add Skill" variant="outlined" />
            <Button>ADD</Button>

          </Stack>
          <Typography variant='h6' component={'div'}>
            Suggestions :
          </Typography>
          <Stack direction="row" spacing={2} sx={{ padding: '20px' }} >

            <Button variant='contained'>React </Button>
            <Button variant='contained'>Angular</Button>
            <Button variant='contained'>Next JS</Button>
            <Button variant='contained'>Node JS</Button>
            <Button variant='contained'>Express</Button>

          </Stack>
          <Typography variant='h6' component={'div'}>
            Added Skill :
          </Typography>
          <Stack direction="row" spacing={2} sx={{ padding: '20px' }} >

            <Button >React  <TiDeleteOutline className='text-danger fs-2' /> </Button>
            <Button >Angular  <TiDeleteOutline className='text-danger fs-2' /></Button>
            <Button >Next JS  <TiDeleteOutline className='text-danger fs-2' /></Button>
            <Button >Node JS  <TiDeleteOutline className='text-danger fs-2' /></Button>
            <Button >Express  <TiDeleteOutline className='text-danger fs-2' /></Button>

          </Stack>
        </Box>
      )
      case 6: return (
        <Box>

          <Typography variant='h4' component={'div'}>
            Professional Summary
          </Typography>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }} >
            <TextField
            onChange={(e)=>setFormData({...formData,summary:e.target.value})}  
              id="outlined-multiline-static"
              label="Multiline"
              multiline
              rows={4}
              defaultValue="A Full Stack Engineer is a software developer who works across both the frontend (user interface) and backend (server, database, APIs) of applications. They design and build responsive web interfaces, manage server-side logic, and connect applications to databases and cloud platforms. Their role requires strong knowledge of frameworks like React, Next.js, Angular for the frontend, and Node.js/Express for the backend, along with database systems such as MongoDB or SQL. They also handle deployment on platforms like Vercel, Netlify, or Google Cloud, ensure secure API communication, and debug issues across the stack. In short, a Full Stack Engineer bridges the gap between design and functionality, delivering complete, scalable, and efficient applications."
            />      </Stack>
        </Box>
      )

      default: return (
        'Null'
      )


    }
  }

  const handleAddResume=async()=>{
      try{
            const response = await addResumeAPI(formData)
            console.log(response);
            
      }
      catch(err){
        console.log(err);
        
      }
  }

  return (
    <div>
      <Box sx={{ width: '100%' }}>
        <Stepper nonLinear activeStep={activeStep}>
          {steps.map((label, index) => (
            <Step key={label} completed={completed[index]}>
              <StepButton color="inherit" onClick={handleStep(index)}>
                {label}
              </StepButton>
            </Step>
          ))}
        </Stepper>
        <div>
          {allStepsCompleted() ? (
            <React.Fragment>
              <Typography sx={{ mt: 2, mb: 1 }}>
                All steps completed - you&apos;re finished
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                <Box sx={{ flex: '1 1 auto' }} />
                <Button onClick={handleReset}>Reset</Button>
              </Box>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <div sx={{ mt: 2, mb: 1, py: 1 }}>
                {
                  renderStepContent(activeStep + 1)
                }
                {/* Step {activeStep + 1} resume */}
              </div>
              <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                <Button
                  color="inherit"
                  disabled={activeStep === 0}
                  onClick={handleBack}
                  sx={{ mr: 1 }}
                >
                  Back
                </Button>
                <Box sx={{ flex: '1 1 auto' }} />

                {activeStep !== steps.length &&
                  (completed[activeStep] ? (
                    <Typography variant="caption" sx={{ display: 'inline-block' }}>
                      Step {activeStep + 1} already completed
                    </Typography>
                  ) : (
                    <div >
                      {activeStep === steps.length - 1
                        ? <Button onClick={handleAddResume} sx={{ mr: 1 }}>
                          Finish
                        </Button>
                        : <Button onClick={handleNext} sx={{ mr: 1 }}>
                          Next
                        </Button>}
                    </div>
                  ))}
              </Box>
            </React.Fragment>
          )}
        </div>
      </Box>
    </div>
  )
}

export default Steps
