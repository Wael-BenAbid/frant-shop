import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getKeycloak } from '../keycloak';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,


      login: () => {
        // Login is handled by the Login component via API call
        console.log("Login handled by Login component");
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      },

      updateUser: (userData) => {
        set({ user: userData });
        localStorage.setItem('user', JSON.stringify(userData));
      },

      initializeAuth: async () => {
        // Check if we have a token from custom login first
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
          try {
            // Validate stored token (simple expiration check)
            const payload = JSON.parse(atob(storedToken.split('.')[1]));
            const now = Math.floor(Date.now() / 1000);

            if (payload.exp && payload.exp > now) {
              // Token is valid, use it
              set({
                user: JSON.parse(storedUser),
                token: storedToken,
                isAuthenticated: true,
              });
              console.log('Using stored token from custom login');
              return;
            } else {
              // Token expired, clear it
              localStorage.removeItem('token');
              localStorage.removeItem('user');
            }
          } catch (err) {
            console.warn('Error validating stored token:', err);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
          }
        }

        // If no valid stored token, check Keycloak SSO
        try {
          const keycloak = getKeycloak();
          if (!keycloak) {
            console.error('Keycloak is not initialized yet!');
            return;
          }

          let authenticated = keycloak.authenticated;

          if (authenticated === undefined) {
            // Keycloak not initialized yet, initialize it
            authenticated = await keycloak.init({
              onLoad: 'check-sso',
              silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
              pkceMethod: 'S256',
              checkLoginIframe: false,
            });
          }

          if (authenticated) {
            try {
              // Validate token by trying to update it without refreshing
              await keycloak.updateToken(-1);
              // If successful, token is valid
              const kcUser = keycloak.tokenParsed || {};
              const token = keycloak.token;
              set({
                user: kcUser,
                token,
                isAuthenticated: true,
              });
              localStorage.setItem('token', token);
              localStorage.setItem('user', JSON.stringify(kcUser));

              // Setup token refresh interval
              const refreshInterval = setInterval(async () => {
                try {
                  // refresh token if it will expire in next 70 seconds
                  const refreshed = await keycloak.updateToken(70);
                  if (refreshed) {
                    set({ token: keycloak.token });
                    localStorage.setItem('token', keycloak.token);
                  }
                } catch (err) {
                  console.warn('Failed to refresh token', err);
                }
              }, 60 * 1000); // every minute

              set({ _kcRefreshInterval: refreshInterval });
            } catch (err) {
              // Token invalid, clear everything including persisted state
              console.log('Token invalid during initialization, clearing auth state');
              set({
                user: null,
                token: null,
                isAuthenticated: false,
              });
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              localStorage.removeItem('auth-storage'); // Clear persisted state
            }
          } else {
            // not authenticated, ensure clean state
            set({
              user: null,
              token: null,
              isAuthenticated: false,
            });
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            localStorage.removeItem('auth-storage'); // Clear persisted state
          }
        } catch (error) {
          console.error('Error initializing Keycloak:', error);
          // fallback: clear auth
          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          localStorage.removeItem('auth-storage');
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),

    }
  )
);
