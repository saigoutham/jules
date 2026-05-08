import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

const APPROACH_RADIUS = 200;
const DODGE_RADIUS = 80;
const BUTTON_SIZE = { width: 140, height: 50 }; // Approximation
const MAX_SPEED = 20;

export function DodgingButton({ onImplode }: ButtonProps) {
  const [faceState, setFaceState] = useState<FaceState>('idle');
  const [position, setPosition] = useState({
    x: typeof window !== 'undefined' ? (window.innerWidth - BUTTON_SIZE.width) / 2 : 0,
    y: typeof window !== 'undefined' ? (window.innerHeight - BUTTON_SIZE.height) / 2 : 0
  });
  const [trails, setTrails] = useState<Trail[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const clampPosition = useCallback((x: number, y: number) => {
    // Calculate the maximum possible x and y values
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

    // Get current actual position from DOM in case it's moving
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

      // Calculate escape vector
      // Normalize vector
      let nx = dx / distance;
      let ny = dy / distance;

      // Add randomness so it doesn't get stuck in corners as easily
      nx += (Math.random() - 0.5) * 1.5;
      ny += (Math.random() - 0.5) * 1.5;

      // Re-normalize
      const newDist = Math.sqrt(nx * nx + ny * ny);
      nx /= newDist;
      ny /= newDist;

      // Dodge intensity
      const speed = MAX_SPEED * (DODGE_RADIUS / Math.max(distance, 1));

      const newX = position.x + nx * speed;
      const newY = position.y + ny * speed;

      const clamped = clampPosition(newX, newY);

      // Mobile fallback / Corner trapped check
      // If the clamped position is basically the same as the current position and mouse is very close, teleport.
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
      // Shake using framer motion, but we handle panic state rendering directly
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
      case 'idle': return <Smile className="w-5 h-5 mr-2" />;
      case 'approached': return <Eye className="w-5 h-5 mr-2" />;
      case 'dodging': return <Frown className="w-5 h-5 mr-2" />;
      case 'panicked': return <Ghost className="w-5 h-5 mr-2 animate-pulse text-red-500" />;
      case 'teleporting': return <Ghost className="w-5 h-5 mr-2 opacity-50" />;
      default: return <Smile className="w-5 h-5 mr-2" />;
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
            initial={{ opacity: 0.5, scale: 1 }}
            animate={{ opacity: 0, scale: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed pointer-events-none rounded-full bg-black/10 z-40"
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
        animate={
          faceState === 'panicked'
            ? {
                x: [position.x - 10, position.x + 10, position.x - 10, position.x + 10, position.x],
                y: [position.y - 10, position.y + 10, position.y - 10, position.y + 10, position.y],
                transition: { repeat: Infinity, repeatType: 'reverse', duration: 0.1 }
              }
            : {
                x: position.x,
                y: position.y,
              }
        }
        transition={{
           type: 'spring',
           stiffness: 300,
           damping: 20,
           mass: 0.5,
           bounce: 0
        }}
        onFocus={handleFocus}
        onClick={(e) => {
          e.preventDefault();
          onImplode();
        }}
        className={`fixed z-50 flex items-center justify-center px-6 py-3 font-bold text-white transition-colors rounded-full shadow-xl cursor-pointer select-none
          ${faceState === 'panicked' ? 'bg-red-600' : 'bg-black hover:bg-neutral-800'}
        `}
        style={{ width: BUTTON_SIZE.width, height: BUTTON_SIZE.height }}
      >
        {renderIcon()}
        {renderText()}
      </motion.button>
    </>
  );
}
