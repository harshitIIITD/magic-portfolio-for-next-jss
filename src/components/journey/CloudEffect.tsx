'use client';

interface CloudProps {
  width?: string;
  height?: string;
  top?: string;
  left?: string;
  delay?: number;
}

export function CloudEffect({
  width = '210px',
  height = '75px',
  top = '20%',
  left = '65%',
  delay = 0,
}: CloudProps) {
  return (
    <div
      className="cloud"
      style={{
        width,
        height,
        top,
        left,
        animationDelay: `${delay}s`,
      }}
      aria-hidden="true"
    />
  );
}
