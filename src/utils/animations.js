// Utilitaires d'animation pour Framer Motion

// Animations de page
export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: "easeInOut" }
};

export const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const fadeInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" }
};

export const slideInFromTop = {
  initial: { opacity: 0, y: -100 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const slideInFromBottom = {
  initial: { opacity: 0, y: 100 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

// Animation de rotation et zoom
export const rotateAndScale = {
  initial: { opacity: 0, scale: 0.5, rotate: -10 },
  animate: { opacity: 1, scale: 1, rotate: 0 },
  transition: { duration: 0.7, ease: "easeOut" }
};

// Animation de rebond
export const bounceIn = {
  initial: { opacity: 0, scale: 0.3 },
  animate: { opacity: 1, scale: 1 },
  transition: { 
    duration: 0.8, 
    ease: [0.34, 1.56, 0.64, 1]
  }
};

// Animation pour les listes (stagger children)
export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const listItemVariant = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 }
};

// Animation de card hover
export const cardHover = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: { duration: 0.3, ease: "easeInOut" }
  }
};

// Animation de bouton
export const buttonHover = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.1,
    transition: { duration: 0.2, ease: "easeInOut" }
  },
  tap: { scale: 0.95 }
};

// Animation de glissement horizontal
export const slideHorizontal = {
  initial: { x: "-100%" },
  animate: { x: 0 },
  exit: { x: "100%" },
  transition: { duration: 0.5, ease: "easeInOut" }
};

// Animation de fondu avec rotation
export const fadeRotate = {
  initial: { opacity: 0, rotate: 90 },
  animate: { opacity: 1, rotate: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

// Animation pour les notifications
export const notificationSlide = {
  initial: { opacity: 0, x: 100, scale: 0.8 },
  animate: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: 100, scale: 0.8 },
  transition: { duration: 0.4, ease: "easeInOut" }
};

// Animation de flip
export const flipIn = {
  initial: { opacity: 0, rotateX: -90 },
  animate: { opacity: 1, rotateX: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

// Animation de zoom doux
export const smoothZoom = {
  initial: { opacity: 0, scale: 1.2 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.8, ease: "easeOut" }
};

// Animation de balayage
export const sweepIn = {
  initial: { opacity: 0, x: -100, skewX: -10 },
  animate: { opacity: 1, x: 0, skewX: 0 },
  transition: { duration: 0.7, ease: "easeOut" }
};

// Animation élastique
export const elasticIn = {
  initial: { opacity: 0, scale: 0 },
  animate: { opacity: 1, scale: 1 },
  transition: { 
    duration: 0.8, 
    ease: [0.68, -0.55, 0.265, 1.55]
  }
};

// Animation de vague
export const waveIn = (delay = 0) => ({
  initial: { opacity: 0, y: 50 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      delay,
      duration: 0.6,
      ease: "easeOut"
    }
  }
});

// Animation pour les cartes qui apparaissent en grille
export const gridItemVariant = (index) => ({
  initial: { opacity: 0, scale: 0.8, y: 20 },
  animate: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: {
      delay: index * 0.05,
      duration: 0.5,
      ease: "easeOut"
    }
  }
});

// Animation de parallaxe douce
export const parallaxVariant = (offset = 50) => ({
  initial: { opacity: 0, y: offset },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
});
