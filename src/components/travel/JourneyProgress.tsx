"use client";

import { useEffect, useState } from "react";
import { Flex, Text } from "@once-ui-system/core";
import styles from "./JourneyProgress.module.scss";

interface JourneyProgressProps {
  showCoordinates?: boolean;
  className?: string;
}

/**
 * JourneyProgress - A scroll-based progress indicator with India travel theme
 *
 * Features:
 * - Progress bar based on scroll position
 * - India journey coordinates display (Delhi to Kerala)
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

      // India journey coordinates - from Delhi (North) to Kerala (South)
      if (showCoordinates) {
        // Delhi: 28.6139° N, 77.2090° E (start)
        // Kerala: 10.8505° N, 76.2711° E (end)
        const startLat = 28.6139;
        const endLat = 10.8505;
        const startLng = 77.2090;
        const endLng = 76.2711;

        const lat = startLat + ((endLat - startLat) * (progressPercentage / 100));
        const lng = startLng + ((endLng - startLng) * (progressPercentage / 100));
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
        <Flex gap={8} horizontal="center" className={styles.coordinates}>
          <Text size="xs" variant="body-default-s">
            {coordinates.lat.toFixed(4)}° N
          </Text>
          <Text size="xs" variant="body-default-s">
            {Math.abs(coordinates.lng).toFixed(4)}° E
          </Text>
        </Flex>
      )}
    </div>
  );
};
