import { Box, Button, Card, GridLegacy as Grid, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
const Cart = () => {
  const navigate=useNavigate();
  const cartData = useSelector((state: any) => state?.Cart_Data?.items)
  console.log("cartdatacartData", cartData)
  const handlecheckout=()=>{
    navigate("/addressDetails")
  }
  return (
    <>
      <Box sx={{ m: 10 }} >
        <Grid container spacing={{ sm: 10, md: 8, lg: 20 }} sx={{ mt: 5, p: { sm: 5 } }}>
          <Grid >Product Details</Grid>
          <Grid >Quantity</Grid>
          <Grid >Price</Grid>
          <Grid >Total</Grid>
        </Grid>
        <Grid container sx={{mt:5}}>
          <Grid item md={9}>

            {cartData?.map((item: any, index: any) => (
              <Card key={index} sx={{ p: 3, mt: 2, display: "flex", justifyContent: 'space-between' }}>
                <Box><Typography>{item?.title}</Typography></Box>
                <Box sx={{ height: 50 }} >
                  <img
                    src={item?.images?.[0]}
                    alt={item?.tags?.[0] || "product"}
                    style={{ width: "50%", height: "50px", objectFit: "cover" }}
                  />
                </Box>
                <Box sx={{ display: "flex" }}>
                  <Typography sx={{ mt: 2 }}>
                    <AddIcon />
                  </Typography>
                  <Box sx={{ border: 2, p: 2, borderRadius: 2 }}>7</Box>
                  <Typography sx={{ mt: 2 }}>
                    <RemoveIcon />
                  </Typography>
                </Box>
                <Typography>{item?.price}</Typography>
                <Typography>Total value</Typography>
              </Card>
            ))}
          </Grid>
          <Grid item md={3}>
           <Card sx={{p:4,m:3}}> 
            <Box sx={{p:2}}>
              <Typography variant='h6'>Total</Typography>
              <Typography>Sub Total</Typography>
              <Typography>Delivary</Typography>
            </Box>
            <Button  variant='contained'  sx={{background:"#FF0000",textTransform:"none"}} onClick={handlecheckout}>Check out</Button>
          </Card>
        </Grid>
        </Grid>  
      </Box>

    </>
  )
}

export default Cart