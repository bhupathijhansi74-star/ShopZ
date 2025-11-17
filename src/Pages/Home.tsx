import { Box, Button, Card, CardContent, Container, Grid, TextField, Typography } from "@mui/material"
import { useEffect, useState } from "react";
import { GetAllImages } from "../Service/MasterService";
import { addToCart } from "../Redux/SliceReducer/CartSliceReducer";
// import { useDispatch } from 'react-redux';

const Home = () => {
// const dispatch = useDispatch();
    const [data, setData] = useState<any>([]);
    console.log("dataaaaaaa", data)
    const [searchValue, setSearchValue] = useState<any>("")
    const [filteredData, setFilteredData] = useState<any[]>([]);
    const [cart, setCart] = useState<any[]>([]);
    console.log("carttt", cart)
    const GetAllImgesData = () => {
        GetAllImages().then((res: any) => {
            setData(res && res?.data?.products)
        })
    }

    const [firstItem] = data;  // array destructuring
    const { title, description, price } = firstItem || {};

    console.log(title);       // "Essence Mascara Lash Princess"
    console.log(description); // "The Essence Mascara Lash Princess..."3s
    console.log(price);
    useEffect(() => {
        GetAllImgesData()
    }, [])
    const handleAdd = (item: any) => {
        console.log("itemm", item)
        setCart((prevCart: any) => [...prevCart, item]);
        // dispatch(addToCart((prevCart: any) => [...prevCart, item]));
         addToCart((prevCart: any) => [...prevCart, item]);
        //setCart(item)

    };
    //setCart((prevCart: any) => [...prevCart, item]);
    //  console.log("Cart Items:", [...cart, item]); // check in console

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
            <Box>
                <Container sx={{ width: '100%' }}>
                    <TextField id="standard-basic" name="search" label="Search"
                        value={searchValue}
                        onChange={handleChange} variant="standard" />
                    <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
                        {(filteredData?.length > 0 ? filteredData : data)?.map((item: any, index: any) => (
                            <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
                                <Card sx={{ width: "100%", mt: 5 }}>
                                    <img
                                        src={item?.images?.[0]}   // first image
                                        alt={item?.tags?.[0] || "product"}
                                        style={{ width: "100%", height: "200px", objectFit: "cover" }}
                                    />
                                    <CardContent sx={{ display: 'flex', justifyContent: "space-between" }}>
                                        <Typography variant="h6" >
                                            {/* {Array.isArray(item?.tags) ? item.tags.join(" ") : item?.tags} */}
                                            <span>{item?.title}</span>
                                            <span>{" "}${item?.price}</span>
                                        </Typography>
                                        {/* <Box><Button variant="contained" >ADDitemssample</Button></Box> */}
                                        <Box>
                                            <Button variant="contained" sx={{ xs: 2, background: "linear-gradient(to right, #3a1c71, #d76d77, #ddab8dff)" }}
                                                onClick={() => handleAdd(item)} >Add</Button>
                                        </Box>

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