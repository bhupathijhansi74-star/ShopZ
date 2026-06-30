
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Badge from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = ({ children }: any) => {
  const navigate = useNavigate()

  const cartData = useSelector((state: any) => state?.Cart_Data?.items?.length)
  console.log("cartdatacart", cartData)
  const handleCart = () => {
    navigate("/cart")
  };
  return (
    <>
      {/* <Box sx={{ flexGrow: 1, top: 0, position: "sticky", zIndex: 1000 }}> */}
        {/* <AppBar sx={{ background: "linear-gradient(to right, #503979ff, #b88f92ff, #cca388ff)" }}>
          <Toolbar> */}
            {/* <Typography variant="h4" component="div" sx={{ fontStyle: 'oblique', fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
              Shop<span style={{ fontSize: '1.5em', fontStyle: 'oblique', color: '#d9dee4ff' }}>Z</span>y
            </Typography> */}

            {/* <Box sx={{ flexGrow: 1 }} />
            <Box sx={{ display: { xs: 'none', md: 'flex' } }}> */}
              {/* <Button sx={{ color: 'white',padding:0,margin:0}} className='text-white' onClick={handleCart}>
              <ShoppingCartIcon  />
            </Button>
            <Badge badgeContent={cartData} color="error" sx={{fontSize:"5px",padding:0}}>
            </Badge> */}

              {/* <IconButton
                onClick={handleCart}
                sx={{
                  padding: 0, margin: 0, color: "#fff", fontSize: 32
                }}

              >
                <Badge
                  badgeContent={cartData}
                  color="error"
                  overlap="circular"
                  sx={{
                    "& .MuiBadge-badge": {
                      fontSize: "10px",
                      height: "20px",
                      minWidth: "20px",
                      top: 0,
                      right: 0,
                      padding: 0,
                    }
                  }}
                >
                  <ShoppingCartIcon sx={{ fontSize: 35 }} />
                </Badge>
              </IconButton> */}
            {/* </Box> */}
          {/* </Toolbar>
        </AppBar> */}

      {/* </Box> */}
      <main style={{ marginTop: "0px" }}>
        {children}
      </main>
    </>

  );
}
export default Header