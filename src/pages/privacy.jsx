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

const policySections = [
  {
    title: "1. Information We Collect",
    items: [
      "Name and contact details",
      "Medical history",
      "Appointment information",
      "Email address and phone number",
    ],
  },
  {
    title: "2. How We Use Your Information",
    items: [
      "Schedule appointments",
      "Provide healthcare services",
      "Maintain patient records",
      "Improve hospital services",
    ],
  },
  {
    title: "3. Data Protection",
    description:
      "Patient information is stored securely and accessed only by authorized hospital staff.",
  },
  {
    title: "4. Sharing Information",
    description:
      "We do not sell or share your personal information with third parties except when required by law.",
  },
  {
    title: "5. Cookies",
    description:
      "Our website may use cookies to improve user experience and website performance.",
  },
  {
    title: "6. Contact Us",
    description:
      "Email: info@medlife.com\nPhone: +91 9876543210",
  },
];

const PrivacyPolicy = () => {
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

      {/* Privacy Policy */}

      <Container maxWidth="md" sx={{ py: 6 }}>
        <Card elevation={5}>
          <CardHeader
            title="Privacy Policy"
            sx={{
              bgcolor: "#D8B4F8",
              color: "#fff",
              textAlign: "center",
            }}
          />

          <CardContent>
            <Typography
              color="text.secondary"
              paragraph
              sx={{ lineHeight: 2 }}
            >
              At <strong>MEDLIFE Hospital</strong>, we respect your privacy and
              are committed to protecting your personal and medical information.
            </Typography>

            {policySections.map((section, index) => (
              <Box key={index} sx={{ mt: 4 }}>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                >
                  {section.title}
                </Typography>

                {section.items ? (
                  <List dense>
                    {section.items.map((item, i) => (
                      <ListItem key={i}>
                        <ListItemText primary={item} />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography
                    color="text.secondary"
                    sx={{ whiteSpace: "pre-line", lineHeight: 2 }}
                  >
                    {section.description}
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

export default PrivacyPolicy;