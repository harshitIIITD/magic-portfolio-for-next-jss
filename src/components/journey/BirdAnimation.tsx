'use client';

interface BirdAnimationProps {
  count?: number;
}

export function BirdAnimation({ count = 8 }: BirdAnimationProps) {
  return (
    <div className="bird-layer" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`bird b${i + 1}`}>
          <svg viewBox="0 0 34 14">
            <path d="M0 8 Q8 0 17 7 Q26 0 34 8" />
          </svg>
        </div>
      ))}
    </div>
  );
}
