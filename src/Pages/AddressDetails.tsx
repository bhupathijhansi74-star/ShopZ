import { Box, Card, CardHeader } from '@mui/material'
import React from 'react'

const AddressDetails = () => {
    const initialValues={
        firstaName:"",
        lastName:"",
        Phone:"",
        Address:"",
        pincode:"",
        state:"",
        contry:""
    }
    const validationSchema={
       firstaName:"" 
    }
  return (
    <>
    <Box sx={{mt:10}}>
        <Card sx={{mt:5}}>
            <CardHeader sx={{mt:5}}>Address Details</CardHeader>
            <Box>
                
            </Box>
        </Card>
    </Box>
    <Box>AddressDetails</Box>
    </>
  )
}

export default AddressDetails