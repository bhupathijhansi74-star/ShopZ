import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { heIL } from '@mui/material/locale'
import React from 'react'
// import { useNavigate } from 'react-router-dom'

const Login = () => {
//   const navigate=useNavigate()
// const handleClick=()=>{
// navigate("/Home")
// }

  return (
<Box
  sx={{
        background: "linear-gradient(to right, #503979ff, #b88f92ff, #cca388ff)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    minHeight: "100vh", // full screen height
    width: "100%",      // full screen width
    overflow: "hidden",
    '& > :not(style)': {
      m: 1,
    },
  }}
>
    
  <Paper elevation={7} sx={{width:"500px",height:"450px",borderRadius:5}}>
    <Typography variant="h3" align="center" sx={{mt:3}}>Login</Typography>
    <Stack spacing={2}  sx={{ my: 1, mx: 'auto', p: 2 }}>
    
    {/* <TextField required id="standard-basic" label="Email" variant="standard" /> */}
    <TextField required id="standard-basic" label="UserName" variant="standard" />
    <TextField required id="standard-basic" label="Password" variant="standard" />
    </Stack>
  <Box sx={{ textAlign: "center", mt: 5}}>
  <Button variant="contained" sx={{background: "linear-gradient(to right, #3a1c71, #d76d77, #ddab8dff)" ,width:'200px'}} >Login</Button>
</Box>
  </Paper>
</Box>

  )
}

export default Login