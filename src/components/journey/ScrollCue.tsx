'use client';

export function ScrollCue() {
  return (
    <div
      className="scroll-cue"
      style={{
        position: 'absolute',
        bottom: '2.6rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 3,
      }}
      aria-hidden="true"
    />
  );
}
