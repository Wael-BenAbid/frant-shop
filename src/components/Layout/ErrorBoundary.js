import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Alert,
  Card,
  CardContent,
  IconButton
} from '@mui/material';
import {
  Error as ErrorIcon,
  Refresh as RefreshIcon,
  Home as HomeIcon,
  BugReport as BugReportIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  borderRadius: '20px',
  boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
  border: '1px solid rgba(255, 255, 255, 0.18)',
  textAlign: 'center',
  padding: theme.spacing(4),
}));

const GradientButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
  border: 0,
  borderRadius: 50,
  boxShadow: '0 3px 5px 2px rgba(102, 126, 234, .3)',
  color: 'white',
  height: 48,
  padding: '0 30px',
  '&:hover': {
    background: 'linear-gradient(45deg, #667eea 0%, #5a4a8a 100%)',
  },
}));

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorCount: 0
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Catch errors in any components below and re-render with error message
    this.setState({
      error: error,
      errorInfo: errorInfo,
      errorCount: this.state.errorCount + 1
    });

    // Log error details to console for debugging
    console.error('Error caught by ErrorBoundary:', error);
    console.error('Error info:', errorInfo);

    // You can also log error details to an error reporting service here
    // Example: logErrorToMyService(error, errorInfo);
  }

  handleReset = () => {
    // Reset the error boundary state
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    });
  };

  handleGoHome = () => {
    // Navigate to home page
    window.location.href = '/';
  };

  handleRefresh = () => {
    // Refresh the page
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // Error path - render custom error UI
      return (
        <Box
          sx={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 2,
          }}
        >
          <Container maxWidth="sm">
            <StyledCard>
              <Box sx={{ mb: 3 }}>
                <ErrorIcon
                  sx={{
                    fontSize: 80,
                    color: 'error.main',
                    mb: 2,
                    animation: 'pulse 2s infinite',
                  }}
                />
              </Box>

              <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: 'error.main' }}>
                Oops! Something went wrong
              </Typography>

              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                We're sorry, but something unexpected happened. Our team has been notified and we're working to fix this issue.
              </Typography>

              {/* Error Details (only in development) */}
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 3,
                    textAlign: 'left',
                    backgroundColor: 'rgba(211, 47, 47, 0.1)',
                    '& .MuiAlert-message': {
                      width: '100%',
                      overflow: 'auto',
                    },
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Error Details:
                  </Typography>
                  <Typography variant="body2" component="div" sx={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>
                    <strong>Error:</strong> {this.state.error.toString()}
                  </Typography>
                  {this.state.errorInfo && (
                    <Typography variant="body2" component="div" sx={{ fontFamily: 'monospace', fontSize: '0.7rem', mt: 1 }}>
                      <strong>Component Stack:</strong>
                      <br />
                      {this.state.errorInfo.componentStack}
                    </Typography>
                  )}
                </Alert>
              )}

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <GradientButton
                  variant="contained"
                  startIcon={<RefreshIcon />}
                  onClick={this.handleRefresh}
                >
                  Refresh Page
                </GradientButton>

                <GradientButton
                  variant="contained"
                  startIcon={<HomeIcon />}
                  onClick={this.handleGoHome}
                  sx={{
                    background: 'linear-gradient(45deg, #fe6b8b 30%, #ff8e53 90%)',
                  }}
                >
                  Go Home
                </GradientButton>
              </Box>

              {/* Additional Help Text */}
              <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid rgba(0, 0, 0, 0.1)' }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  If the problem persists, please contact our support team.
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Error ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
                </Typography>
              </Box>
            </StyledCard>
          </Container>
        </Box>
      );
    }

    // Normally, just render children
    return this.props.children;
  }
}

// Functional component wrapper for easier usage
export const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2,
      }}
    >
      <Container maxWidth="sm">
        <StyledCard>
          <ErrorIcon
            sx={{
              fontSize: 80,
              color: 'error.main',
              mb: 2,
              animation: 'pulse 2s infinite',
            }}
          />

          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: 'error.main' }}>
            Something went wrong
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {error?.message || 'An unexpected error occurred.'}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <GradientButton
              variant="contained"
              startIcon={<RefreshIcon />}
              onClick={resetErrorBoundary}
            >
              Try Again
            </GradientButton>
          </Box>
        </StyledCard>
      </Container>
    </Box>
  );
};

export default ErrorBoundary;