import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, CircularProgress } from '@mui/material';
import { queryClient } from './config/queryClient';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ErrorBoundary from './components/Layout/ErrorBoundary';


// Import Login directly to avoid chunk issues
import LoginPage from './components/Auth/Login';
const Register = lazy(() => import('./components/Auth/Register'));
const UserDashboard = lazy(() => import('./components/User/UserDashboard'));
const AdminDashboard = lazy(() => import('./components/Admin/AdminDashboard'));
const ProductList = lazy(() => import('./components/Products/ProductList'));
const CartList = lazy(() => import('./components/Cart/CartList'));
const OrderList = lazy(() => import('./components/Orders/OrderList'));


// Loading fallback component
const LoadingFallback = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    }}
  >
    <CircularProgress size={60} />
  </Box>
);

// Protected Route wrapper (using localStorage token)
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const role = user.role || user.realm_access?.roles?.[0] || '';
    if (!role.toUpperCase().includes('ADMIN')) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

// Private Route wrapper (using localStorage token)
const PrivateRouteWrapper = ({ children }) => {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Layout wrapper component
const Layout = ({ children }) => (
  <>
    <Header />
    <Box sx={{ flexGrow: 1, py: 3 }}>
      {children}
    </Box>
    <Footer />
  </>
);

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#667eea',
      gradient: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
    },
    secondary: {
      main: '#ff6b8b',
      gradient: 'linear-gradient(45deg, #fe6b8b 30%, #ff8e53 90%)',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 8px 32px rgba(31, 38, 135, 0.1)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 40px rgba(31, 38, 135, 0.15)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 50,
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 0.3s ease',
        },
      },
    },
  },
});

function App() {


  // If the app is opened directly on /login (initial navigation) and the user is not authenticated,
  // redirect to the public home so visitors see products first.
  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      const pathname = window.location.pathname || '/';
      // Detect initial navigation (modern browsers)
      const navEntries = performance.getEntriesByType ? performance.getEntriesByType('navigation') : null;
      const navType = navEntries && navEntries.length ? navEntries[0].type : (performance.navigation ? performance.navigation.type : undefined);
      const isInitialNavigate = navType === 'navigate' || navType === 0 || navType === undefined;
      if (isInitialNavigate && pathname === '/login' && !token) {
        // replace so browser history doesn't keep /login as first page
        window.history.replaceState({}, '', '/');
      }
    } catch (e) {
      // ignore in environments without performance API
    }
  }, []);

  // Allow access to /login for Keycloak authentication
  function InitialRedirector() {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ErrorBoundary>
          <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Box
              sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
              }}
            >
              <Suspense fallback={<LoadingFallback />}>
                {/* redirect initial /login -> / for unauthenticated visitors (unless ?showLogin=true) */}
                <InitialRedirector />
                <Routes>
                  {/* Public Home Page - Products visible to all visitors */}
                  <Route
                    path="/"
                    element={
                      <Layout>
                        <ProductList />
                      </Layout>
                    }
                  />

                  {/* /home should show public home (ProductList) so visitors land on home */}
                  <Route
                    path="/home"
                    element={
                      <Layout>
                        <ProductList />
                      </Layout>
                    }
                  />

                  {/* Products page - also public */}
                  <Route
                    path="/products"
                    element={
                      <Layout>
                        <ProductList />
                      </Layout>
                    }
                  />

                  {/* Public Routes */}
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<Register />} />

                  {/* Protected Routes - require login */}
                  <Route
                    path="/cart"
                    element={
                      <PrivateRouteWrapper>
                        <Layout>
                          <CartList />
                        </Layout>
                      </PrivateRouteWrapper>
                    }
                  />
                  <Route
                    path="/orders"
                    element={
                      <PrivateRouteWrapper>
                        <Layout>
                          <OrderList />
                        </Layout>
                      </PrivateRouteWrapper>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <PrivateRouteWrapper>
                        <Layout>
                          <UserDashboard />
                        </Layout>
                      </PrivateRouteWrapper>
                    }
                  />
                  <Route
                    path="/dashboard"
                    element={
                      <PrivateRouteWrapper>
                        <Layout>
                          <UserDashboard />
                        </Layout>
                      </PrivateRouteWrapper>
                    }
                  />

                  {/* Admin Routes */}
                  <Route
                    path="/admin-dashboard"
                    element={
                      <ProtectedRoute requireAdmin>
                        <Layout>
                          <AdminDashboard />
                        </Layout>
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/classic-admin"
                    element={
                      <ProtectedRoute requireAdmin>
                        <Layout>
                          <AdminDashboard />
                        </Layout>
                      </ProtectedRoute>
                    }
                  />

                  {/* Catch all -> keep visitors on public home */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </Box>
          </Router>
        </ErrorBoundary>
      </ThemeProvider>
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>
  );
}

export default App;
