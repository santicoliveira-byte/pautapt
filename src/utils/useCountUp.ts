import { useEffect, useRef, useState } from 'react';

export function useCountUp(target: number, duration = 700, decimals = 1): string {
  const [display, setDisplay] = useState('0.' + '0'.repeat(decimals));
  const raf = useRef<number>(0);
  const startTime = useRef<number | null>(null);
  const startValue = useRef<number>(0);
  const prevTarget = useRef<number>(target);

  useEffect(() => {
    if (target === 0) {
      setDisplay('--');
      return;
    }
    startValue.current = prevTarget.current === target ? 0 : prevTarget.current;
    prevTarget.current = target;
    startTime.current = null;

    const animate = (now: number) => {
      if (!startTime.current) startTime.current = now;
      const elapsed = now - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = startValue.current + (target - startValue.current) * ease;
      setDisplay(current.toFixed(decimals));
      if (progress < 1) {
        raf.current = requestAnimationFrame(animate);
      }
    };

    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, decimals]);

  return display;
}
