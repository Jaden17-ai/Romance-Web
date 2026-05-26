import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  char: string;
  x: number; // percentage width
  size: number; // font size
  duration: number; // animation duration
  delay: number; // animation delay
}

interface FallingParticlesProps {
  type: 'hearts' | 'stars' | 'cherry-blossoms' | 'sparkles';
}

export default function FallingParticles({ type }: FallingParticlesProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    let chars: string[] = ['❤️', '💖', '💝', '💕'];
    if (type === 'stars') {
      chars = ['⭐', '✨', '🌟', '💫', '🌙'];
    } else if (type === 'cherry-blossoms') {
      chars = ['🌸', '💮', '🍁', '🍃'];
    } else if (type === 'sparkles') {
      chars = ['✨', '💎', '⭐', '🪄'];
    }

    const newParticles: Particle[] = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      char: chars[Math.floor(Math.random() * chars.length)],
      x: Math.random() * 100,
      size: Math.random() * 18 + 12, // 12px to 30px
      duration: Math.random() * 12 + 8, // 8s to 20s
      delay: Math.random() * -15, // Negative delay so some start half-way
    }));

    setParticles(newParticles);
  }, [type]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute text-center animate-fall select-none"
          style={{
            left: `${p.x}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: 0.6,
            top: '-2rem',
          }}
        >
          {p.char}
        </div>
      ))}
    </div>
  );
}
