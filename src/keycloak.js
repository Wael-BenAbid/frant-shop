import Keycloak from 'keycloak-js';

// Configuration Keycloak
const keycloakConfig = {
  url: 'http://localhost:8080',
  realm: 'ecommerce',
  clientId: 'ecommerce-client'
};

// Instance Keycloak globale
let keycloakInstance = null;

// Fonction pour initialiser Keycloak
export const initKeycloak = async (onAuthenticatedCallback) => {
  if (keycloakInstance) {
    // Déjà initialisé
    if (onAuthenticatedCallback) {
      onAuthenticatedCallback(keycloakInstance.authenticated);
    }
    return keycloakInstance;
  }

  try {
    keycloakInstance = new Keycloak(keycloakConfig);

    // Override checkSilentSSO to fix security issue with sandbox allowing escape
    keycloakInstance.checkSilentSSO = function() {
      var ifrm = document.createElement('iframe');
      ifrm.setAttribute('src', this.silentCheckSsoRedirectUri);
      ifrm.setAttribute('sandbox', 'allow-scripts');  // Secure: removed allow-same-origin to prevent sandbox escape
      ifrm.style.display = 'none';
      document.body.appendChild(ifrm);
      var self = this;
      var promise = new Promise(function(resolve, reject) {
        var timeoutHandle = setTimeout(function() {
          reject({error: 'timeout'});
          self.removeHiddenIframe(ifrm);
        }, self.silentCheckSsoTimeout || 5000);
        var listener = function(event) {
          if (event.origin !== window.location.origin || ifrm.contentWindow !== event.source) {
            return;
          }
          clearTimeout(timeoutHandle);
          self.removeHiddenIframe(ifrm);
          window.removeEventListener('message', listener);
          resolve(event.data);
        };
        window.addEventListener('message', listener);
      });
      return promise;
    };

    // Override removeHiddenIframe
    keycloakInstance.removeHiddenIframe = function(ifrm) {
      if (ifrm && ifrm.parentNode) {
        ifrm.parentNode.removeChild(ifrm);
      }
    };
    
    const authenticated = await keycloakInstance.init({
      onLoad: 'check-sso',
      silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
      pkceMethod: 'S256',
      checkLoginIframe: false
    });

    // Configuration du rafraîchissement automatique du token
    if (authenticated) {
      // Rafraîchir le token toutes les 30 secondes
      setInterval(() => {
        keycloakInstance.updateToken(70).then((refreshed) => {
          if (refreshed) {
            console.log('Token refreshed');
          }
        }).catch(() => {
          console.error('Failed to refresh token');
        });
      }, 30000);
    }

    if (onAuthenticatedCallback) {
      onAuthenticatedCallback(authenticated);
    }

    return keycloakInstance;
  } catch (error) {
    console.error('Failed to initialize Keycloak:', error);
    if (onAuthenticatedCallback) {
      onAuthenticatedCallback(false);
    }
    throw error;
  }
};

// Fonction pour obtenir l'instance Keycloak
export const getKeycloak = () => {
  return keycloakInstance;
};

// Fonction pour se connecter
export const doLogin = () => {
  if (keycloakInstance) {
    keycloakInstance.login();
  }
};

// Fonction pour se déconnecter
export const doLogout = () => {
  if (keycloakInstance) {
    keycloakInstance.logout();
  }
};

// Fonction pour obtenir le token
export const getToken = () => {
  return keycloakInstance?.token;
};

// Fonction pour vérifier si l'utilisateur est authentifié
export const isAuthenticated = () => {
  return keycloakInstance?.authenticated || false;
};

// Fonction pour obtenir les informations de l'utilisateur
export const getUserInfo = () => {
  return keycloakInstance?.tokenParsed;
};

// Fonction pour vérifier si l'utilisateur a un rôle spécifique
export const hasRole = (role) => {
  return keycloakInstance?.hasRealmRole(role) || false;
};

export default keycloakInstance;
