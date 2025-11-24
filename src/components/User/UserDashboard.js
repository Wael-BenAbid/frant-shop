  import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  Button,
  TextField,
  IconButton,
  Badge,
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Rating,
  Fab,
  Zoom,
  Container
} from '@mui/material';
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  ShoppingCart as ShoppingCartIcon,
  Favorite as FavoriteIcon,
  Home as HomeIcon,
  Category as CategoryIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  ExitToApp as ExitToAppIcon,
  ArrowUpward as ArrowUpwardIcon,
  FilterList as FilterListIcon,
  Sort as SortIcon,
  Login as LoginIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import api, { cartAPI } from '../../services/api';

const StyledCard = styled(Card)(({ theme }) => ({
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[8],
  },
  borderRadius: '16px',
  overflow: 'hidden',
}));

const HeroSection = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: theme.spacing(8, 0),
  textAlign: 'center',
  marginBottom: theme.spacing(4),
}));

function ModernUserDashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');
  const isAuthenticated = !!token;

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/api/products');
      setProducts(response.data.content || response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/api/categories');
      setCategories(response.data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const toggleFavorite = (productId) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = async (productId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      await cartAPI.addToCart(productId);
      // Update cart items count or show notification
      setCartItems(prev => [...prev, { productId, quantity: 1 }]);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategoryId || String(product.category?.id) === String(selectedCategoryId);
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      default:
        return 0;
    }
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Instead of reload, navigate and let the app handle state reset
    navigate('/', { replace: true });
    // Force a clean state reset
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  const baseDrawerItems = [
    { text: 'Home', icon: <HomeIcon />, onClick: () => { setSelectedCategoryId(''); setDrawerOpen(false); }, key: 'home' },
    { text: 'Profile', icon: <PersonIcon />, onClick: () => { navigate('/profile'); setDrawerOpen(false); }, key: 'profile' },
    { text: 'Categories', icon: <CategoryIcon />, onClick: () => { setDrawerOpen(false); }, key: 'categories' },
    { text: 'Settings', icon: <SettingsIcon />, onClick: () => { setDrawerOpen(false); }, key: 'settings' },
  ];

  const drawerItems = isAuthenticated
    ? [...baseDrawerItems, { text: 'Logout', icon: <ExitToAppIcon />, onClick: () => { handleLogout(); setDrawerOpen(false); }, key: 'logout' }]
    : baseDrawerItems;

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* App Bar */}
      <AppBar position="sticky" sx={{ background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)' }}>
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => setDrawerOpen(true)}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            E-Commerce Store
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <TextField
              placeholder="Search products..."
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />,
              }}
              sx={{ backgroundColor: 'white', borderRadius: 1, width: 300 }}
            />
            
            <IconButton color="inherit">
              <Badge badgeContent={favorites.length} color="error">
                <FavoriteIcon />
              </Badge>
            </IconButton>
            
            <IconButton color="inherit">
              <Badge badgeContent={cartItems.reduce((sum, item) => sum + item.quantity, 0)} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 250 }}>
          <Box sx={{ p: 2, textAlign: 'center', background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)', color: 'white' }}>
            <Typography variant="h6">Menu</Typography>
          </Box>
          <List>
            {drawerItems.map((item) => (
              <ListItem button key={item.key} onClick={item.onClick}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Welcome to Our Store
          </Typography>
          <Typography variant="h5" component="p" sx={{ mb: 4 }}>
            Discover amazing products at unbeatable prices
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                background: 'white',
                color: '#FE6B8B',
                '&:hover': { background: '#f5f5f5' },
                px: 4,
                py: 1.5
              }}
              onClick={() => document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' })}
            >
              Shop Now
            </Button>
            {!isAuthenticated && (
              <Button
                variant="outlined"
                size="large"
                startIcon={<LoginIcon />}
                sx={{
                  borderColor: 'white',
                  color: 'white',
                  '&:hover': {
                    borderColor: '#f5f5f5',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                  },
                  px: 4,
                  py: 1.5
                }}
                onClick={() => navigate('/login')}
              >
                Se connecter
              </Button>
            )}
          </Box>
        </Container>
      </HeroSection>

      {/* Filters Section */}
      <Container maxWidth="lg" sx={{ mb: 4 }}>
        <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                fullWidth
                select
                label="Category"
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
                SelectProps={{ native: true }}
                InputProps={{
                  startAdornment: <FilterListIcon sx={{ mr: 1, color: 'action.active' }} />,
                }}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                fullWidth
                select
                label="Sort By"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                SelectProps={{ native: true }}
                InputProps={{
                  startAdornment: <SortIcon sx={{ mr: 1, color: 'action.active' }} />,
                }}
              >
                <option value="name">Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                {filteredProducts.length} products found
              </Typography>
            </Grid>
          </Grid>
        </Card>
      </Container>

      {/* Products Section */}
      <Container maxWidth="lg" id="products-section">
        <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
          Featured Products
        </Typography>
        
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
            <Typography>Loading products...</Typography>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {filteredProducts.map((product) => (
              <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
                <StyledCard>
                  <CardMedia
                    component="img"
                    height="200"
                    image={product.imageUrl || 'https://via.placeholder.com/200x200?text=Product'}
                    alt={product.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                      {product.name}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {product.description?.substring(0, 100)}...
                    </Typography>
                    
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                      <Chip 
                        label={product.category?.name || 'Uncategorized'} 
                        size="small" 
                        sx={{ background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)', color: 'white' }}
                      />
                      <Typography variant="h6" sx={{ color: '#1976d2', fontWeight: 'bold' }}>
                        ${product.price}
                      </Typography>
                    </Box>
                    
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                      <Rating value={product.rating || 4} readOnly size="small" />
                      <Box>
                        <IconButton onClick={() => toggleFavorite(product.id)} color="error">
                          <FavoriteIcon />
                        </IconButton>
                        <IconButton onClick={() => addToCart(product.id)} color="primary">
                          <ShoppingCartIcon />
                        </IconButton>
                      </Box>
                    </Box>
                  </CardContent>
                </StyledCard>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      {/* Scroll to top */}
      <Zoom in={showScrollTop}>
        <Fab 
          color="primary" 
          size="small" 
          onClick={scrollToTop} 
          sx={{ position: 'fixed', bottom: 24, right: 24 }}
        >
          <ArrowUpwardIcon />
        </Fab>
      </Zoom>
    </Box>
  );
}

export default ModernUserDashboard;