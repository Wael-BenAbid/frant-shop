import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  Divider,
  Stepper,
  Step,
  StepLabel,
  Chip
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Lock as LockIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Google as GoogleIcon,
  Facebook as FacebookIcon,
  PersonAdd as PersonAddIcon,
  Check as CheckIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import api from '../../services/api';
import { 
  flipIn, 
  sweepIn, 
  elasticIn, 
  fadeRotate,
  slideHorizontal,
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
  background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
  border: 0,
  borderRadius: 50,
  boxShadow: '0 3px 5px 2px rgba(102, 126, 234, .3)',
  color: 'white',
  height: 48,
  padding: '0 30px',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(45deg, #667eea 0%, #5a4a8a 100%)',
    transform: 'scale(1.05)',
    boxShadow: '0 6px 20px 4px rgba(102, 126, 234, .4)',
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

// Composants d'animation de fond flottant avec forme différente
const FloatingShape = ({ delay, duration, size, left, top, shape }) => (
  <motion.div
    style={{
      position: 'absolute',
      width: size,
      height: size,
      borderRadius: shape === 'circle' ? '50%' : '20%',
      background: 'linear-gradient(135deg, rgba(255, 154, 158, 0.3), rgba(254, 207, 239, 0.3))',
      left: left,
      top: top,
      filter: 'blur(50px)',
      transform: shape === 'square' ? 'rotate(45deg)' : 'none',
    }}
    animate={{
      y: [0, -40, 0],
      x: [0, 30, 0],
      rotate: [0, 360, 0],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration: duration,
      delay: delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

function ModernRegister() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const steps = ['Account Info', 'Personal Info', 'Security'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const validateStep = () => {
    switch (activeStep) {
      case 0:
        if (!formData.username || !formData.email) {
          setError('Username and email are required');
          return false;
        }
        if (!/\S+@\S+\.\S+/.test(formData.email)) {
          setError('Please enter a valid email address');
          return false;
        }
        break;
      case 1:
        if (!formData.firstName || !formData.lastName) {
          setError('First name and last name are required');
          return false;
        }
        break;
      case 2:
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters long');
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          return false;
        }
        break;
      default:
        return true;
    }
    setError('');
    return true;
  };

  const handleNextStep = () => {
    if (validateStep()) {
      if (activeStep === steps.length - 1) {
        handleSubmit();
      } else {
        handleNext();
      }
    }
  };

  const handleSubmit = async () => {
    setError('');
    setLoading(true);

    try {
      const { confirmPassword, ...registerData } = formData;
      const response = await api.post('/users/register', registerData);
      setSuccess(true);
      
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Register with ${provider}`);
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <motion.div
            key="step0"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <Box>
              <motion.div {...waveIn(0.1)}>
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
              <motion.div {...waveIn(0.2)}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  margin="normal"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </motion.div>
            </Box>
          </motion.div>
        );
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: -90 }}
            transition={{ duration: 0.6 }}
          >
            <Box>
              <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                  <motion.div {...waveIn(0.1)}>
                    <TextField
                      fullWidth
                      label="First Name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      margin="normal"
                    />
                  </motion.div>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <motion.div {...waveIn(0.2)}>
                    <TextField
                      fullWidth
                      label="Last Name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      margin="normal"
                    />
                  </motion.div>
                </Grid>
              </Grid>
              <motion.div {...waveIn(0.3)}>
                <TextField
                  fullWidth
                  label="Phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  margin="normal"
                />
              </motion.div>
              <motion.div {...waveIn(0.4)}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  multiline
                  rows={2}
                  margin="normal"
                />
              </motion.div>
            </Box>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5 }}
          >
            <Box>
              <motion.div {...waveIn(0.1)}>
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
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{ mb: 2 }}
                />
              </motion.div>
              <motion.div {...waveIn(0.2)}>
                <TextField
                  fullWidth
                  label="Confirm Password"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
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
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          edge="end"
                        >
                          {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </motion.div>
              <motion.div {...waveIn(0.3)}>
                <Box sx={{ mt: 2 }}>
                  <Chip
                    icon={<CheckIcon />}
                    label="At least 6 characters"
                    size="small"
                    color={formData.password.length >= 6 ? 'success' : 'default'}
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                  />
                  <Chip
                    icon={<CheckIcon />}
                    label="Passwords match"
                    size="small"
                    color={formData.password === formData.confirmPassword && formData.password ? 'success' : 'default'}
                    variant="outlined"
                    sx={{ mb: 1 }}
                  />
                </Box>
              </motion.div>
            </Box>
          </motion.div>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Formes flottantes animées */}
      <FloatingShape delay={0} duration={10} size="250px" left="5%" top="10%" shape="circle" />
      <FloatingShape delay={2} duration={12} size="200px" left="80%" top="70%" shape="square" />
      <FloatingShape delay={4} duration={14} size="180px" left="60%" top="5%" shape="circle" />
      <FloatingShape delay={1} duration={11} size="220px" left="15%" top="75%" shape="square" />
      
      {/* Particules étoiles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: '3px',
            height: '3px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.8)',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 2 + 1,
            delay: Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <Container maxWidth="md">
        <motion.div
          initial="initial"
          animate="animate"
          variants={flipIn}
        >
          <StyledCard>
            <CardContent sx={{ p: 4 }}>
              {/* Header avec animation */}
              <Box textAlign="center" mb={4}>
                <motion.div
                  variants={elasticIn}
                  initial="initial"
                  animate="animate"
                >
                  <Avatar
                    sx={{
                      mx: 'auto',
                      mb: 2,
                      width: 80,
                      height: 80,
                      background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                    }}
                  >
                    <PersonAddIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                </motion.div>
                
                <motion.div {...waveIn(0.2)}>
                  <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Create Account
                  </Typography>
                </motion.div>
                
                <motion.div {...waveIn(0.4)}>
                  <Typography variant="body2" color="text.secondary">
                    Join us today and start your journey
                  </Typography>
                </motion.div>
              </Box>

              {/* Social Login avec animations */}
              <motion.div {...sweepIn}>
                <Box mb={3}>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 6 }}>
                      <motion.div
                        whileHover={{ scale: 1.05, rotate: 2 }}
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
                    <Grid size={{ xs: 6 }}>
                      <motion.div
                        whileHover={{ scale: 1.05, rotate: -2 }}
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

              {/* Stepper avec animation */}
              <motion.div {...waveIn(0.6)}>
                <Box sx={{ mb: 4 }}>
                  <Stepper activeStep={activeStep} alternativeLabel>
                    {steps.map((label, index) => (
                      <Step key={label}>
                        <StepLabel>
                          <motion.div
                            animate={activeStep === index ? { scale: [1, 1.1, 1] } : {}}
                            transition={{ duration: 0.5 }}
                          >
                            {label}
                          </motion.div>
                        </StepLabel>
                      </Step>
                    ))}
                  </Stepper>
                </Box>
              </motion.div>

              {/* Form Content avec AnimatePresence */}
              <Box>
                <AnimatePresence mode="wait">
                  {getStepContent(activeStep)}
                </AnimatePresence>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Alert severity="error" sx={{ mb: 2, mt: 2 }}>
                      {error}
                    </Alert>
                  </motion.div>
                )}

                {success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <Alert severity="success" sx={{ mb: 2, mt: 2 }}>
                      Account created successfully! Redirecting to login...
                    </Alert>
                  </motion.div>
                )}

                {/* Action Buttons avec animations */}
                <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      color="inherit"
                      disabled={activeStep === 0}
                      onClick={handleBack}
                      sx={{ mr: 1 }}
                    >
                      Back
                    </Button>
                  </motion.div>
                  <Box sx={{ flex: '1 1 auto' }} />
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <GradientButton
                      onClick={handleNextStep}
                      disabled={loading}
                    >
                      {loading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          ⚙️
                        </motion.div>
                      ) : (
                        activeStep === steps.length - 1 ? 'Create Account' : 'Next'
                      )}
                    </GradientButton>
                  </motion.div>
                </Box>
              </Box>

              {/* Additional Links avec animation */}
              <motion.div {...waveIn(1.0)}>
                <Box textAlign="center" mt={3}>
                  <Link href="/login" variant="body2" sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                    }
                  }}>
                    Already have an account? Sign In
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

export default ModernRegister;
