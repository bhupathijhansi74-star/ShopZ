import { Field, Formik, Form, ErrorMessage } from 'formik'
import { Box, Button, TextField, Paper } from '@mui/material'
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { Adduser, encrypt } from '../Service/MasterService';
import { ToastContainer, toast } from 'react-toastify';

const Registration = () => {
  const navigate = useNavigate();
  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    Mobile: "",
    password: ""
  }
  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required("First Name is Required").min(3, "min three is required"),
    lastName: Yup.string().required("Last Name is Required").min(3, "min three is required"),
    email: Yup.string()
      .required("Email is required").email("Invalid Email address")
      .min(3, "min three is required"),
    Mobile: Yup.string().required("Mobile Number is Required").min(10, "min ten is required").max(10, "max ten is required"),
    password: Yup.string().required("Password is Required")
  })
  const handleSubmit = (values: any) => {
    if (values.email == "jhansi@arbapro.com") {
      toast("This email is already registered. Please use a different email address.")
      return;
    }
    const hashPassword = encrypt(values.password)
    console.log(hashPassword)
    const userData = {
      UserName: values.firstName + " " + values.lastName,
      Email: values.email,
      Phone: values.Mobile,
      PasswordHash: hashPassword,
      Role: "User"
    };
    Adduser(userData ).then((res: any) => {
      console.log("res", res)
      if (res?.status == 200) {
        console.log("restoast", res?.data?.message)
        toast.success(res?.data?.message);
        console.log("valuessss", { ...userData, password: hashPassword })
        setTimeout(() => {
          navigate("/login")
        }, 1500)
      }
    })
  }

  return (
    <>
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        <Form>
          <Box
            sx={{
              background: "linear-gradient(to right, #503979ff, #b88f92ff, #cca388ff)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "100vh"
            }}
          >
            <Paper
              elevation={7}
              sx={{
                width: 420,
                p: 4,
                borderRadius: 4
              }}
            >
              <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
                Registration
              </h2>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

                <Field
                  as={TextField}
                  required
                  name="firstName"
                  label="First Name"
                  variant="standard"
                  fullWidth
                />
                <ErrorMessage name="lastName" component="p" className='text-danger' />
                <Field
                  as={TextField}
                  required
                  name="lastName"
                  label="Last Name"
                  variant="standard"
                  fullWidth
                />
                <ErrorMessage name="lastName" component="p" className='text-danger' />

                <Field
                  as={TextField}
                  required
                  name="email"
                  label="Email"
                  type="email"
                  variant="standard"
                  fullWidth
                />
                <ErrorMessage name="email" component="p" className='text-danger' />

                <Field
                  as={TextField}
                  required
                  name="Mobile"
                  label="Mobile Number"
                  type="tel"
                  variant="standard"
                  fullWidth
                />
                <ErrorMessage name="Mobile" component="p" className='text-danger' />

                <Field
                  as={TextField}
                  required
                  name="password"
                  label="Password"
                  type="password"
                  variant="standard"
                  fullWidth
                />
                <ErrorMessage name="password" component="p" className='text-danger' />

                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    mt: 2,
                    height: 45,
                    background: "linear-gradient(to right, #3a1c71, #d76d77, #ddab8d)",
                    fontWeight: "bold"
                  }}
                >
                  Register
                </Button>
                <ToastContainer />
              </Box>
            </Paper>
          </Box>
        </Form>
      </Formik>
    </>



  )
}

export default Registration