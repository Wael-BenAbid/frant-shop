import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Container,
  Grid,
  Link,
  Alert,
  Avatar,
  IconButton,
  InputAdornment,
  Divider
} from '@mui/material';
import {
  Person as PersonIcon,
  Lock as LockIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Google as GoogleIcon,
  Facebook as FacebookIcon,
  Login as LoginIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import api from '../../services/api';
import { 
  fadeInUp, 
  fadeInLeft, 
  fadeInRight, 
  bounceIn, 
  rotateAndScale,
  waveIn
} from '../../utils/animations';

const StyledCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  borderRadius: '20px',
  boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
  border: '1px solid rgba(255, 255, 255, 0.18)',
}));

const GradientButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
  border: 0,
  borderRadius: 50,
  boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)',
  color: 'white',
  height: 48,
  padding: '0 30px',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(45deg, #FE6B8B 40%, #FF8E53 100%)',
    transform: 'scale(1.05)',
    boxShadow: '0 6px 20px 4px rgba(255, 105, 135, .4)',
  },
}));

const SocialButton = styled(Button)(({ theme }) => ({
  borderRadius: 50,
  textTransform: 'none',
  border: '1px solid #e0e0e0',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: '#f5f5f5',
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
}));

// Composant d'animation de fond flottant
const FloatingOrb = ({ delay, duration, size, left, top, color }) => (
  <motion.div
    style={{
      position: 'absolute',
      width: size,
      height: size,
      borderRadius: '50%',
      background: color,
      left: left,
      top: top,
      filter: 'blur(60px)',
      opacity: 0.3,
    }}
    animate={{
      y: [0, -30, 0],
      x: [0, 20, 0],
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration: duration,
      delay: delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

function ModernLogin() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/api/users/login', formData);
      localStorage.setItem('user', JSON.stringify(response.data));
      localStorage.setItem('token', response.data.token);
      setSuccess(true);
      
      setTimeout(() => {
        window.location.href = response.data.role === 'ADMIN' ? '/admin-dashboard' : '/';
      }, 1000);
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Orbes flottants animés */}
      <FloatingOrb delay={0} duration={8} size="300px" left="10%" top="20%" color="rgba(255, 107, 139, 0.3)" />
      <FloatingOrb delay={2} duration={10} size="250px" left="70%" top="60%" color="rgba(142, 110, 239, 0.3)" />
      <FloatingOrb delay={4} duration={12} size="200px" left="50%" top="10%" color="rgba(255, 142, 83, 0.3)" />
      
      {/* Particules animées */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.6)',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <Container maxWidth="sm">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
        >
          <StyledCard>
            <CardContent sx={{ p: 4 }}>
              {/* Header avec animation */}
              <Box textAlign="center" mb={4}>
                <motion.div
                  variants={bounceIn}
                  initial="initial"
                  animate="animate"
                >
                  <Avatar
                    sx={{
                      mx: 'auto',
                      mb: 2,
                      width: 80,
                      height: 80,
                      background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
                    }}
                  >
                    <LoginIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                </motion.div>
                
                <motion.div {...waveIn(0.2)}>
                  <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Welcome Back
                  </Typography>
                </motion.div>
                
                <motion.div {...waveIn(0.4)}>
                  <Typography variant="body2" color="text.secondary">
                    Sign in to continue to your account
                  </Typography>
                </motion.div>
              </Box>

              {/* Social Login avec animations */}
              <motion.div {...waveIn(0.6)}>
                <Box mb={3}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <SocialButton
                          fullWidth
                          variant="outlined"
                          startIcon={<GoogleIcon sx={{ color: '#db4437' }} />}
                          onClick={() => handleSocialLogin('Google')}
                        >
                          Google
                        </SocialButton>
                      </motion.div>
                    </Grid>
                    <Grid item xs={6}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <SocialButton
                          fullWidth
                          variant="outlined"
                          startIcon={<FacebookIcon sx={{ color: '#4267B2' }} />}
                          onClick={() => handleSocialLogin('Facebook')}
                        >
                          Facebook
                        </SocialButton>
                      </motion.div>
                    </Grid>
                  </Grid>
                  
                  <Divider sx={{ my: 3 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ px: 2 }}>
                      OR
                    </Typography>
                  </Divider>
                </Box>
              </motion.div>

              {/* Login Form avec animations */}
              <Box component="form" onSubmit={handleSubmit}>
                <motion.div {...fadeInLeft}>
                  <TextField
                    fullWidth
                    label="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 2 }}
                  />
                </motion.div>

                <motion.div {...fadeInRight}>
                  <TextField
                    fullWidth
                    label="Password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    required
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={handleClickShowPassword}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 3 }}
                  />
                </motion.div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Alert severity="error" sx={{ mb: 2 }}>
                      {error}
                    </Alert>
                  </motion.div>
                )}

                {success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Alert severity="success" sx={{ mb: 2 }}>
                      Login successful! Redirecting...
                    </Alert>
                  </motion.div>
                )}

                <motion.div
                  {...waveIn(0.8)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <GradientButton
                    type="submit"
                    fullWidth
                    disabled={loading}
                    sx={{ mb: 2 }}
                  >
                    {loading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        🔄
                      </motion.div>
                    ) : (
                      'Sign In'
                    )}
                  </GradientButton>
                </motion.div>
              </Box>

              {/* Additional Links avec animations */}
              <motion.div {...waveIn(1.0)}>
                <Box textAlign="center" mt={3}>
                  <Link href="#" variant="body2" sx={{ 
                    mr: 2,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                    }
                  }}>
                    Forgot password?
                  </Link>
                  <Link href="/register" variant="body2" sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                    }
                  }}>
                    Don't have an account? Sign Up
                  </Link>
                </Box>
              </motion.div>
            </CardContent>
          </StyledCard>
        </motion.div>
      </Container>
    </Box>
  );
}

export default ModernLogin;
