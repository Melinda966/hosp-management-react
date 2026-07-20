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
  Box,
  Stack,
  Link,
} from "@mui/material";

const ForgotPassword = () => {
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSendOTP = () => {
    console.log("Send OTP:", formData.email);
    alert("OTP sent successfully!");
  };

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log(formData);
    alert("Password reset successfully!");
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
            <Button variant="contained" color="secondary">
              Sign Up
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Forgot Password */}

      <Container sx={{ py: 8 }}>
        <Grid container spacing={5} alignItems="center">
          {/* Image */}

          <Grid item xs={12} md={5}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800"
              alt="Hospital"
              sx={{
                width: "100%",
                borderRadius: 3,
                boxShadow: 5,
              }}
            />
          </Grid>

          {/* Form */}

          <Grid item xs={12} md={7}>
            <Card elevation={5}>
              <CardHeader
                title="Forgot Password"
                sx={{
                  bgcolor: "#D8B4F8",
                  color: "#fff",
                  textAlign: "center",
                }}
              />

              <CardContent>
                <Box component="form" onSubmit={handleResetPassword}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    name="email"
                    margin="normal"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <TextField
                    fullWidth
                    label="OTP"
                    name="otp"
                    margin="normal"
                    value={formData.otp}
                    onChange={handleChange}
                  />

                  <TextField
                    fullWidth
                    type="password"
                    label="New Password"
                    name="password"
                    margin="normal"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <TextField
                    fullWidth
                    type="password"
                    label="Confirm Password"
                    name="confirmPassword"
                    margin="normal"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />

                  <Stack spacing={2} sx={{ mt: 3 }}>
                    <Button
                      variant="outlined"
                      onClick={handleSendOTP}
                    >
                      Send OTP
                    </Button>

                    <Button
                      type="submit"
                      variant="contained"
                      sx={{
                        bgcolor: "#6C63FF",
                        "&:hover": {
                          bgcolor: "#564FD8",
                        },
                      }}
                    >
                      Reset Password
                    </Button>
                  </Stack>

                  <Typography
                    align="center"
                    sx={{ mt: 3 }}
                  >
                    Remember your password?{" "}
                    <Link
                      href="#"
                      underline="hover"
                    >
                      Login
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

export default ForgotPassword;