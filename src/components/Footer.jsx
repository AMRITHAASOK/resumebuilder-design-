import * as React from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'

import { ThemeProvider } from '@mui/material/styles'
import darkBlueTheme from './theme.jsx' 
import { FaFileInvoice } from "react-icons/fa";
import Stack from '@mui/material/Stack'

function Footer() {
     const [auth, setAuth] = React.useState(true)
    
    
      const handleMenu = (event) => {
        setAnchorEl(event.currentTarget)
      }
    
  return (
    <div>
        <ThemeProvider theme={darkBlueTheme}>
        <Box sx={{ flexGrow: 1 }}>
          
          <AppBar position="static" enableColorOnDark  sx={{ mr: 2, height:'200px'}}>
            <Toolbar>

              <Stack direction="row" spacing={12} sx={{  justifyContent: "space-evenly", alignItems: "center", paddingTop:'40px' ,paddingLeft:'250px'
  }}>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
             <IconButton
                    size="large"
                    aria-label="account of current user"
                    aria-controls="menu-appbar"
                    aria-haspopup="true"
                    onClick={handleMenu}
                    color="inherit"
                  >
                  <FaFileInvoice />
                    {/* <AccountCircle /> */}
                  </IconButton>  Resume Builder
              </Typography>
               <div>
                <h4> Contact Us</h4>
                <p> rbuilder@gmail.com</p>
                <p>9898989898</p>
                  
                </div>
                <div>
                   <h4> Connect with Us</h4>
                   <p>Designed & built with ❤️ using React</p>

                </div>
              </Stack>
            </Toolbar>
          </AppBar>
        </Box>
      </ThemeProvider>
    </div>
  )
}

export default Footer
