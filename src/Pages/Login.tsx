import { Box, Button, Paper, Stack, Typography } from '@mui/material'
import { ErrorMessage, Formik, Field, Form } from 'formik';
import TextField from "@mui/material/TextField";
import * as Yup from 'yup';
import {useNavigate } from 'react-router-dom';
import { loginUser } from '../Service/MasterService';

const Login = () => {
  const navigate = useNavigate();
  const initialValues = {
    Email: "",
    Password: ""
  }
  const validationSchema = Yup.object().shape({
    Email: Yup.string()
      .required("Email is required").email("Invalid Email address")
      .min(3, "min three is required"),
    Password: Yup.string().required("Password is Required")
  })
  const handleSubmit = (values: any) => {
    const loginData={
      Email: values.Email,
      Password: values.Password
    }
   loginUser(loginData).then((res:any)=>{
    console.log("res",res)
    if(res?.status==200){
      navigate("/home")
    }
   })
  
  navigate("/home")
    console.log("valuessss", values)
  }
  return (
    <>
      <Box>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          <Form>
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
              <Paper elevation={7} sx={{ width: "500px", height: "450px", borderRadius: 5 }}>
                <Typography variant="h3" align="center" sx={{ mt: 3 }}>Login</Typography>
                <Stack spacing={2} sx={{ my: 1, mx: 'auto', p: 2 }}>
                  <Field as={TextField} required id="standard-basic" label="Email" name="Email" className="form-control" variant="standard" />
                  <ErrorMessage
                    name="lastname"
                    component="p"
                    className="text-danger"
                  ></ErrorMessage>
                  <Field as={TextField} required id="standard-basic" label="Password" className="form-control" name='Password' variant="standard" />
                </Stack>
                <Box sx={{ textAlign: "center", mt: 5 }}>
                  <Button type='submit' variant="contained" sx={{ background: "linear-gradient(to right, #3a1c71, #d76d77, #ddab8dff)", width: '200px' }} >Login</Button>
                </Box>
              </Paper>
            </Box>
          </Form>
        </Formik>
      </Box>
    </>
  )
}

export default Login