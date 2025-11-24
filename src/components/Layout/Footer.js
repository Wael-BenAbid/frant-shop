import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
  Paper,
  Button,
  TextField,
  Chip
} from '@mui/material';
import {
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  LinkedIn as LinkedInIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationOnIcon,
  Send as SendIcon,
  Store as StoreIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const StyledFooter = styled(Paper)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  borderRadius: 0,
  boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.1)',
  marginTop: 'auto',
}));

const StyledLink = styled(Link)(({ theme }) => ({
  color: 'rgba(255, 255, 255, 0.8)',
  textDecoration: 'none',
  display: 'block',
  mb: 1,
  '&:hover': {
    color: 'white',
    textDecoration: 'underline',
  },
}));

const SocialIconButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
  color: 'white',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    transform: 'translateY(-2px)',
  },
  transition: 'all 0.3s ease',
}));

const NewsletterButton = styled(Button)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
  color: 'white',
  borderRadius: 25,
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
}));

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Add newsletter subscription logic here
    console.log('Newsletter subscription submitted');
  };

  return (
    <StyledFooter>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ mb: 3 }}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
                <StoreIcon sx={{ mr: 1 }} />
                E-Shop
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', mb: 2 }}>
                Your premier destination for quality products and exceptional service. 
                Experience the future of online shopping with us.
              </Typography>
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <LocationOnIcon sx={{ mr: 1, fontSize: 16 }} />
                123 Shopping Street, Commerce City, CC 12345
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <PhoneIcon sx={{ mr: 1, fontSize: 16 }} />
                +1 (555) 123-4567
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                <EmailIcon sx={{ mr: 1, fontSize: 16 }} />
                support@eshop.com
              </Typography>
            </Box>

            {/* Social Media Icons */}
            <Box sx={{ mt: 3 }}>
              <SocialIconButton>
                <FacebookIcon />
              </SocialIconButton>
              <SocialIconButton>
                <TwitterIcon />
              </SocialIconButton>
              <SocialIconButton>
                <InstagramIcon />
              </SocialIconButton>
              <SocialIconButton>
                <LinkedInIcon />
              </SocialIconButton>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Quick Links
            </Typography>
            <StyledLink href="/">Home</StyledLink>
            <StyledLink href="/products">Products</StyledLink>
            <StyledLink href="/cart">Cart</StyledLink>
            <StyledLink href="/orders">Orders</StyledLink>
            <StyledLink href="/about">About Us</StyledLink>
            <StyledLink href="/contact">Contact</StyledLink>
          </Grid>

          {/* Categories */}
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Categories
            </Typography>
            <StyledLink href="/products?category=electronics">Electronics</StyledLink>
            <StyledLink href="/products?category=clothing">Clothing</StyledLink>
            <StyledLink href="/products?category=home">Home & Garden</StyledLink>
            <StyledLink href="/products?category=books">Books</StyledLink>
            <StyledLink href="/products?category=sports">Sports</StyledLink>
            <StyledLink href="/products?category=toys">Toys & Games</StyledLink>
          </Grid>

          {/* Customer Service */}
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Customer Service
            </Typography>
            <StyledLink href="/help">Help Center</StyledLink>
            <StyledLink href="/shipping">Shipping Info</StyledLink>
            <StyledLink href="/returns">Returns</StyledLink>
            <StyledLink href="/privacy">Privacy Policy</StyledLink>
            <StyledLink href="/terms">Terms of Service</StyledLink>
            <StyledLink href="/faq">FAQ</StyledLink>
          </Grid>

          {/* Newsletter */}
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Newsletter
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', mb: 2 }}>
              Subscribe to get special offers and updates
            </Typography>
            <Box component="form" onSubmit={handleNewsletterSubmit} sx={{ mb: 2 }}>
              <TextField
                fullWidth
                placeholder="Your email"
                variant="outlined"
                size="small"
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: 2,
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.5)',
                    },
                    '& input': {
                      color: 'white',
                      '&::placeholder': {
                        color: 'rgba(255, 255, 255, 0.7)',
                      },
                    },
                  },
                }}
                InputProps={{
                  endAdornment: (
                    <NewsletterButton type="submit" size="small">
                      <SendIcon sx={{ fontSize: 16 }} />
                    </NewsletterButton>
                  ),
                }}
              />
            </Box>
            
            <Box>
              <Chip
                label="Secure Payment"
                size="small"
                sx={{ mr: 1, mb: 1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              />
              <Chip
                label="Fast Delivery"
                size="small"
                sx={{ mr: 1, mb: 1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              />
              <Chip
                label="24/7 Support"
                size="small"
                sx={{ mr: 1, mb: 1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              />
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />

        {/* Bottom Section */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
            © {currentYear} E-Shop. All rights reserved.
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, mt: { xs: 2, md: 0 } }}>
            <StyledLink href="/privacy" sx={{ display: 'inline' }}>
              Privacy Policy
            </StyledLink>
            <StyledLink href="/terms" sx={{ display: 'inline' }}>
              Terms
            </StyledLink>
            <StyledLink href="/cookies" sx={{ display: 'inline' }}>
              Cookies
            </StyledLink>
          </Box>
        </Box>
      </Container>
    </StyledFooter>
  );
}

export default Footer;