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
  CardMedia,
  Box,
  Chip,
} from "@mui/material";

const departments = [
  {
    name: "Cardiology",
    description: "Heart Care",
  },
  {
    name: "Neurology",
    description: "Brain Care",
  },
  {
    name: "Pediatrics",
    description: "Child Care",
  },
  {
    name: "Orthopedics",
    description: "Bone Care",
  },
];

const doctors = [
  {
    name: "Dr. John Smith",
    speciality: "Cardiologist",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500",
  },
  {
    name: "Dr. Priya Kumar",
    speciality: "Pediatrician",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500",
  },
  {
    name: "Dr. David Wilson",
    speciality: "Neurologist",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500",
  },
];

const Management = () => {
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
          Our Doctors & Departments
        </Typography>

        <Typography
          align="center"
          color="text.secondary"
          sx={{ mb: 5 }}
        >
          Meet our experienced doctors and explore our specialized departments.
        </Typography>

        {/* Hospital Image */}

        <Box
          component="img"
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200"
          alt="Hospital"
          sx={{
            width: "100%",
            borderRadius: 3,
            boxShadow: 5,
            mb: 7,
          }}
        />

        {/* Departments */}

        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Departments
        </Typography>

        <Grid container spacing={3} sx={{ mb: 8 }}>
          {departments.map((department, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                elevation={3}
                sx={{
                  textAlign: "center",
                  p: 3,
                  transition: ".3s",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: 8,
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {department.name}
                  </Typography>

                  <Typography color="text.secondary">
                    {department.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Doctors */}

        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Our Doctors
        </Typography>

        <Grid container spacing={4}>
          {doctors.map((doctor, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                elevation={4}
                sx={{
                  transition: ".3s",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: 8,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="300"
                  image={doctor.image}
                  alt={doctor.name}
                />

                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {doctor.name}
                  </Typography>

                  <Chip
                    label={doctor.speciality}
                    color="primary"
                    sx={{ my: 2 }}
                  />

                  <br />

                  <Button
                    variant="contained"
                    sx={{
                      bgcolor: "#6C63FF",
                      "&:hover": {
                        bgcolor: "#564FD8",
                      },
                    }}
                  >
                    View Profile
                  </Button>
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

export default Management;