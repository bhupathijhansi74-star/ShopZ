// import React from 'react'

// const Header = () => {
//   return (
//     <div>Header</div>
//   )
// }

// export default Header
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Badge from '@mui/material/Badge';

import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Header=()=> {
  const navigate=useNavigate()
  const handleCart=()=>{
    navigate("/cart")

  }
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static"  sx={{ background: "linear-gradient(to right, #503979ff, #b88f92ff, #cca388ff)"}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="open drawer"
            sx={{ mr: 2 }}
          >
            {/* <MenuIcon /> */}
          </IconButton>
       <Typography variant="h4" component="div" sx={{fontStyle: 'oblique', fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
        Shop<span style={{ fontSize: '1.5em', fontStyle: 'oblique', color: '#d9dee4ff' }}>Z</span>y
        </Typography>
    
          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
              <Button  sx={{color:'white'}} className='text-white' onClick={handleCart}>
             <ShoppingCartIcon />
              </Button>
               <Badge badgeContent={17} color="error">
                {/* <NotificationsIcon /> */}
              </Badge>
   
          </Box>
        </Toolbar>
      </AppBar>
    
    </Box>
  );
}
export default Header