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
  MenuItem,
  Box,
  Link,
} from "@mui/material";

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log(formData);
    alert("Account Created Successfully!");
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

      {/* Signup */}

      <Container sx={{ py: 8 }}>
        <Grid container spacing={5} alignItems="center">
          {/* Image */}

          <Grid item xs={12} md={5}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800"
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
                title="Create Account"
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
                    margin="normal"
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                  />

                  <TextField
                    fullWidth
                    margin="normal"
                    type="email"
                    label="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <TextField
                    fullWidth
                    margin="normal"
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />

                  <TextField
                    select
                    fullWidth
                    margin="normal"
                    label="Gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <MenuItem value="Male">Male</MenuItem>
                    <MenuItem value="Female">Female</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </TextField>

                  <TextField
                    fullWidth
                    margin="normal"
                    type="password"
                    label="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <TextField
                    fullWidth
                    margin="normal"
                    type="password"
                    label="Confirm Password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    sx={{
                      mt: 3,
                      py: 1.3,
                      bgcolor: "#6C63FF",
                      "&:hover": {
                        bgcolor: "#564FD8",
                      },
                    }}
                  >
                    Create Account
                  </Button>

                  <Typography align="center" sx={{ mt: 3 }}>
                    Already have an account?{" "}
                    <Link href="#" underline="hover">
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

export default Signup;