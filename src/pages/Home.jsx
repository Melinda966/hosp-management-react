import React, { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import EmergencyIcon from '@mui/icons-material/Emergency';
import BiotechIcon from '@mui/icons-material/Biotech';
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy';
import FavoriteIcon from '@mui/icons-material/Favorite';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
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
} from '@mui/material';

const services = [
  {
    title: 'Emergency Care',
    description: '24×7 emergency medical services with experienced doctors and nurses.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80',
    icon: <EmergencyIcon sx={{ fontSize: 36 }} />,
  },
  {
    title: 'Laboratory',
    description: 'Advanced laboratory equipped with modern diagnostic technology.',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=900&q=80',
    icon: <BiotechIcon sx={{ fontSize: 36 }} />,
  },
  {
    title: 'Pharmacy',
    description: 'High-quality medicines available with licensed pharmacists.',
    image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=80',
    icon: <LocalPharmacyIcon sx={{ fontSize: 36 }} />,
  },
];

const departments = [
  { name: 'Cardiology', icon: <FavoriteIcon /> },
  { name: 'Neurology', icon: <MonitorHeartIcon /> },
  { name: 'Pediatrics', icon: <ChildCareIcon /> },
  { name: 'Orthopedics', icon: <AccessibilityNewIcon /> },
  { name: 'Oncology', icon: <FavoriteIcon /> },
  { name: 'Dermatology', icon: <AccessibilityNewIcon /> },
  { name: 'ENT', icon: <MonitorHeartIcon /> },
  { name: 'General', icon: <LocalHospitalIcon /> },
];

const stats = [
  { number: '100+', title: 'Doctors' },
  { number: '20+', title: 'Departments' },
  { number: '10,000+', title: 'Happy Patients' },
];

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=2000&q=80',
    title: 'Advanced Diagnostics',
    caption: 'A full-spectrum care environment powered by modern imaging and diagnostic technology.',
  },
  {
    src: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=2000&q=80',
    title: 'Comfort-Driven Recovery',
    caption: 'Thoughtfully designed recovery spaces that balance serene comfort with advanced treatment.',
  },
  {
    src: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=2000&q=80',
    title: 'Intelligent Hospital Design',
    caption: 'A seamless blend of technology, efficiency, and patient-centered architecture.',
  },
];

