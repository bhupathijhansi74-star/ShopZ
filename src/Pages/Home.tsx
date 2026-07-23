import { Box, Button, Card, CardContent, Container, Grid, TextField, Typography } from "@mui/material"
import { useEffect, useState } from "react";
import { GetAllImages } from "../Service/MasterService";
import { addToCart } from "../Redux/SliceReducer/CartSliceReducer";
import { useDispatch } from "react-redux";
const Home = () => {
    const dispatch=useDispatch()
    const [data, setData] = useState<any>([]);
    const [searchValue, setSearchValue] = useState<any>("")
    const [filteredData, setFilteredData] = useState<any[]>([]);
    const [cart, setCart] = useState<any[]>([]);
    console.log("cartttttttttttttt", cart)
    const GetAllImgesData = () => {
        GetAllImages().then((res: any) => {
            setData(res && res?.data?.products) 
        })
    }
    // const [firstItem] = data;  // array destructuring
    // const { title, description, price } = firstItem || {};
    useEffect(() => {
        GetAllImgesData()
    }, [])
    const handleAdd = (item: any) => {
        dispatch(addToCart(item));  
        setCart((prevCart: any) => [...prevCart, item]);
    };
    const handleChange = (e: any) => {
        const { name, value } = e?.target ?? {};
        setSearchValue(value); 
        const filtered = data?.filter((item: any) => {
            const { title } = item ?? {};
            return title?.includes?.(value?.toLowerCase());
        });
        setFilteredData(filtered);
    }
    return (
        <>
            <Box sx={{ m: 5 }}>
                <TextField id="standard-basic" name="search" label="Search"
                    value={searchValue}
                    onChange={handleChange} variant="standard" />
                    <Grid container spacing={{ xs: 1,sm:2, md: 2, lg:3 }} >
                    {(filteredData?.length > 0 ? filteredData : data)?.map((item: any, index: any) => (
                        <Grid key={index} size={{ xs: 12, sm: 6, md: 6, lg: 3}}>
                            <Card sx={{ width: "100%", mt: 5 , height: 300 }} >
                                <img
                                    src={item?.images?.[0]}   // first image
                                    alt={item?.tags?.[0] || "product"}
                                    style={{ width: "100%", height: "200px", objectFit: "cover" }}
                                />
                                <CardContent sx={{ display: 'flex', justifyContent: "space-between" }}>
                                    <Typography variant="h6" >
                                        <span>{item?.title}</span>
                                        <span>{" "}${item?.price}</span>
                                    </Typography>
                                    <Box>
                                        <Button variant="contained" sx={{ xs: 2, background: "linear-gradient(to right, #3a1c71, #d76d77, #ddab8dff)" }}
                                            onClick={() => handleAdd(item)} >Add</Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </>
    )

}

export default Home