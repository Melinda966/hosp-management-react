import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Card,
  CardHeader,
  CardContent,
  Box,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const terms = [
  {
    title: "1. Acceptance of Terms",
    description:
      "By using the MEDLIFE Hospital Management System, you agree to follow these terms and conditions.",
  },
  {
    title: "2. Appointment Policy",
    description:
      "Appointments should be booked in advance. Patients are requested to arrive at least 15 minutes before the scheduled time.",
  },
  {
    title: "3. Patient Responsibilities",
    items: [
      "Provide accurate personal information.",
      "Carry valid identification during hospital visits.",
      "Follow the doctor's advice and treatment plan.",
    ],
  },
  {
    title: "4. Payment",
    description:
      "All consultation fees, medical charges, and laboratory charges must be paid according to hospital billing policies.",
  },
  {
    title: "5. Cancellation",
    description:
      "Appointments may be cancelled or rescheduled by informing the hospital before the appointment time.",
  },
  {
    title: "6. Privacy",
    description:
      "Patient information is handled securely according to our Privacy Policy.",
  },
  {
    title: "7. Changes to Terms",
    description:
      "MEDLIFE reserves the right to update these terms whenever necessary.",
  },
  {
    title: "8. Contact Information",
    description:
      "Email: info@medlife.com\nPhone: +91 9876543210",
  },
];

const TermsConditions = () => {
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

            <Button
              variant="contained"
              color="secondary"
              sx={{ ml: 1 }}
            >
              Register
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Terms & Conditions */}

      <Container maxWidth="md" sx={{ py: 6 }}>
        <Card elevation={5}>
          <CardHeader
            title="Terms & Conditions"
            sx={{
              bgcolor: "#D8B4F8",
              color: "#fff",
              textAlign: "center",
            }}
          />

          <CardContent>
            {terms.map((term, index) => (
              <Box key={index} sx={{ mb: 4 }}>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                >
                  {term.title}
                </Typography>

                {term.items ? (
                  <List dense>
                    {term.items.map((item, i) => (
                      <ListItem key={i}>
                        <ListItemText primary={item} />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography
                    color="text.secondary"
                    sx={{
                      whiteSpace: "pre-line",
                      lineHeight: 2,
                    }}
                  >
                    {term.description}
                  </Typography>
                )}
              </Box>
            ))}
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

export default TermsConditions;