import { Box, Breadcrumbs, Button, Card, GridLegacy as Grid, Typography, Link, Avatar, Divider, List, ListItem, ListItemAvatar, ListItemText, } from '@mui/material'
import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
const Cart = () => {
  const navigate = useNavigate();
  const cartData = useSelector((state: any) => state?.Cart_Data?.items)
  console.log("cartdatacartData", cartData)
  const handlecheckout = () => {
    navigate("/addressDetails")
  }
  return (
    <>
      {/* <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          MUI
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href="/material-ui/getting-started/installation/"
        >
          Core
        </Link>
        <Typography sx={{ color: 'text.primary' }}>Breadcrumbs</Typography>
      </Breadcrumbs> */}
      <Box sx={{width:"100"}}>
        <Grid container spacing={2} sx={{ p: 5 }}>
          <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
            {cartData?.map((item: any, index: any) => (
              <React.Fragment key={index}>

                <ListItem alignItems="flex-start">
                  <ListItemAvatar>
                    <img
                      src={item?.images?.[0]}
                      alt={item?.tags?.[0] || "product"}
                      style={{ width: "100%", height: "100px", objectFit: "cover" }}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={item?.title}
                    secondary={
                      <React.Fragment>
                        <Typography sx={{ display: 'inline' }} component="span" variant="body2" color="text.primary">
                          ${item?.price}
                        </Typography>88t
                      </React.Fragment>
                    }
                  />
                </ListItem>
                <Divider variant="inset" component="li" />
              </React.Fragment>
            ))}
          </List>
        </Grid>

      </Box>
    </>
  )
}

export default Cart