const Home = () => {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveImage((prev) => (prev + 1) % galleryImages.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary', overflowX: 'hidden' }}>
      {/* Navbar with the requested teal color from the logo */}
      <AppBar position="static" sx={{ bgcolor: '#0b8b82', borderBottom: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
        <Container maxWidth="xl">
          <Toolbar sx={{ px: { xs: 0, sm: 0 }, minHeight: { xs: 72, md: 84 } }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mr: 3 }}>
              <Box sx={{ width: 46, height: 46, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#fff', color: '#0b8b82', boxShadow: '0 0 0 3px rgba(255,255,255,0.24)' }}>
                <LocalHospitalIcon fontSize="small" />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight="800" sx={{ letterSpacing: 2.2, lineHeight: 1.1, color: '#fff' }}>
                  MEDLIFE
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.85)', letterSpacing: 1.3, textTransform: 'uppercase' }}>
                  Care beyond limits
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' }, ml: 'auto' }}>
              <Button component={RouterLink} to="/" color="inherit" sx={{ fontWeight: 600, borderRadius: 999, px: 1.5, color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>Home</Button>
              <Button component={RouterLink} to="/about" color="inherit" sx={{ fontWeight: 600, borderRadius: 999, px: 1.5, color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>About</Button>
              <Button component={RouterLink} to="/doctors" color="inherit" sx={{ fontWeight: 600, borderRadius: 999, px: 1.5, color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>Doctors</Button>
              <Button component={RouterLink} to="/contact" color="inherit" sx={{ fontWeight: 600, borderRadius: 999, px: 1.5, color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>Contact</Button>
              <Button component={RouterLink} to="/faq" color="inherit" sx={{ fontWeight: 600, borderRadius: 999, px: 1.5, color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>FAQ</Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section with Catchy Heading & Book Appointment Button */}
      <Container maxWidth="xl" sx={{ py: { xs: 6, md: 8 } }}>
        <Grid container spacing={4}>
          <Grid item xs={12}>
            <Box sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto', mb: 2 }}>
              <Typography variant="h2" fontWeight="900" gutterBottom sx={{ color: '#0f172a' }}>
                Your Health, <span style={{ color: '#0b8b82' }}>Our Priority.</span>
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 2, fontSize: '1.2rem', mb: 4 }}>
                Experience compassionate treatment, modern healthcare technology, and a calm environment designed around your well-being. Start your journey to better health today.
              </Typography>
              <Button 
                variant="contained" 
                size="large"
                sx={{ 
                  bgcolor: '#0b8b82', 
                  color: '#fff', 
                  px: 6, 
                  py: 1.5, 
                  borderRadius: 50, 
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  boxShadow: '0 8px 20px rgba(11, 139, 130, 0.4)',
                  '&:hover': { 
                    bgcolor: '#086e66',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 25px rgba(11, 139, 130, 0.5)' 
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Book Appointment
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Full Width Carousel */}
      <Box sx={{ width: '100vw', height: { xs: '50vh', md: '75vh' }, overflow: 'hidden', position: 'relative' }}>
        <Box 
          component="img" 
          src={galleryImages[activeImage].src} 
          alt={galleryImages[activeImage].title} 
          sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
        />
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(2,6,23,0.7) 0%, rgba(2,6,23,0.2) 55%, rgba(2,6,23,0.4) 100%)' }} />
        <Box sx={{ position: 'absolute', left: { xs: '5%', md: '10%' }, top: '50%', transform: 'translateY(-50%)', maxWidth: 600, color: '#fff' }}>
          <Typography variant="h3" fontWeight="800" gutterBottom>
            {galleryImages[activeImage].title}
          </Typography>
          <Typography sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, opacity: 0.9, lineHeight: 1.6 }}>
            {galleryImages[activeImage].caption}
          </Typography>
        </Box>
      </Box>

      {/* Services (3 in a row) */}
      <Container maxWidth="xl" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h3" fontWeight="800" gutterBottom sx={{ color: '#0f172a' }}>
            Our Premium Services
          </Typography>
        </Box>
        <Grid container spacing={4}>
          {services.map((service) => (
            <Grid item xs={12} md={4} key={service.title}>
              <Card sx={{ 
                overflow: 'hidden', 
                textAlign: 'center', 
                transition: '0.3s', 
                bgcolor: '#fff', 
                border: '1px solid rgba(0,0,0,0.05)', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)', 
                borderRadius: 4,
                '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 20px 40px rgba(11, 139, 130, 0.15)', borderColor: '#0b8b82' } 
              }}>
                <Box component="img" src={service.image} alt={service.title} sx={{ width: '100%', height: 240, objectFit: 'cover' }} />
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ color: '#0b8b82', mb: 2 }}>
                    {service.icon}
                  </Box>
                  <Typography variant="h5" fontWeight="700" gutterBottom>
                    {service.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Departments (All in one row) */}
      <Box sx={{ bgcolor: 'rgba(11, 139, 130, 0.05)', py: 8 }}>
        <Container maxWidth="xl">
          <Typography variant="h3" fontWeight="800" align="center" gutterBottom sx={{ color: '#0f172a', mb: 6 }}>
            Specialized Departments
          </Typography>
          {/* Using columns={16} to fit exactly 8 departments in one row (each takes 2 columns) */}
          <Grid container spacing={2} columns={{ xs: 8, md: 16 }}>
            {departments.map((department) => (
              <Grid item xs={4} md={2} key={department.name}>
                <Card sx={{ 
                  textAlign: 'center', 
                  p: 3, 
                  bgcolor: '#fff', 
                  border: '1px solid rgba(11, 139, 130, 0.15)', 
                  boxShadow: '0 8px 20px rgba(0,0,0,0.05)', 
                  borderRadius: 3,
                  transition: '0.3s', 
                  cursor: 'pointer',
                  '&:hover': { 
                    transform: 'translateY(-6px)', 
                    boxShadow: '0 15px 30px rgba(11, 139, 130, 0.2)',
                    bgcolor: '#0b8b82',
                    color: '#fff',
                    '& .MuiBox-root': { bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }
                  } 
                }}>
                  <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 54, height: 54, borderRadius: '50%', bgcolor: 'rgba(11, 139, 130, 0.1)', color: '#0b8b82', mb: 2, transition: '0.3s' }}>
                    {department.icon}
                  </Box>
                  <Typography fontWeight="700" sx={{ fontSize: '0.9rem' }}>{department.name}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Statistics */}
      <Container maxWidth="xl" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {stats.map((item) => (
            <Grid item xs={12} md={4} key={item.title}>
              <Box sx={{ textAlign: 'center', p: 4 }}>
                <Typography variant="h2" fontWeight="900" sx={{ color: '#0b8b82', mb: 1 }}>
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
      <Box sx={{ bgcolor: '#0f172a', py: 6, borderTop: '4px solid #0b8b82' }}>
        <Container maxWidth="xl">
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={3}>
            <Box>
              <Typography variant="h5" fontWeight="900" sx={{ color: '#fff', mb: 1 }}>MEDLIFE</Typography>
              <Typography sx={{ color: '#94a3b8' }}>Compassionate care, advanced technology, and trusted medical excellence.</Typography>
            </Box>
            <Stack spacing={1} sx={{ textAlign: { md: 'right' } }}>
              <Typography sx={{ color: '#94a3b8' }}>Email: info@medlife.com</Typography>
              <Typography sx={{ color: '#94a3b8' }}>Phone: +91 9876543210</Typography>
              <Typography sx={{ color: '#94a3b8' }}>© 2026 All Rights Reserved</Typography>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;