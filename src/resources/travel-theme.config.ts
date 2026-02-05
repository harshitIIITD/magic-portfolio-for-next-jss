/**
 * Travel Theme Configuration
 *
 * Defines travel-themed visual settings, color palette, and effects
 * for the India-focused travel portfolio
 */

export const travelTheme = {
  // India-inspired color palette
  colors: {
    brand: "orange",    // saffron/marigold for India
    accent: "magenta",  // vibrant festival colors
    neutral: "gray",    // marble/stone aesthetic
  },

  // Visual effects for India travel aesthetic
  effects: {
    dots: {
      display: true,
      opacity: 20,
      size: "3",
      color: "accent-background-strong" // rangoli-dot style
    },
    lines: {
      display: true,
      opacity: 12,
      color: "brand-alpha-weak",
      size: "24",
      thickness: 2,
      angle: 45 // mandala-style patterns
    },
    gradient: {
      display: true,
      opacity: 30
    },
    grid: {
      display: false
    }
  },

  // India travel metaphors and terminology
  metaphors: {
    projects: {
      title: "Indian Destinations",
      subtitle: "Exploring India's diverse regions",
      icon: "mapPin"
    },
    blog: {
      title: "Yatra Journal",
      subtitle: "Stories from Indian trails",
      icon: "journal"
    },
    about: {
      title: "Traveler's Passport",
      subtitle: "About the explorer",
      icon: "passport"
    },
    gallery: {
      title: "Indian Moments",
      subtitle: "Colors of India",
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
  },

  // India-specific data
  regions: [
    "North India",
    "South India",
    "East India",
    "West India",
    "Northeast India",
    "Central India"
  ],

  seasons: [
    "Summer (March-June)",
    "Monsoon (July-September)",
    "Post-Monsoon (October-November)",
    "Winter (December-February)"
  ]
} as const;

export type TravelTheme = typeof travelTheme;
