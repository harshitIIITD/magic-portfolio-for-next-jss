"use client";

import { useEffect, useState } from "react";
import { Icon } from "@once-ui-system/core";
import styles from "./CompassNav.module.scss";

interface CompassNavProps {
  rotationSpeed?: number; // seconds per full rotation
  size?: "s" | "m" | "l";
  className?: string;
}

/**
 * CompassNav - A rotating compass component for travel-themed navigation
 *
 * Features:
 * - Smooth rotating animation
 * - Configurable rotation speed
 * - Responds to scroll position
 */
export const CompassNav: React.FC<CompassNavProps> = ({
  rotationSpeed = 20,
  size = "m",
  className = "",
}) => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    // Rotate based on scroll position
    const handleScroll = () => {
      const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      setRotation(scrollProgress * 360);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`${styles.compass} ${className}`}
      style={{
        transform: `rotate(${rotation}deg)`,
        transition: "transform 0.3s ease-out"
      }}
    >
      <Icon name="compass" size={size} />
    </div>
  );
};
