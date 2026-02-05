/**
 * Travel Theme Configuration
 *
 * Defines travel-themed visual settings, color palette, and effects
 * for the portfolio website transformation
 */

export const travelTheme = {
  // Travel-inspired color palette
  colors: {
    brand: "emerald",    // nature/adventure green
    accent: "orange",    // sunset/adventure orange
    neutral: "sand",     // warm earth tones
  },

  // Visual effects for travel aesthetic
  effects: {
    dots: {
      display: true,
      opacity: 30,
      size: "2",
      color: "brand-background-strong" // map-like dotted pattern
    },
    lines: {
      display: true,
      opacity: 15,
      color: "neutral-alpha-weak",
      size: "16",
      thickness: 1,
      angle: 90 // latitude/longitude lines
    },
    gradient: {
      display: false,
      opacity: 100
    },
    grid: {
      display: false
    }
  },

  // Travel metaphors and terminology
  metaphors: {
    projects: {
      title: "Destinations",
      subtitle: "Places I've explored in my journey",
      icon: "mapPin"
    },
    blog: {
      title: "Travel Journal",
      subtitle: "Stories from the road",
      icon: "journal"
    },
    about: {
      title: "Passport",
      subtitle: "About the traveler",
      icon: "passport"
    },
    gallery: {
      title: "Photo Album",
      subtitle: "Captured moments",
      icon: "camera"
    },
    home: {
      icon: "compass"
    }
  },

  // Animation settings
  animations: {
    compass: {
      enabled: true,
      rotationSpeed: 20 // seconds per full rotation
    },
    stamps: {
      enabled: true,
      duration: 0.3 // seconds
    },
    journeyProgress: {
      enabled: true,
      showCoordinates: true
    }
  }
} as const;

export type TravelTheme = typeof travelTheme;
