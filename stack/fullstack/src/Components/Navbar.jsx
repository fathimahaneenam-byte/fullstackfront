import { AppBar, Button, IconButton, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
          <AppBar>
              <Toolbar>
                  <IconButton
                      size="large"
                      edge="start"
                      color="inherit"
                      aria-label="menu"
                      sx={{ mr: 2 }}
                  >

                  </IconButton>
                  <h2>student</h2>
                  <Link to="/add">
                      <Button variant="contained">add</Button></Link>&nbsp; &nbsp;
                  <Link to="/view">
                      <Button variant="contained">view</Button></Link>
                  
              </Toolbar>
          </AppBar>
          <br /><br />
    </div>
  )
}

export default Navbar
