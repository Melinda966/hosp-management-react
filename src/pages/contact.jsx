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
} from "@mui/material";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Message Sent Successfully!");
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
          </Box>
        </Toolbar>
      </AppBar>

      {/* Contact Section */}

      <Container sx={{ py: 8 }}>
        <Typography
          variant="h3"
          align="center"
          fontWeight="bold"
          gutterBottom
        >
          Contact Us
        </Typography>

        <Grid container spacing={4} sx={{ mt: 2 }}>
          {/* Hospital Information */}

          <Grid item xs={12} md={5}>
            <Card elevation={4}>
              <CardHeader
                title="Hospital Information"
                sx={{
                  bgcolor: "#D8B4F8",
                  color: "#fff",
                }}
              />

              <CardContent>
                <Typography sx={{ mb: 2 }}>
                  <strong>Hospital:</strong> MEDLIFE Hospital
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  <strong>Address:</strong>
                  <br />
                  25, Anna Nagar,
                  <br />
                  Madurai, Tamil Nadu
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  <strong>Phone:</strong>
                  <br />
                  +91 9876543210
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  <strong>Email:</strong>
                  <br />
                  info@medlife.com
                </Typography>

                <Typography>
                  <strong>Working Hours:</strong>
                  <br />
                  Monday - Saturday
                  <br />
                  8:00 AM - 8:00 PM
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Contact Form */}

          <Grid item xs={12} md={7}>
            <Card elevation={4}>
              <CardHeader
                title="Send a Message"
                sx={{
                  bgcolor: "#D8B4F8",
                  color: "#fff",
                }}
              />

              <CardContent>
                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Name"
                    name="name"
                    margin="normal"
                    value={formData.name}
                    onChange={handleChange}
                  />

                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    margin="normal"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <TextField
                    fullWidth
                    label="Subject"
                    name="subject"
                    margin="normal"
                    value={formData.subject}
                    onChange={handleChange}
                  />

                  <TextField
                    fullWidth
                    multiline
                    rows={5}
                    label="Message"
                    name="message"
                    margin="normal"
                    value={formData.message}
                    onChange={handleChange}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      mt: 3,
                      bgcolor: "#6C63FF",
                      px: 4,
                      py: 1.3,
                      "&:hover": {
                        bgcolor: "#564FD8",
                      },
                    }}
                  >
                    Send Message
                  </Button>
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
          mt: 6,
        }}
      >
        <Typography align="center">
          © 2026 MEDLIFE Hospital Management System
        </Typography>
      </Box>
    </Box>
  );
};

export default Contact;