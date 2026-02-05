"use client";

import { useEffect, useRef } from "react";
import styles from "./MapBackground.module.scss";

interface MapBackgroundProps {
  opacity?: number;
  parallax?: boolean;
  className?: string;
}

/**
 * MapBackground - A subtle world map background with optional parallax effect
 *
 * Features:
 * - Subtle map pattern overlay
 * - Optional parallax scrolling
 * - Configurable opacity
 */
export const MapBackground: React.FC<MapBackgroundProps> = ({
  opacity = 0.05,
  parallax = true,
  className = "",
}) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!parallax || !mapRef.current) return;

    const handleScroll = () => {
      if (mapRef.current) {
        const scrollY = window.scrollY;
        mapRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [parallax]);

  return (
    <div
      ref={mapRef}
      className={`${styles.mapBackground} ${className}`}
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L20 20 M30 15 L40 25 M50 10 L60 20' stroke='currentColor' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
      }}
    />
  );
};
