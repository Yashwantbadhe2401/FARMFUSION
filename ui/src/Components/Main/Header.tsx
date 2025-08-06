import React from 'react';
import {
  Facebook, Instagram, WhatsApp, Twitter,
  Email, Phone, LocationOn,
} from '@mui/icons-material';
import {
  Box, Typography, IconButton, Tooltip,
  Container,
} from '@mui/material';
import { styled } from '@mui/material/styles';

// Styled components
const StyledHeader = styled('header')(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  padding: theme.spacing(1.5),
  boxShadow: theme.shadows[1],
}));

const FlexRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: theme.spacing(2),
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
}));

const Logo = styled('img')(({ theme }) => ({
  height: 100, // Increased the height of the logo
  [theme.breakpoints.down('sm')]: {
    height: 60, // Adjusted height for small screens
  },
  width: 'auto',
  borderRadius: 8,
  mixBlendMode: 'multiply',
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'scale(1.05)',
  },
}));

const InfoBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const SocialIcon = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  margin: theme.spacing(0.5),
  transition: 'transform 0.2s ease-in-out',
  '&:hover': {
    transform: 'scale(1.1)',
  },
}));

const Header = () => {
  return (
    <StyledHeader>
      <Container maxWidth="xl">
        <FlexRow>
          {/* Logo */}
          <Box>
            <Logo src="/logo.png" alt="Company Logo" />
          </Box>

          {/* Contact Info */}
          <Box display="flex" flexWrap="wrap" gap={2} justifyContent="center">
            <InfoBox>
              <Email color="success" />
              <Typography variant="body2">farmfusion@gmail.com</Typography>
            </InfoBox>
            <InfoBox>
              <Phone color="success" />
              <Typography variant="body2">+91 7499785562</Typography>
            </InfoBox>
            <InfoBox>
              <LocationOn color="success" />
              <Typography variant="body2">423601 Kopargaon</Typography>
            </InfoBox>
          </Box>

          {/* Social Media Icons */}
          <Box>
            <Tooltip title="Facebook">
              <SocialIcon aria-label="Facebook">
                <Facebook fontSize="medium" sx={{ color: '#3b5998' }} />
              </SocialIcon>
            </Tooltip>
            <Tooltip title="Instagram">
              <SocialIcon aria-label="Instagram">
                <Instagram fontSize="medium" sx={{ color: '#E1306C' }} />
              </SocialIcon>
            </Tooltip>
            <Tooltip title="WhatsApp">
              <SocialIcon aria-label="WhatsApp">
                <WhatsApp fontSize="medium" sx={{ color: '#25D366' }} />
              </SocialIcon>
            </Tooltip>
            <Tooltip title="Twitter">
              <SocialIcon aria-label="Twitter">
                <Twitter fontSize="medium" sx={{ color: '#1DA1F2' }} />
              </SocialIcon>
            </Tooltip>
          </Box>
        </FlexRow>
      </Container>
    </StyledHeader>
  );
};

export default Header;