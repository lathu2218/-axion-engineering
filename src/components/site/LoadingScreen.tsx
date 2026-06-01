import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";

interface LoadingScreenProps {
  onLoadingComplete?: () => void;
  minDisplayTime?: number; // Minimum time to show loading screen (ms)
  simulateProgress?: boolean; // Whether to simulate progress or use real loading
  initialProgress?: number; // Starting progress percentage
  onProgressUpdate?: (progress: number) => void; // Callback for progress updates
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ 
  onLoadingComplete, 
  minDisplayTime = 2000,
  simulateProgress = true,
  initialProgress = 0,
  onProgressUpdate
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(initialProgress);
  const [isMinTimeMet, setIsMinTimeMet] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const rotRef = useRef(0);
  const progressValueRef = useRef(initialProgress);
  const isCompletedRef = useRef(false);

  // Canvas animation constants
  const PI2 = Math.PI * 2;
  const ORANGE = '#f5a623';
  const RING = '#ffffff';

  // Dynamic loading text based on progress
  const loadingText = progress < 25
    ? "Engineering Solutions"
    : progress < 50
    ? "Quality Assurance"
    : progress < 75
    ? "Strategic Sourcing"
    : "Technical Excellence";

  // Memoized drawGear function
  const drawGear = useCallback((
    ctx: CanvasRenderingContext2D,
    cx: number, 
    cy: number, 
    R: number, 
    teeth: number,
    innerR: number, 
    holeR: number, 
    angle: number
  ) => {
    const toothH = R * 0.22;
    const step = PI2 / teeth;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.beginPath();
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step - PI2 / 2;
      const a1 = a0 + step * 0.20;
      const a2 = a0 + step * 0.30;
      const a3 = a0 + step * 0.70;
      const a4 = a0 + step * 0.80;
      const a5 = a0 + step;

      const px = (a: number, r: number) => Math.cos(a) * r;
      const py = (a: number, r: number) => Math.sin(a) * r;

      if (i === 0) ctx.moveTo(px(a0, R), py(a0, R));
      else ctx.lineTo(px(a0, R), py(a0, R));

      ctx.lineTo(px(a1, R), py(a1, R));
      ctx.lineTo(px(a2, R + toothH), py(a2, R + toothH));
      ctx.lineTo(px(a3, R + toothH), py(a3, R + toothH));
      ctx.lineTo(px(a4, R), py(a4, R));
      ctx.lineTo(px(a5, R), py(a5, R));
    }
    ctx.closePath();
    ctx.arc(0, 0, holeR, 0, PI2, false);
    ctx.fillStyle = ORANGE;
    ctx.fill('evenodd');

    ctx.beginPath();
    ctx.arc(0, 0, innerR + 3.5, 0, PI2);
    ctx.strokeStyle = RING;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, innerR - 3.5, 0, PI2);
    ctx.strokeStyle = RING;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }, [PI2, ORANGE, RING]);

  // Canvas animation effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const LR = 90, LT = 14;
    const SR = 58, ST = 9;
    const LCX = 105, LCY = 120;
    const dist = (LR * 1.22) + (SR * 1.22) - 6;
    const MCX = LCX + dist;
    const MCY = LCY;

    let lastTimestamp = 0;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw gears
      drawGear(ctx, LCX, LCY, LR, LT, LR * 0.58, LR * 0.40, rotRef.current);
      drawGear(ctx, MCX, MCY, SR, ST, SR * 0.58, SR * 0.40, -rotRef.current * (LT / ST));

      // Rotate gears
      rotRef.current += dt * 0.75;
      if (rotRef.current > PI2) rotRef.current -= PI2;

      // Simulate progress if enabled
      if (simulateProgress && !isCompletedRef.current) {
        if (progressValueRef.current < 100) {
          progressValueRef.current += 0.25 * dt * 100;
          if (progressValueRef.current > 100) {
            progressValueRef.current = 100;
          }
          const newProgress = Math.floor(progressValueRef.current);
          setProgress(newProgress);
          onProgressUpdate?.(newProgress);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [drawGear, simulateProgress, onProgressUpdate]);

  // Handle minimum display time
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMinTimeMet(true);
    }, minDisplayTime);

    return () => clearTimeout(timer);
  }, [minDisplayTime]);

  // Handle loading completion with fade out animation
  useEffect(() => {
    if (!isCompletedRef.current && progress >= 100 && isMinTimeMet) {
      isCompletedRef.current = true;

      // First wait 300ms, then fade out
      const fadeTimer = setTimeout(() => {
        setIsVisible(false);
        
        // Wait for fade out animation (700ms) before calling onLoadingComplete
        const completeTimer = setTimeout(() => {
          onLoadingComplete?.();
        }, 700);
        
        return () => clearTimeout(completeTimer);
      }, 300);
      
      return () => clearTimeout(fadeTimer);
    }
  }, [progress, isMinTimeMet, onLoadingComplete]);

  return (
    <div
      className={`fixed inset-0 bg-white z-50 flex flex-col items-center justify-center min-h-screen transition-opacity duration-700 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <canvas
        ref={canvasRef}
        width="360"
        height="240"
        className="block"
        style={{ imageRendering: 'crisp-edges' }}
      />

      <div className="flex flex-col items-center gap-3.5 w-[340px] mt-7">
        <div className="flex justify-between items-center w-full">
          <div className="text-[11px] tracking-[5px] uppercase text-gray-400 animate-pulse">
            Loading
            <span className="inline-flex">
              <span className="animate-blink">.</span>
              <span className="animate-blink" style={{ animationDelay: '0.2s' }}>.</span>
              <span className="animate-blink" style={{ animationDelay: '0.4s' }}>.</span>
            </span>
          </div>
          <div className="text-[11px] text-[#f5a623] tracking-[1px] min-w-[36px] text-right font-mono">
            {progress}%
          </div>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#f5a623] rounded-full transition-all duration-75 linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-gray-500 tracking-wide mt-4 text-center">
          {loadingText}
        </p>
      </div>

      <style>{`
        @keyframes blink {
          0%, 80%, 100% { opacity: 0; }
          40% { opacity: 1; }
        }
        .animate-blink {
          animation: blink 1.4s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        .animate-pulse {
          animation: pulse 1.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;