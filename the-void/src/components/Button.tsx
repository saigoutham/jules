import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';
import { Eye, Smile, Frown, Ghost } from 'lucide-react';

interface ButtonProps {
  onImplode: () => void;
}

type FaceState = 'idle' | 'approached' | 'dodging' | 'panicked' | 'teleporting';

interface Trail {
  id: string;
  x: number;
  y: number;
}

const APPROACH_RADIUS = 250;
const DODGE_RADIUS = 120;
const BUTTON_SIZE = { width: 160, height: 56 }; // Adjusted for new design pill shape
const MAX_SPEED = 25;

export function DodgingButton({ onImplode }: ButtonProps) {
  const [faceState, setFaceState] = useState<FaceState>('idle');

  // Use raw state for immediate logic (like checking bounds)
  const [position, setPosition] = useState({
    x: typeof window !== 'undefined' ? (window.innerWidth - BUTTON_SIZE.width) / 2 : 0,
    y: typeof window !== 'undefined' ? (window.innerHeight - BUTTON_SIZE.height) / 2 : 0
  });

  // Use Framer Motion's useSpring for incredibly smooth, Apple-like physics-based rendering
  // As researched via Context7
  const springX = useSpring(position.x, { stiffness: 400, damping: 30, mass: 1 });
  const springY = useSpring(position.y, { stiffness: 400, damping: 30, mass: 1 });

  // Keep spring values in sync with logical position
  useEffect(() => {
    springX.set(position.x);
    springY.set(position.y);
  }, [position.x, position.y, springX, springY]);

  const [trails, setTrails] = useState<Trail[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const clampPosition = useCallback((x: number, y: number) => {
    const minX = 0;
    const maxX = window.innerWidth - BUTTON_SIZE.width;
    const minY = 0;
    const maxY = window.innerHeight - BUTTON_SIZE.height;

    return {
      x: Math.max(minX, Math.min(maxX, x)),
      y: Math.max(minY, Math.min(maxY, y)),
    };
  }, []);

  const teleport = useCallback(() => {
    setFaceState('teleporting');
    const newX = Math.random() * (window.innerWidth - BUTTON_SIZE.width);
    const newY = Math.random() * (window.innerHeight - BUTTON_SIZE.height);
    setPosition({ x: newX, y: newY });

    setTimeout(() => {
      setFaceState('idle');
    }, 300);
  }, []);

  const addTrail = useCallback((x: number, y: number) => {
    const id = Math.random().toString(36).substr(2, 9);
    setTrails((prev) => [...prev, { id, x, y }]);

    setTimeout(() => {
      setTrails((prev) => prev.filter((t) => t.id !== id));
    }, 300);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (faceState === 'panicked' || faceState === 'teleporting') return;
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const dx = buttonCenterX - mouseX;
    const dy = buttonCenterY - mouseY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < DODGE_RADIUS) {
      setFaceState('dodging');

      let nx = dx / distance;
      let ny = dy / distance;

      nx += (Math.random() - 0.5) * 1.5;
      ny += (Math.random() - 0.5) * 1.5;

      const newDist = Math.sqrt(nx * nx + ny * ny);
      nx /= newDist;
      ny /= newDist;

      const speed = MAX_SPEED * (DODGE_RADIUS / Math.max(distance, 1));

      const newX = position.x + nx * speed;
      const newY = position.y + ny * speed;

      const clamped = clampPosition(newX, newY);

      const stuckDx = clamped.x - position.x;
      const stuckDy = clamped.y - position.y;
      if (Math.abs(stuckDx) < 2 && Math.abs(stuckDy) < 2 && distance < 40) {
         teleport();
      } else {
         setPosition(clamped);
         addTrail(clamped.x, clamped.y);
      }

    } else if (distance < APPROACH_RADIUS) {
      setFaceState('approached');
    } else {
      setFaceState('idle');
    }
  }, [position, faceState, clampPosition, teleport, addTrail]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleMouseMove]);


  const handleFocus = () => {
    setFaceState('panicked');
    if (buttonRef.current) {
      setTimeout(() => {
        if (buttonRef.current) {
          buttonRef.current.blur();
        }
        setFaceState('idle');
      }, 1000);
    }
  };

  const renderIcon = () => {
    switch (faceState) {
      case 'idle': return <Smile className="w-[18px] h-[18px] ml-3" />;
      case 'approached': return <Eye className="w-[18px] h-[18px] ml-3" />;
      case 'dodging': return <Frown className="w-[18px] h-[18px] ml-3" />;
      case 'panicked': return <Ghost className="w-[18px] h-[18px] ml-3 animate-pulse text-red-500" />;
      case 'teleporting': return <Ghost className="w-[18px] h-[18px] ml-3 opacity-50" />;
      default: return <Smile className="w-[18px] h-[18px] ml-3" />;
    }
  };

  const renderText = () => {
    switch (faceState) {
      case 'idle': return 'The Button';
      case 'approached': return 'Uh oh...';
      case 'dodging': return 'Nope!';
      case 'panicked': return 'PANIC!';
      case 'teleporting': return 'Zap!';
      default: return 'The Button';
    }
  };

  return (
    <>
      <AnimatePresence>
        {trails.map((trail) => (
          <motion.div
            key={trail.id}
            initial={{ opacity: 0.2, scale: 1 }}
            animate={{ opacity: 0, scale: 0.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed pointer-events-none rounded-full bg-primary z-40"
            style={{
              left: trail.x,
              top: trail.y,
              width: BUTTON_SIZE.width,
              height: BUTTON_SIZE.height,
            }}
          />
        ))}
      </AnimatePresence>

      <motion.button
        ref={buttonRef}
        style={{
           // Apply the smooth physics-based motion values
           x: springX,
           y: springY,
           width: BUTTON_SIZE.width,
           height: BUTTON_SIZE.height
        }}
        animate={
          faceState === 'panicked'
            ? {
                x: [position.x - 10, position.x + 10, position.x - 10, position.x + 10, position.x],
                y: [position.y - 10, position.y + 10, position.y - 10, position.y + 10, position.y],
                transition: { repeat: Infinity, repeatType: 'reverse', duration: 0.1 }
              }
            : {}
        }
        onFocus={handleFocus}
        onClick={(e) => {
          e.preventDefault();
          onImplode();
        }}
        className={`fixed z-50 flex items-center justify-center px-10 py-4 text-label-pill font-semibold text-on-primary rounded-full shadow-2xl cursor-pointer select-none outline-none
          ${faceState === 'panicked' ? 'bg-red-600' : 'bg-primary hover:scale-95 transition-transform duration-200'}
        `}
      >
        {renderText()}
        {renderIcon()}
      </motion.button>
    </>
  );
}
