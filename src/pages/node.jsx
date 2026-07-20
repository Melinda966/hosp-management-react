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
  Box,
  Stack,
} from "@mui/material";

const services = [
  {
    title: "Emergency Care",
    description:
      "24×7 rapid response emergency medical services with highly experienced doctors and nurses.",
  },
  {
    title: "Advanced Laboratory",
    description:
      "State-of-the-art laboratory equipped with modern diagnostic technology for accurate results.",
  },
  {
    title: "24/7 Pharmacy",
    description:
      "High-quality medicines always available with licensed pharmacists to assist you.",
  },
];

const departments = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
  "Dermatology",
  "Dental Care"
];

const stats = [
  {
    number: "150+",
    title: "Specialist Doctors",
  },
  {
    number: "25+",
    title: "Advanced Departments",
  },
  {
    number: "20,000+",
    title: "Happy Patients",
  },
];

const Home = () => {
  return (
    <Box sx={{ background: "#f8fafc", minHeight: "100vh" }}>
      {/* Navbar */}
      <AppBar
        position="sticky"
        sx={{
          background: "#008080", // Teal color
          color: "#fff",
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
          <Typography variant="h4" fontWeight="800" sx={{ letterSpacing: "-0.5px" }}>
            MEDLIFE
          </Typography>

          <Stack direction="row" spacing={2} alignItems="center">
            <Button color="inherit" sx={{ fontWeight: 600 }}>Home</Button>
            <Button color="inherit" sx={{ fontWeight: 600 }}>About</Button>
            <Button color="inherit" sx={{ fontWeight: 600 }}>Services</Button>
            <Button color="inherit" sx={{ fontWeight: 600 }}>Contact</Button>
            <Button color="inherit" sx={{ fontWeight: 600 }}>Login</Button>
            
            <Button
              variant="contained"
              sx={{
                bgcolor: "#fff",
                color: "#008080",
                fontWeight: "bold",
                borderRadius: "8px",
                px: 3,
                "&:hover": {
                  bgcolor: "#f1f5f9",
                  transform: "translateY(-1px)",
                },
                transition: "all 0.2s",
              }}
            >
              Sign Up
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Container maxWidth="md" sx={{ py: 10, textAlign: 'center' }}>
        <Typography
          variant="h2"
          fontWeight="900"
          gutterBottom
          sx={{ color: "#0f172a", lineHeight: 1.2, mb: 3 }}
        >
          Your Health, Our Priority. <br/>
          <span style={{ color: "#008080" }}>Experience MedLife Today.</span>
        </Typography>

        <Typography
          sx={{
            color: "#475569",
            lineHeight: 1.8,
            mb: 5,
            fontSize: '1.25rem',
            maxWidth: '700px',
            mx: 'auto'
          }}
        >
          Discover world-class healthcare tailored to you. From expert consultations to advanced diagnostics, we are here to support your wellness journey every step of the way.
        </Typography>

        <Button
          variant="contained"
          size="large"
          sx={{
            bgcolor: "#008080", // Teal color
            color: "#white",
            px: 6,
            py: 2,
            fontSize: '1.1rem',
            fontWeight: 'bold',
            borderRadius: '12px',
            boxShadow: "0 10px 15px -3px rgba(0, 128, 128, 0.3)",
            "&:hover": {
              bgcolor: "#006666",
              transform: "translateY(-2px)",
              boxShadow: "0 20px 25px -5px rgba(0, 128, 128, 0.4)",
            },
            transition: "all 0.3s ease",
          }}
        >
          Book Appointment
        </Button>
      </Container>

      {/* Full Width Carousel */}
      <Box 
        sx={{ 
          width: '100%', 
          overflowX: 'auto', 
          display: 'flex', 
          scrollSnapType: 'x mandatory',
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          mb: 8
        }}
      >
        {[
          "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2000&q=80",
          "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=2000&q=80",
          "https://images.unsplash.com/photo-1551076805-e18690c5e561?auto=format&fit=crop&w=2000&q=80"
        ].map((src, idx) => (
          <Box 
            key={idx} 
            component="img" 
            src={src} 
            sx={{ 
              flex: '0 0 100vw', 
              width: '100vw', 
              height: { xs: '50vh', md: '75vh' }, 
              objectFit: 'cover', 
              scrollSnapAlign: 'start' 
            }} 
            alt={`Healthcare facility ${idx + 1}`}
          />
        ))}
      </Box>

      {/* Services Section */}
      <Container maxWidth="lg" sx={{ py: 6, mb: 4 }}>
        <Typography
          variant="h3"
          align="center"
          fontWeight="800"
          gutterBottom
          sx={{ color: "#0f172a", mb: 6 }}
        >
          Our Premium Services
        </Typography>

        <Grid container spacing={4}>
          {services.map((service) => (
            <Grid item xs={12} sm={4} md={4} key={service.title}> {/* 3 in a row */}
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  textAlign: "center",
                  p: 4,
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                    borderColor: "#008080",
                  },
                }}
              >
                <CardContent>
                  <Box 
                    sx={{ 
                      width: 64, 
                      height: 64, 
                      borderRadius: '50%', 
                      bgcolor: '#ccfbf1', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 3
                    }}
                  >
                    <Typography variant="h5" color="#008080">✚</Typography>
                  </Box>
                  <Typography
                    variant="h5"
                    fontWeight="700"
                    gutterBottom
                    sx={{ color: "#1e293b" }}
                  >
                    {service.title}
                  </Typography>

                  <Typography color="text.secondary" sx={{ fontSize: '1.05rem', lineHeight: 1.6 }}>
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Departments Section */}
      <Box sx={{ bgcolor: "#f1f5f9", py: 10 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            fontWeight="800"
            sx={{ color: "#0f172a", mb: 6 }}
          >
            Our Departments
          </Typography>

          <Grid container spacing={3} justifyContent="center">
            {departments.map((department) => (
              <Grid item xs={6} sm={4} md={2} key={department}> {/* 6 in a row on md */}
                <Card
                  elevation={0}
                  sx={{
                    textAlign: "center",
                    p: 3,
                    borderRadius: '12px',
                    bgcolor: "#fff",
                    transition: "all 0.3s ease",
                    cursor: 'pointer',
                    "&:hover": {
                      background: "#008080",
                      color: "#fff",
                      transform: "translateY(-5px)",
                      boxShadow: "0 10px 15px -3px rgba(0, 128, 128, 0.3)",
                    },
                  }}
                >
                  <Typography fontWeight="700" sx={{ fontSize: '1.1rem' }}>
                    {department}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Statistics */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={4}>
          {stats.map((item) => (
            <Grid item xs={12} md={4} key={item.title}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 4,
                }}
              >
                <Typography
                  variant="h2"
                  fontWeight="900"
                  sx={{ color: "#008080", mb: 1 }}
                >
                  {item.number}
                </Typography>

                <Typography variant="h6" color="text.secondary" fontWeight="600">
                  {item.title}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <Box
        sx={{
          background: "#0f172a",
          color: "#94a3b8",
          py: 6,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
               <Typography variant="h5" fontWeight="bold" sx={{ color: "#fff", mb: 2 }}>
                 MEDLIFE
               </Typography>
               <Typography>
                 Transforming Healthcare for a Better Tomorrow. Providing world-class medical services since 1998.
               </Typography>
            </Grid>
            <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
               <Typography sx={{ mb: 1 }}>
                 Email: info@medlife.com | Phone: +91 9876543210
               </Typography>
               <Typography>
                 © 2026 Medlife Hospital Management System. All Rights Reserved.
               </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;