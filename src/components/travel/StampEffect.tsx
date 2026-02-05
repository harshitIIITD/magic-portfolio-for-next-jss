"use client";

import { useEffect, useState } from "react";
import { Icon } from "@once-ui-system/core";
import styles from "./StampEffect.module.scss";

interface StampEffectProps {
  show?: boolean;
  duration?: number; // animation duration in seconds
  icon?: "stamp" | "passport" | "airplane" | "mapPin";
  children?: React.ReactNode;
  className?: string;
}

/**
 * StampEffect - An animated stamp effect for accents and notifications
 *
 * Features:
 * - Stamp animation on appearance
 * - Multiple stamp icon options
 * - Configurable animation duration
 */
export const StampEffect: React.FC<StampEffectProps> = ({
  show = true,
  duration = 0.3,
  icon = "stamp",
  children,
  className = "",
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
    }
  }, [show]);

  if (!isVisible) return null;

  return (
    <div
      className={`${styles.stampEffect} ${className}`}
      style={{
        animationDuration: `${duration}s`
      }}
    >
      {children || <Icon name={icon} size="l" />}
    </div>
  );
};
