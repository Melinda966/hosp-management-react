import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Card,
  CardHeader,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqData = [
  {
    question: "How can I book an appointment?",
    answer:
      "You can book an appointment by filling out the patient registration form available on our website.",
  },
  {
    question: "What are the hospital working hours?",
    answer:
      "Our hospital is open from 8:00 AM to 8:00 PM, Monday to Saturday. Emergency services are available 24×7.",
  },
  {
    question: "Do I need to register before visiting?",
    answer:
      "Yes. Registering in advance helps us schedule your appointment quickly and efficiently.",
  },
  {
    question: "Which departments are available?",
    answer:
      "We provide services in Cardiology, Neurology, Pediatrics, Orthopedics, General Medicine, and more.",
  },
  {
    question: "How can I contact the hospital?",
    answer:
      "You can call us at +91 9876543210 or email us at info@medlife.com.",
  },
  {
    question: "Is emergency treatment available?",
    answer:
      "Yes. MEDLIFE provides emergency medical services 24 hours a day, 7 days a week.",
  },
];

const Faq = () => {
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

      {/* FAQ Section */}

      <Container sx={{ py: 6 }}>
        <Typography
          variant="h3"
          align="center"
          fontWeight="bold"
          gutterBottom
        >
          Frequently Asked Questions
        </Typography>

        <Typography
          align="center"
          color="text.secondary"
          sx={{ mb: 5 }}
        >
          Find answers to the most common questions about MEDLIFE Hospital.
        </Typography>

        {faqData.map((faq, index) => (
          <Accordion
            key={index}
            defaultExpanded={index === 0}
            sx={{
              mb: 2,
              borderRadius: 2,
              "&:before": {
                display: "none",
              },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight="bold">
                {faq.question}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <Typography color="text.secondary">
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}

        {/* Contact Card */}

        <Card elevation={4} sx={{ mt: 6 }}>
          <CardHeader
            title="Need More Help?"
            sx={{
              bgcolor: "#D8B4F8",
              color: "#fff",
            }}
          />

          <CardContent>
            <Typography sx={{ mb: 2 }}>
              <strong>📞 Phone:</strong> +91 9876543210
            </Typography>

            <Typography sx={{ mb: 2 }}>
              <strong>📧 Email:</strong> info@medlife.com
            </Typography>

            <Typography sx={{ mb: 3 }}>
              <strong>📍 Address:</strong> Anna Nagar, Madurai,
              Tamil Nadu
            </Typography>

            <Button
              variant="contained"
              sx={{
                bgcolor: "#6C63FF",
                "&:hover": {
                  bgcolor: "#564FD8",
                },
              }}
            >
              Contact Us
            </Button>
          </CardContent>
        </Card>
      </Container>

      {/* Footer */}

      <Box
        sx={{
          bgcolor: "#6C757D",
          color: "#fff",
          py: 4,
          mt: 6,
        }}
      >
        <Typography align="center" fontWeight="bold">
          MEDLIFE Hospital Management System
        </Typography>

        <Typography align="center" sx={{ mt: 1 }}>
          Email: info@medlife.com | Phone: +91 9876543210
        </Typography>

        <Typography align="center" sx={{ mt: 1 }}>
          © 2026 All Rights Reserved
        </Typography>
      </Box>
    </Box>
  );
};

export default Faq;