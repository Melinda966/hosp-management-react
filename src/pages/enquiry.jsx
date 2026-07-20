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
} from "@mui/material";

const enquiryTypes = [
  "Appointment",
  "General Enquiry",
  "Medical Services",
  "Billing",
  "Feedback",
];

const Enquiry = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    enquiryType: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Your enquiry has been submitted successfully!");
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
            <Button color="inherit">Home</Button>
            <Button color="inherit">About</Button>
            <Button color="inherit">Contact</Button>
            <Button variant="contained" color="secondary">
              Register
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Heading */}

      <Container sx={{ py: 6 }}>
        <Typography
          variant="h3"
          align="center"
          fontWeight="bold"
          gutterBottom
        >
          Enquiry Form
        </Typography>

        <Grid container spacing={5} alignItems="center">
          {/* Image */}

          <Grid item xs={12} md={5}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=800"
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
            <Card elevation={4}>
              <CardHeader
                title="Send Your Enquiry"
                sx={{
                  bgcolor: "#D8B4F8",
                  color: "#fff",
                }}
              />

              <CardContent>
                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="fullName"
                    margin="normal"
                    value={formData.fullName}
                    onChange={handleChange}
                  />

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
                    label="Phone Number"
                    name="phone"
                    margin="normal"
                    value={formData.phone}
                    onChange={handleChange}
                  />

                  <TextField
                    select
                    fullWidth
                    label="Enquiry Type"
                    name="enquiryType"
                    margin="normal"
                    value={formData.enquiryType}
                    onChange={handleChange}
                  >
                    {enquiryTypes.map((item) => (
                      <MenuItem key={item} value={item}>
                        {item}
                      </MenuItem>
                    ))}
                  </TextField>

                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Message"
                    name="message"
                    margin="normal"
                    value={formData.message}
                    onChange={handleChange}
                  />

                  <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    sx={{
                      mt: 3,
                      py: 1.5,
                      bgcolor: "#6C63FF",
                      "&:hover": {
                        bgcolor: "#564FD8",
                      },
                    }}
                  >
                    Submit Enquiry
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Contact Information */}

        <Card elevation={4} sx={{ mt: 6 }}>
          <CardHeader
            title="Contact Information"
            sx={{
              bgcolor: "#D8B4F8",
              color: "#fff",
            }}
          />

          <CardContent>
            <Typography sx={{ mb: 2 }}>
              <strong>🏥 Hospital:</strong> MEDLIFE Hospital
            </Typography>

            <Typography sx={{ mb: 2 }}>
              <strong>📍 Address:</strong> Anna Nagar, Madurai, Tamil Nadu
            </Typography>

            <Typography sx={{ mb: 2 }}>
              <strong>📞 Phone:</strong> +91 9876543210
            </Typography>

            <Typography sx={{ mb: 2 }}>
              <strong>📧 Email:</strong> info@medlife.com
            </Typography>

            <Typography>
              <strong>🕒 Working Hours:</strong> Monday - Saturday
              (8:00 AM - 8:00 PM)
            </Typography>
          </CardContent>
        </Card>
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

export default Enquiry;