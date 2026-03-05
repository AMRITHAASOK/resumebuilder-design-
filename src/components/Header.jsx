import * as React from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import MenuIcon from '@mui/icons-material/Menu'
import AccountCircle from '@mui/icons-material/AccountCircle'
import Switch from '@mui/material/Switch'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormGroup from '@mui/material/FormGroup'
import MenuItem from '@mui/material/MenuItem'
import Menu from '@mui/material/Menu'
import { ThemeProvider } from '@mui/material/styles'
import darkBlueTheme from './theme.jsx' 
import { FaFileInvoice } from "react-icons/fa";
function Header() {
  const [auth, setAuth] = React.useState(true)


  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget)
  }

 

  return (
    <div>
      <ThemeProvider theme={darkBlueTheme}>
        <Box sx={{ flexGrow: 1 }}>
          <FormGroup>
            {/* <FormControlLabel
              control={
                <Switch
                  checked={auth}
                  onChange={handleChange}
                  aria-label="login switch"
                  color="default"
                />
              }
              label={auth ? 'Logout' : 'Login'}
            /> */}
          </FormGroup>
          <AppBar position="static" enableColorOnDark>
            <Toolbar>
              <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
             Resume Builder
              </Typography>
              {auth && (
                <div>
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
                  </IconButton> 
                  {/* <Menu
                    id="menu-appbar"
                    anchorEl={anchorEl}
                    anchorOrigin={{
                      vertical: 'top',
                      horizontal: 'end',
                    }}
                    keepMounted
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'end',
                    }}
                    open={Boolean(anchorEl)}
                    onClose={handleClose}
                  >
                    <MenuItem onClick={handleClose}>Profile</MenuItem>
                    <MenuItem onClick={handleClose}>My account</MenuItem>
                  </Menu> */}
                </div>
              )}
            </Toolbar>
          </AppBar>
        </Box>
      </ThemeProvider>
    </div>
  )
}

export default Header
