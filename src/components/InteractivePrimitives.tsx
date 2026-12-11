import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { formatCounterValue } from '../lib/portfolioUtils';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

export function AnimatedCounter({ value, decimals = 0, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(value);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) {
      setDisplayValue(value);
      return;
    }

    let frameId = 0;
    const duration = 650;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {formatCounterValue(displayValue, decimals)}
      {suffix}
    </span>
  );
}

interface EditorialSurfaceProps {
  children: ReactNode;
  className?: string;
}

export function EditorialSurface({ children, className = '' }: EditorialSurfaceProps) {
  return (
    <div
      className={`transition-colors duration-200 ${className}`}
    >
      {children}
    </div>
  );
}
