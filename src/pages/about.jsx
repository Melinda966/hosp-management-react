import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Box,
} from "@mui/material";

const features = [
  {
    title: "Expert Doctors",
    description: "Highly qualified specialists.",
  },
  {
    title: "Modern Facilities",
    description: "Advanced medical equipment.",
  },
  {
    title: "24×7 Care",
    description: "Emergency services available.",
  },
  {
    title: "Patient Care",
    description: "Compassionate healthcare services.",
  },
];

const About = () => {
  return (
    <Box sx={{ bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Navbar */}

      <AppBar
        position="static"
        sx={{
          bgcolor: "#D8B4F8",
          color: "#000",
          boxShadow: 1,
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

      {/* About Section */}

      <Container sx={{ py: 8 }}>
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?w=900"
              alt="Hospital"
              sx={{
                width: "100%",
                borderRadius: 3,
                boxShadow: 5,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h3" fontWeight="bold" gutterBottom>
              About MEDLIFE
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ lineHeight: 2, mb: 4 }}
            >
              MEDLIFE Hospital is committed to providing high-quality healthcare
              services with compassion, advanced medical technology, and
              experienced healthcare professionals. Our goal is to ensure every
              patient receives safe, affordable, and personalized treatment.
            </Typography>

            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: "#6C63FF",
                "&:hover": {
                  bgcolor: "#564FD8",
                },
              }}
            >
              Book Appointment
            </Button>
          </Grid>
        </Grid>
      </Container>

      {/* Mission & Vision */}

      <Container sx={{ pb: 8 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Card elevation={4}>
              <CardHeader
                title="Our Mission"
                sx={{
                  bgcolor: "#D8B4F8",
                  color: "#fff",
                }}
              />

              <CardContent>
                <Typography color="text.secondary">
                  To provide affordable, reliable, and patient-centered
                  healthcare while maintaining the highest standards of medical
                  excellence.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card elevation={4}>
              <CardHeader
                title="Our Vision"
                sx={{
                  bgcolor: "#D8B4F8",
                  color: "#fff",
                }}
              />

              <CardContent>
                <Typography color="text.secondary">
                  To become one of the most trusted hospitals by delivering
                  quality medical care and improving the health of our
                  community.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Why Choose Us */}

      <Container sx={{ pb: 8 }}>
        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          gutterBottom
        >
          Why Choose MEDLIFE?
        </Typography>

        <Grid container spacing={4} sx={{ mt: 2 }}>
          {features.map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                elevation={3}
                sx={{
                  textAlign: "center",
                  py: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: 8,
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {item.title}
                  </Typography>

                  <Typography color="text.secondary" mt={1}>
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer */}

      <Box
        sx={{
          bgcolor: "#6C757D",
          color: "#fff",
          py: 4,
          mt: 5,
        }}
      >
        <Container>
          <Typography align="center" fontWeight="bold">
            MEDLIFE Hospital Management System
          </Typography>

          <Typography align="center" mt={1}>
            Email: info@medlife.com | Phone: +91 9876543210
          </Typography>

          <Typography align="center" mt={1}>
            © 2026 All Rights Reserved
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default About;