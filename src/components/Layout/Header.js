import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Fade,
  Zoom
} from '@mui/material';
import {
  ShoppingCart as ShoppingCartIcon,
  Menu as MenuIcon,
  Store as StoreIcon,
  Dashboard as DashboardIcon,
  ExitToApp as LogoutIcon,
  Home as HomeIcon,
  Assignment as AssignmentIcon,
  Brightness4 as Brightness4Icon,
  Brightness7 as Brightness7Icon
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';
import { Link, useNavigate } from 'react-router-dom';
import { getKeycloak } from '../../keycloak';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
}));

const StyledButton = styled(Button)(({ theme }) => ({
  color: '#333',
  textTransform: 'none',
  borderRadius: 25,
  px: 3,
  py: 1,
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    color: theme.palette.primary.main,
  },
}));

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  color: '#333',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    color: theme.palette.primary.main,
  },
}));

function Header() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user'));
  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogin = () => {
    navigate('/login'); // 👈 redirige vers la page de login personnalisée
  };

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('auth-storage');

    // Also logout from Keycloak if available
    const kc = getKeycloak();
    if (kc && kc.authenticated) {
      kc.logout({ redirectUri: window.location.origin });
    } else {
      // If not authenticated, just redirect to home
      navigate('/');
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const drawer = (
    <Box sx={{ width: 280, pt: 2 }}>
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
          E-Commerce
        </Typography>
      </Box>
      <Divider />
      <List>
        <ListItemButton component={Link} to="/" onClick={handleDrawerToggle}>
          <ListItemIcon><HomeIcon color="primary" /></ListItemIcon>
          <ListItemText primary="Home" />
        </ListItemButton>
        <ListItemButton component={Link} to="/products" onClick={handleDrawerToggle}>
          <ListItemIcon><StoreIcon color="primary" /></ListItemIcon>
          <ListItemText primary="Products" />
        </ListItemButton>
        {user && (
          <>
            <ListItemButton component={Link} to="/cart" onClick={handleDrawerToggle}>
              <ListItemIcon>
                <Badge badgeContent={cart.length} color="error">
                  <ShoppingCartIcon color="primary" />
                </Badge>
              </ListItemIcon>
              <ListItemText primary="Cart" />
            </ListItemButton>
            <ListItemButton component={Link} to="/orders" onClick={handleDrawerToggle}>
              <ListItemIcon><AssignmentIcon color="primary" /></ListItemIcon>
              <ListItemText primary="My Orders" />
            </ListItemButton>
          </>
        )}
      </List>
      
      {user && (
        <>
          <Divider />
          <List>
            {user.role === 'ADMIN' && (
              <ListItemButton component={Link} to="/admin-dashboard" onClick={handleDrawerToggle}>
                <ListItemIcon><DashboardIcon color="secondary" /></ListItemIcon>
                <ListItemText primary="Admin Dashboard" />
              </ListItemButton>
            )}
            <ListItemButton onClick={handleLogout}>
              <ListItemIcon><LogoutIcon color="error" /></ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </List>
        </>
      )}
    </Box>
  );

  return (
    <>
      <StyledAppBar position="sticky">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Logo and Navigation */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Zoom in={true}>
                <Typography
                  variant="h6"
                  component={Link}
                  to="/"
                  sx={{
                    fontWeight: 'bold',
                    color: 'primary.main',
                    textDecoration: 'none',
                    mr: 4,
                    fontSize: '1.5rem',
                  }}
                >
                  🛍️ E-Shop
                </Typography>
            </Zoom>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
              <Fade in={true} timeout={800}>
                <StyledButton component={Link} to="/">
                  Home
                </StyledButton>
              </Fade>
              <Fade in={true} timeout={1000}>
                <StyledButton component={Link} to="/products">
                  Products
                </StyledButton>
              </Fade>
              {user && (
                <Fade in={true} timeout={1200}>
                  <StyledButton component={Link} to="/cart">
                    Cart
                  </StyledButton>
                </Fade>
              )}
            </Box>
          </Box>

          {/* Right Side Icons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Dark Mode Toggle */}
            <StyledIconButton onClick={toggleDarkMode}>
              {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </StyledIconButton>

            {/* Cart Icon - only show if user is logged in */}
            {user && (
              <Fade in={true} timeout={1400}>
                <StyledIconButton component={Link} to="/cart">
                  <Badge badgeContent={cart.length} color="error">
                    <ShoppingCartIcon />
                  </Badge>
                </StyledIconButton>
              </Fade>
            )}

            {/* User Menu or Login/Register */}
            {user ? (
              <>
                <Fade in={true} timeout={1600}>
                  <StyledIconButton component={Link} to="/orders">
                    <AssignmentIcon />
                  </StyledIconButton>
                </Fade>
                
                {user.role === 'ADMIN' && (
                  <Fade in={true} timeout={1800}>
                    <StyledButton
                      component={Link}
                      to="/admin-dashboard"
                      variant="contained"
                      size="small"
                      sx={{ 
                        background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        ml: 1
                      }}
                    >
                      Admin
                    </StyledButton>
                  </Fade>
                )}

                <Fade in={true} timeout={2000}>
                  <StyledIconButton onClick={handleMenuOpen}>
                    <Avatar
                      sx={{ 
                        width: 32, 
                        height: 32, 
                        background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                        fontSize: '14px'
                      }}
                    >
                      {user.username?.charAt(0).toUpperCase()}
                    </Avatar>
                  </StyledIconButton>
                </Fade>

                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  PaperProps={{
                    sx: {
                      borderRadius: 3,
                      boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
                      mt: 1,
                    },
                  }}
                >
                  <MenuItem onClick={handleMenuClose}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar
                        sx={{ 
                          width: 24, 
                          height: 24, 
                          mr: 2,
                          background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                          fontSize: '12px'
                        }}
                      >
                        {user.username?.charAt(0).toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {user.username}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {user.email}
                        </Typography>
                      </Box>
                    </Box>
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout}>
                    <LogoutIcon sx={{ mr: 1, color: 'error.main' }} />
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Fade in={true} timeout={1600}>
                  <StyledButton onClick={handleLogin}>
                    Se connecter
                  </StyledButton>
                </Fade>
                <Fade in={true} timeout={1800}>
                  <StyledButton
                    component={Link}
                    to="/register"
                    variant="outlined"
                    sx={{ borderRadius: 25 }}
                  >
                    Register
                  </StyledButton>
                </Fade>
              </Box>
            )}

            {/* Mobile Menu */}
            <StyledIconButton
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' } }}
            >
              <MenuIcon />
            </StyledIconButton>
          </Box>
        </Toolbar>
      </StyledAppBar>

       {/* Mobile Drawer */}
       <Drawer
         anchor="right"
         open={mobileOpen}
         onClose={handleDrawerToggle}
         ModalProps={{
           keepMounted: true,
         }}
         PaperProps={{
           sx: {
             background: 'rgba(255, 255, 255, 0.95)',
             backdropFilter: 'blur(10px)',
           },
         }}
       >
         {drawer}
       </Drawer>
     </>
   );
 }
 
 export default Header;