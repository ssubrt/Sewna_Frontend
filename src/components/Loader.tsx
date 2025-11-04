import { useEffect, useState } from "react";

export default function Loader({ onLoadComplete }: { onLoadComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            onLoadComplete?.();
          }, 800);
          return 100;
        }
        return prev + 2;
      });
    }, 25);

    return () => clearInterval(interval);
  }, [onLoadComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      {/* Subtle animated background pattern */}
      <div className="absolute inset-0 opacity-[0.06]">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#10b981_25%,#10b981_50%,transparent_50%,transparent_75%,#06b6d4_75%,#06b6d4)] bg-[length:60px_60px] animate-[slide_20s_linear_infinite]" />
      </div>

      {/* Center animation */}
      <div className="relative flex flex-col items-center gap-8 z-10">
        {/* Logo + glow */}
        <div className="relative">
          <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full opacity-40 animate-pulse" />
          <h1 className="relative text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 animate-[fade-in_1s_ease-out]">
            sewna.
          </h1>
        </div>

        {/* SVG ring loader */}
        <div className="relative w-32 h-32">
          <svg
            className="absolute inset-0 animate-spin-slow"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#grad1)"
              strokeWidth="2"
              opacity="0.2"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="url(#grad1)"
              strokeWidth="3"
              strokeDasharray="180 360"
              strokeLinecap="round"
              className="animate-[spin_1.8s_linear_infinite]"
            />
          </svg>

          {/* Progress Glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 blur-xl bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-60" />
              <div className="relative w-14 h-14 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative w-64 h-2 bg-gray-200 rounded-full overflow-hidden shadow-inner">
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 animate-[shimmer_2s_ease-in-out_infinite]"
            style={{ width: `${progress}%` }}
          />
          {/* Needle point */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 transition-all duration-300 ease-out"
            style={{ left: `${progress}%` }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-400 rounded-full blur-md opacity-70" />
              <div className="relative w-3 h-3 bg-emerald-400 rounded-full shadow-lg" />
            </div>
          </div>
        </div>

        {/* Loading text */}
        <div className="text-center mt-3">
          <p className="text-gray-600 text-sm font-medium tracking-wider animate-pulse">
            Connecting designers & clients
          </p>
          <div className="flex gap-1 justify-center mt-3">
            <div
              className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
              style={{ animationDelay: "0s" }}
            ></div>
            <div
              className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce"
              style={{ animationDelay: "0.15s" }}
            ></div>
            <div
              className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
              style={{ animationDelay: "0.3s" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes slide {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes fade-in {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

