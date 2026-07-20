import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardHeader,
  CardContent,
  TextField,
  Checkbox,
  FormControlLabel,
  Box,
  Link,
  Stack,
} from "@mui/material";

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setLoginData({
      ...loginData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(loginData);

    alert("Login Successful!");
  };

  return (
    <Box sx={{ bgcolor: "#f5f7fb", minHeight: "100vh" }}>
      {/* Navbar */}

      <AppBar
        position="static"
        sx={{
          bgcolor: "#D8B4F8",
          color: "#000",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h5" fontWeight="bold">
            MEDLIFE
          </Typography>

          <Box>
            <Button color="inherit">Login</Button>

            <Button
              variant="contained"
              color="secondary"
              sx={{ ml: 2 }}
            >
              Sign Up
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Login Section */}

      <Container sx={{ py: 8 }}>
        <Grid container spacing={5} alignItems="center">
          {/* Left Image */}

          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800"
              alt="Hospital"
              sx={{
                width: "100%",
                borderRadius: 3,
                boxShadow: 5,
              }}
            />
          </Grid>

          {/* Login Form */}

          <Grid item xs={12} md={6}>
            <Card elevation={5}>
              <CardHeader
                title="Login"
                sx={{
                  bgcolor: "#D8B4F8",
                  color: "#fff",
                  textAlign: "center",
                }}
              />

              <CardContent>
                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    name="email"
                    margin="normal"
                    value={loginData.email}
                    onChange={handleChange}
                  />

                  <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    name="password"
                    margin="normal"
                    value={loginData.password}
                    onChange={handleChange}
                  />

                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={loginData.remember}
                        onChange={handleChange}
                        name="remember"
                      />
                    }
                    label="Remember Me"
                  />

                  <Stack spacing={2} sx={{ mt: 2 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      sx={{
                        py: 1.3,
                        bgcolor: "#6C63FF",
                        "&:hover": {
                          bgcolor: "#564FD8",
                        },
                      }}
                    >
                      Login
                    </Button>
                  </Stack>

                  <Typography align="center" sx={{ mt: 3 }}>
                    <Link href="#" underline="hover">
                      Forgot Password?
                    </Link>
                  </Typography>

                  <Typography align="center" sx={{ mt: 2 }}>
                    Don't have an account?{" "}
                    <Link href="#" underline="hover">
                      Create Account
                    </Link>
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Footer */}

      <Box
        sx={{
          bgcolor: "#6C757D",
          color: "#fff",
          py: 3,
          mt: 5,
        }}
      >
        <Typography align="center">
          © 2026 MEDLIFE Hospital Management System
        </Typography>
      </Box>
    </Box>
  );
};

export default Login;