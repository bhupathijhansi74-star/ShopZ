import { Box, Button, Card, CardContent, Container, Grid, ListItem, Typography } from "@mui/material"
import { useEffect, useState } from "react";
import { GetAllImages } from "../Service/MasterService";

const Home = () => {

    const [data, setData] = useState<any>([]);
     const [cart, setCart] = useState<any[]>([]); 
    const GetAllImgesData = () => {
        GetAllImages().then((res: any) => {
            console.log("res", res?.data?.products)
            setData(res && res?.data?.products)
        })
    }
    const res=GetAllImages();
    console.log("resssss",res)
    console.log("dataaaaaaa", data)
    useEffect(() => {
        GetAllImgesData()
    }, [])
    const handleAdd = (item: any) => {
    setCart((prevCart:any) => [...prevCart, item]);
    console.log("Cart Items:", [...cart, item]); // check in console
  };

    return (
        <>
            <Box>
                <Container sx={{ width: '100%' }}>
                    <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
                        {data?.map((item: any, index: any) => (
                            <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
                                <Card sx={{ width: "100%", mt: 5 }}>
                                    <img
                                        src={item?.images?.[0]}   // first image
                                        alt={item?.tags?.[0] || "product"}
                                        style={{ width: "100%", height: "200px", objectFit: "cover" }}
                                    />
                                    <CardContent sx={{display:'flex',justifyContent:"space-between" }}>
                                        <Typography variant="h6" >
                                            {Array.isArray(item?.tags) ? item.tags.join(", ") : item?.tags}
                                        </Typography>
                                        <Button variant="contained" sx={{ xs: 2,  background: "linear-gradient(to right, #3a1c71, #d76d77, #ddab8dff)"}}   onClick={() => handleAdd(item)} >Add</Button>
                                    </CardContent>
                                </Card>

                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>
        </>
    )

}

export default Home