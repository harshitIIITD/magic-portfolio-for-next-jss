"use client";

import { useEffect, useState } from "react";
import { Flex, Text } from "@once-ui-system/core";
import styles from "./JourneyProgress.module.scss";

interface JourneyProgressProps {
  showCoordinates?: boolean;
  className?: string;
}

/**
 * JourneyProgress - A scroll-based progress indicator with travel theme
 *
 * Features:
 * - Progress bar based on scroll position
 * - Optional coordinate display
 * - Smooth animations
 */
export const JourneyProgress: React.FC<JourneyProgressProps> = ({
  showCoordinates = true,
  className = "",
}) => {
  const [progress, setProgress] = useState(0);
  const [coordinates, setCoordinates] = useState({ lat: 0, lng: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const progressPercentage = (scrolled / scrollHeight) * 100;

      setProgress(Math.min(100, Math.max(0, progressPercentage)));

      // Simulate coordinate changes based on scroll
      if (showCoordinates) {
        const lat = 40.7128 + (progressPercentage / 100) * 10; // Simulated latitude
        const lng = -74.0060 + (progressPercentage / 100) * 15; // Simulated longitude
        setCoordinates({ lat, lng });
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial calculation

    return () => window.removeEventListener("scroll", handleScroll);
  }, [showCoordinates]);

  return (
    <div className={`${styles.journeyProgress} ${className}`}>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${progress}%` }}
        />
      </div>
      {showCoordinates && (
        <Flex gap="8" horizontal="center" className={styles.coordinates}>
          <Text size="xs" variant="body-default-s">
            {coordinates.lat.toFixed(4)}° N
          </Text>
          <Text size="xs" variant="body-default-s">
            {coordinates.lng.toFixed(4)}° W
          </Text>
        </Flex>
      )}
    </div>
  );
};
